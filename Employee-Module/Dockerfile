# 🌱 Build stage: Compile the application
FROM maven:3.9.8-eclipse-temurin-17 AS builder

# 📁 Set working directory
WORKDIR /app

# 📋 Copy Maven configuration and download dependencies (cache layer)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# 📋 Copy source code
COPY src ./src

# 🛠️ Build the application, skipping tests to save time
RUN mvn clean package -DskipTests

# 🌱 Final stage: Run the application
FROM eclipse-temurin:17-jre-jammy

# 📁 Set working directory
WORKDIR /app

# 🔐 Install CA certificates for HTTPS/SSL (needed for smtp.gmail.com)
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# 👤 Create a non-root user
RUN useradd -m -s /bin/bash myuser

# 📦 Copy the built JAR from the builder stage
COPY --from=builder --chown=myuser:myuser /app/target/Employee-Module-0.0.1-SNAPSHOT.jar app.jar

# 🔐 Run as non-root user
USER myuser

# 🌐 Expose the port (8084 for employee-module)
EXPOSE 8084

# 🚀 Run the application with optimized JVM settings
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
