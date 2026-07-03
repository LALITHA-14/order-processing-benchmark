# Order Processing Benchmark System (Kafka + RabbitMQ + Docker)

## 📌 Project Overview
This project is a distributed order-processing benchmark system built using:

- Apache Kafka (message streaming)
- RabbitMQ (message queue)
- Zookeeper (Kafka coordination)
- Producer service (Node.js / KafkaJS)
- Docker & Docker Compose (container orchestration)

The system continuously generates and streams messages to Kafka for benchmarking order-processing pipelines.

---

## 🏗 Architecture
```bash
Producer Service
|
v
Kafka Topic <---- Zookeeper (coordination)
|
v
RabbitMQ (optional queue integration layer)
```


---

## ⚙️ Tech Stack

- Kafka 7.6.0 (Confluent)
- Zookeeper
- RabbitMQ (Management enabled)
- Node.js (KafkaJS Producer)
- Docker & Docker Compose

---

## 🚀 How to Run

### 1. Stop existing containers
```bash
docker compose down -v
```

### 2. Start infrastructure services
```bash
docker compose up -d zookeeper
docker compose up -d kafka
docker compose up -d rabbitmq
```

### 3. Start producer
```bash
docker compose up -d producer
```

### 4. Check running services
```bash
docker compose ps
```

## 📊 Expected Output
```bash
Producer logs:

Produced: 1783073893253
Produced: 1783073893753
...
```
Kafka should start without connection errors and messages should continuously flow.

## 🧪 Validation Checklist
 Zookeeper running
 Kafka running
 RabbitMQ healthy
 Producer continuously producing messages
 No connection errors in logs

##  🧹 Cleanup
```bash
docker compose down -v
docker system prune -f
```

## 📌 Notes
KafkaJS warning about partitioner is harmless.
Ensure ports are free: 9092, 2181, 5672, 15672