import {kafka} from './client.js';

async function consumeMessages() {
const group =process.argv[2] || "user-1";
  const consumer = kafka.consumer({ groupId:group });
  console.log("Connecting consumer...");
  await consumer.connect();
  console.log("Consumer connected!");

  // Subscribe to the topic
  await consumer.subscribe({ topic: "rider-update", fromBeginning: true });
  console.log("Subscribed to topic!");
    // Listen for new messages
    await consumer.run({ 
        eachMessage: async ({ topic, partition, message }) => {
            console.log({
                group,
                partition,
                offset: message.offset,
                value: message.value.toString(),
                topic: topic
            });
        },
    });
}

consumeMessages().catch(console.error);