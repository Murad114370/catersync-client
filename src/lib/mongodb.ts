import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

function createClient() {
  const client = new MongoClient(process.env.MONGODB_URI!, { maxIdleTimeMS: 5000 });
  attachDatabasePool(client);
  return client;
}

export const mongoClient = globalForMongo.mongoClient ?? createClient();
globalForMongo.mongoClient = mongoClient;