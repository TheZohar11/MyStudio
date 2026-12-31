import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is not set in .env");
}
const client = new MongoClient(uri);
let usersCollection;
let classesCollection;

export async function connectDB() {
  await client.connect();
  const db = client.db("yogaStudio");
  usersCollection = db.collection("users");
  classesCollection = db.collection("classes");
  await usersCollection.createIndex({ email: 1 }, { unique: true });
  console.log("connected to mongo");
}

export function getUsersCollection() {
  if (!usersCollection) {
    throw new Error("DB not initialized");
  }
  return usersCollection;
}

export function getClassesCollection() {
  if (!classesCollection) {
    throw new Error("DB not initialized");
  }
  return classesCollection;
}
