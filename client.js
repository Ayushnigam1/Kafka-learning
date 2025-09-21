import { Kafka } from "kafkajs";

export const kafka = new Kafka({
  clientId: "my-first-kafka-app",
  brokers: ["192.168.1.5:9092"],
});