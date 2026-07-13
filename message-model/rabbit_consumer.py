import aio_pika
import asyncio
import json
import os
import uuid
import hashlib
from dotenv import load_dotenv
from discussion import run_discussion
# connexion arabbitms et hashage 
load_dotenv()

RABBIT_URL = os.getenv("RABBIT_URL", "amqp://guest:guest@localhost:5672/")
QUEUE_NAME = os.getenv("QUEUE_NAME", "Discussion_queue")

processed_hashes = set()


def hash_employee_data(employee_data):
    """Hash unique pour détecter les doublons."""
    data_str = json.dumps(employee_data, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(data_str.encode("utf-8")).hexdigest()

#Publication des résultats avec retry
async def publish_results_with_retry(results, max_retries=5, delay=5):
    """
    Publie les résultats avec retry automatique si RabbitMQ est temporairement indisponible.
    """
    for attempt in range(1, max_retries + 1):
        try:
            connection = await aio_pika.connect_robust(
                RABBIT_URL,
                heartbeat=30,
                timeout=60,
            )
            channel = await connection.channel()
            result_queue = "discussion_result_queue"
            await channel.declare_queue(result_queue, durable=True)

            for result in results:
                body = json.dumps(result, ensure_ascii=False).encode()
                await channel.default_exchange.publish(
                    aio_pika.Message(body=body, content_type="application/json"),
                    routing_key=result_queue,
                )
                print(f"📤 Publié : {result}")

            await connection.close()
            print("✅ Tous les résultats ont été publiés")
            return

        except Exception as e:
            print(f"⚠️ Erreur publication (tentative {attempt}/{max_retries}) : {e}")
            if attempt < max_retries:
                await asyncio.sleep(delay * attempt)  # backoff progressif
            else:
                print("❌ Impossible de publier après plusieurs tentatives, abandon.")

#Consommation des messages
async def consume_once():
    """Une session de consommation qui traite les messages."""
    print("🔄 Connexion à RabbitMQ (consumer)...")
    connection = await aio_pika.connect_robust(
        RABBIT_URL,
        heartbeat=30,
        timeout=60,
    )
    channel = await connection.channel()
    await channel.set_qos(prefetch_count=1)
    queue = await channel.declare_queue(QUEUE_NAME, durable=True)
    print(f"✅ Connecté à la file {QUEUE_NAME}")

    async with queue.iterator() as queue_iter:
        async for message in queue_iter:
            try:
                async with message.process():
                    raw_body = message.body.decode("utf-8")
                    print(f"📩 Message reçu : {raw_body}")

                    data = json.loads(raw_body)
                    raw_responses = data.get("responses")
                    if not raw_responses:
                        print("⚠️ Aucune réponse trouvée, ignoré.")
                        continue

                    employee_data = [
                        {
                            "employee_id": r.get("employee_id"),
                            "employee_name": r.get("employee_name"),
                            "message_text": r.get("message_text"),
                        }
                        for r in raw_responses if r.get("message_text")
                    ]

                    # Vérifie les doublons
                    data_hash = hash_employee_data(employee_data)
                    if data_hash in processed_hashes:
                        print(f"⚠️ Doublon détecté ({data_hash}), ignoré.")
                        continue
                    processed_hashes.add(data_hash)

                    # Génère un ID test unique
                    id_test = str(uuid.uuid4())
                    #Appel de la fonction run_discussion(employee_data, id_test) pour analyser les messages.
                    predictions = run_discussion(employee_data, id_test=id_test)
                    detailed_results = predictions.get("detailed_results", [])

                    # ⚠️ PAS d’ajout de "id_test" ici → on garde seulement "idTest"

                    # Publication avec retry
                    await publish_results_with_retry(detailed_results)

            except Exception as e:
                print(f"❌ Erreur lors du traitement du message : {e}")

#Boucle infinie si RabbitMQ tombe, le consommateur se reconnecte automatiquement.
async def consume_forever():
    """
    Boucle infinie :
      - se reconnecte si RabbitMQ tombe,
      - attend 5s avant retry,
      - ne plante jamais.
    """
    while True:
        try:
            await consume_once()
        except Exception as e:
            print(f"⚠️ Connexion RabbitMQ perdue : {e}, retry dans 5s...")
            await asyncio.sleep(5)


if __name__ == "__main__":
    asyncio.run(consume_forever())
