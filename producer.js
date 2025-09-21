import { kafka } from "./client.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
async function produceMessage() {
  const producer = kafka.producer();
  console.log("Connecting producer...");
  await producer.connect();
  console.log("Producer connected!");

  // Send a message
  console.log("Sending message...");
  rl.setPrompt('>');
  rl.prompt();
    rl.on('line', async (line) => {
        const [rider,location] = line.split(" ");
        console.log(`Rider is: ${rider} and location is: ${location}`);
        await producer.send({
    topic: "rider-update",
    messages: [
      {partition: location?.toLowerCase() === "north" ? 0 : 1, 
         key :"location-update",
          value: JSON.stringify({ Name: rider, location })  
         },
    ],
  });
}).on('close', async() => {

  await producer.disconnect();
    console.log('Producer disconnected!');  
    process.exit(0);
});
}

produceMessage().catch(console.error);