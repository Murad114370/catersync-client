import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { MongoClient } from 'mongodb';
// import { mongoClient } from "./mongodb";
const uri = process.env.MONGODB_URI!;

if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

const db = (await clientPromise).db("catersync");

export const auth = betterAuth({
  database: mongodbAdapter(db,{client}),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "customer", input: false },
      isActive: { type: "boolean", defaultValue: true, input: false },
      phone: { type: "string", required: false },
    },
  },
  plugins: [
    jwt({
      jwt: {
        definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }),
      },
    }),
  ],
});