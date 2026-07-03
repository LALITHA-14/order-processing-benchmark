require("dotenv").config();

const { Kafka } = require("kafkajs");
const fs = require("fs");

try {
  fs.mkdirSync("./benchmarks", { recursive: true });

  fs.appendFileSync(
    "./benchmarks/latency.json",
    JSON.stringify({ order_id, latency_ns: latency.toString() }) + "\n"
  );
} catch (err) {
  console.error("File write failed:", err);
}

const kafka = new Kafka({
  brokers: [process.env.KAFKA_BOOTSTRAP_SERVERS]
});

const consumer = kafka.consumer({
  groupId: "analytics-cg"
});

async function run() {
  await consumer.connect();

  await consumer.subscribe({
    topic: "orders",
    fromBeginning: true
  });

  await consumer.run({
    autoCommit: false,

    eachMessage: async ({
      topic,
      partition,
      message
    }) => {

      const order = JSON.parse(
        message.value.toString()
      );

      const receivedAt =
        process.hrtime.bigint();

      const latencyNs =
        Number(
          receivedAt -
          BigInt(order.produced_at)
        );

      console.log(
        "Analytics Processed:",
        order.order_id
      );

      console.log(
        "Latency(ns):",
        latencyNs
      );

      fs.appendFileSync(
        "./benchmarks/kafka/latency.json",
        JSON.stringify({
          order_id: order.order_id,
          latency_ns: latencyNs
        }) + "\n"
      );

      await consumer.commitOffsets([
        {
          topic,
          partition,
          offset: String(
            Number(message.offset) + 1
          )
        }
      ]);
    }
  });
}

run().catch(console.error);