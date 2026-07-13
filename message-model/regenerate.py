from transformers import XLMRobertaTokenizer
import joblib

tokenizer = XLMRobertaTokenizer.from_pretrained('xlm-roberta-base')
joblib.dump(tokenizer, 'models/sentiment_encoder.joblib')
joblib.dump(tokenizer, 'models/emotion_encoder.joblib')
joblib.dump(tokenizer, 'models/topic_encoder.joblib')
print("✅ Tokenizers saved to models/")