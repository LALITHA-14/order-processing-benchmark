const { Kafka } = require("kafkajs");
const amqp = require("amqplib");

const kafka = new Kafka({
  clientId: "order-producer",
  brokers: ["kafka:9092"]
});

const producer = kafka.producer();

const RABBIT_URL = process.env.RABBITMQ_URL;

async function initKafka() {
  const admin = kafka.admin();
  await admin.connect();

  await admin.createTopics({
    topics: [{
      topic: "orders",
      numPartitions: 3,
      replicationFactor: 1
    }]
  });

  await admin.disconnect();
}

async function sendKafka(order) {
  await producer.send({
    topic: "orders",
    messages: [{
      key: order.order_id,
      value: JSON.stringify(order)
    }]
  });
}

async function sendRabbit(order) {
  const conn = await amqp.connect(RABBIT_URL);
  const ch = await conn.createChannel();

  await ch.assertExchange("order-exchange", "direct", { durable: true });

  ch.publish(
    "order-exchange",
    "order.created",
    Buffer.from(JSON.stringify(order))
  );

  setTimeout(() => conn.close(), 500);
}

async function start() {
  await initKafka();
  await producer.connect();

  setInterval(async () => {
    const order = {
      order_id: String(Date.now()),
      user_id: "u1",
      product_id: "p1",
      amount: Math.random() * 100,
      timestamp: Date.now(),
      produced_at: process.hrtime.bigint().toString()
    };

    await sendKafka(order);
    await sendRabbit(order);

    console.log("Produced:", order.order_id);
  }, 500);
}

start();