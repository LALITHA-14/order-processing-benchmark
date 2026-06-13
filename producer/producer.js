require("dotenv").config();

const { Kafka } = require("kafkajs");
const amqp = require("amqplib");

const kafka = new Kafka({
 brokers:[process.env.KAFKA_BOOTSTRAP_SERVERS]
});

const producer = kafka.producer();

async function start(){

 await producer.connect();

 const rabbitConn =
 await amqp.connect(process.env.RABBITMQ_URL);

 const channel =
 await rabbitConn.createChannel();

 await channel.assertExchange(
   "order-exchange",
   "direct",
   { durable:true }
 );

 setInterval(async ()=>{

   const order = {
      order_id:"ORD-"+Date.now(),
      user_id:"USR-1",
      product_id:"P-1",
      amount:100,
      timestamp:Date.now(),
      produced_at:process.hrtime.bigint().toString()
   };

   await producer.send({
      topic:"orders",
      messages:[
        {
          key:order.order_id,
          value:JSON.stringify(order)
        }
      ]
   });

   channel.publish(
      "order-exchange",
      "order.created",
      Buffer.from(JSON.stringify(order))
   );

   console.log("Order Published");

 },1000);

}

start();