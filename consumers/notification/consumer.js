const amqp = require("amqplib");

async function start() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL);
  const ch = await conn.createChannel();

  await ch.assertExchange("order-exchange", "direct", { durable: true });
  await ch.assertExchange("dlx-exchange", "fanout", { durable: true });

  await ch.assertQueue("inventory-q", {
    durable: true,
    arguments: {
      "x-dead-letter-exchange": "dlx-exchange"
    }
  });

  await ch.bindQueue("inventory-q", "order-exchange", "order.created");

  await ch.assertQueue("failed-orders-q", { durable: true });
  await ch.bindQueue("failed-orders-q", "dlx-exchange", "");

  ch.consume("inventory-q", (msg) => {
    const order = JSON.parse(msg.content.toString());

    try {
      if (order.amount < 0) throw new Error("Invalid order");

      console.log("Notification processed:", order.order_id);
      ch.ack(msg);
    } catch (err) {
      ch.nack(msg, false, false); // sends to DLX
    }
  });
}

start();