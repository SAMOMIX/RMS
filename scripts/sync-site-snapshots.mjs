import fs from "fs/promises";
import path from "path";
import mongoose from "mongoose";

const projectRoot = process.cwd();
const envPath = path.join(projectRoot, ".env.local");

async function loadEnvFile(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim();
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

await loadEnvFile(envPath);

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is missing from .env.local");
}

const connection = await mongoose.connect(process.env.MONGODB_URI, {
  bufferCommands: false,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 15000,
  maxPoolSize: 10
});

const contentCollection = connection.connection.collection("contents");
const postsCollection = connection.connection.collection("posts");

const contentDoc = await contentCollection.findOne({ key: "site" });
const posts = await postsCollection.find({}).sort({ publishedAt: -1, createdAt: -1 }).toArray();

const dataDirectory = path.join(projectRoot, "src", "data");
await fs.mkdir(dataDirectory, { recursive: true });
await fs.writeFile(path.join(dataDirectory, "site-settings.json"), `${JSON.stringify(contentDoc?.data || {}, null, 2)}\n`, "utf8");
await fs.writeFile(path.join(dataDirectory, "site-posts.json"), `${JSON.stringify(posts, null, 2)}\n`, "utf8");

await mongoose.disconnect();

console.log("Snapshots synchronized successfully.");
