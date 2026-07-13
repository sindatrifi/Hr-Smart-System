# 🌱 Build stage: Compile the application
FROM maven:3.9.8-eclipse-temurin-17 AS builder

# 📁 Set working directory
WORKDIR /app

# 📋 Copier le pom.xml et mettre en cache les dépendances
COPY pom.xml .
RUN mvn dependency:go-offline -B

# 📋 Copier le code source
COPY src ./src

# 🛠️ Compiler l'application en ignorant les tests
RUN mvn clean package -DskipTests

# 🌱 Final stage: Image JRE Java 17 basée sur Jammy
FROM eclipse-temurin:17-jre-jammy

# 📁 Définir le dossier de travail
WORKDIR /app

# 👤 Créer un utilisateur non-root sécurisé
RUN useradd -m -s /bin/bash myuser

# 📦 Copier le JAR compilé depuis le builder stage
COPY --from=builder --chown=myuser:myuser /app/target/Module-Project-0.0.1-SNAPSHOT.jar app.jar

# 🔐 Passer à l'utilisateur non-root
USER myuser

# 🌐 Exposer le port du microservice
EXPOSE 8082

# 🚀 Lancer l'application avec options JVM adaptées aux conteneurs
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
