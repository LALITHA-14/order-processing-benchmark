\# Order Processing Benchmark



\## Overview



This project benchmarks Kafka and RabbitMQ for an order processing system using:



\- 1 Producer

\- 3 Consumers

&#x20; - Inventory Service

&#x20; - Notification Service

&#x20; - Analytics Service



The system measures throughput, latency, consumer recovery, and reliability.



\---



\## Architecture



Producer publishes order events to:



\### Kafka



Topic:



orders



Consumer Groups:



\- inventory-cg

\- notification-cg

\- analytics-cg



\### RabbitMQ



Exchange:



order-exchange



Queues:



\- inventory-q

\- notification-q

\- analytics-q



Routing Key:



order.created



Dead Letter Queue:



failed-orders-q



\---



\## Setup



\### Clone



```bash

git clone <repository-url>

cd order-processing-benchmark

```



\### Configure Environment

```bash

Create .env from .env.example

```



\### Start Services

```bash

docker compose up -d

```



\### Verify

```bash

docker compose ps

```



\### RabbitMQ Management

```bash

URL:

http://localhost:15672

```



\### Credentials:

```bash

guest / guest

```



\### Kafka Topic

```bash

Topic Name:



orders



Partitions:



3



Replication Factor:



1



Benchmark Results

System	Throughput (msg/s)	P99 Latency (ms)

Kafka	TBD	TBD

RabbitMQ	TBD	TBD

Offline Consumer Recovery Test

```



\### Procedure:



Stop notification consumer

Produce messages

Wait 60 seconds

Restart consumer

Measure catch-up time

Decision Guide

Use Kafka When

High throughput is required

Event replay is needed

Long-term message retention is important

Analytics workloads dominate

Use RabbitMQ When

Low latency is required

Traditional message queues are needed

Request/response workflows exist

Complex routing is required



\### Project Structure

```bash

order-processing-benchmark/

├── producer/

├── consumers/

│   ├── inventory/

│   ├── notification/

│   └── analytics/

├── scripts/

├── benchmarks/

│   ├── kafka/

│   └── rabbitmq/

├── submission.json

├── docker-compose.yml

├── README.md

└── .env.example

```



\### Submission Metrics

```bash

See:

submission.json

```

