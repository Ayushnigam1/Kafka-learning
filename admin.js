import { kafka } from "./client.js";

async function init(){
    const admin = kafka.admin();
    console.log("Connecting admin...");
    await admin.connect();
    console.log("Admin Connected !");
    
    // Create a topic
    console.log("Creating topic...");
    await admin.createTopics({
        topics: [{ 
            topic: "rider-update",
            numPartitions: 2
         }],
    });
     console.log("Topic created")

    // List all topics
    const topics = await admin.listTopics();
    console.log("Topics:", topics);
    
    // Delete a topic
     await admin.disconnect();
}
init().catch(console.error);