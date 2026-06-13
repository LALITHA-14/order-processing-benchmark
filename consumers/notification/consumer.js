require("dotenv").config();

const { Kafka } = require("kafkajs");

const kafka = new Kafka({
 brokers:[process.env.KAFKA_BOOTSTRAP_SERVERS]
});

const consumer = kafka.consumer({
 groupId:"notification-cg"
});

async function run(){

 await consumer.connect();

 await consumer.subscribe({
   topic:"orders",
   fromBeginning:true
 });

 await consumer.run({

  autoCommit:false,

  eachMessage:async({
    topic,
    partition,
    message
  })=>{

    const order =
      JSON.parse(message.value.toString());

    console.log(
      "Inventory Processed",
      order.order_id
    );

    await consumer.commitOffsets([
      {
       topic,
       partition,
       offset:
       String(Number(message.offset)+1)
      }
    ]);

  }
 });

}

run();