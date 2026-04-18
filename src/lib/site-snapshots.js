import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { defaultContent, defaultPosts } from "@/lib/default-content";

const dataDirectory = path.join(process.cwd(), "src", "data");
const settingsPath = path.join(dataDirectory, "site-settings.json");
const postsPath = path.join(dataDirectory, "site-posts.json");

async function ensureDataDirectory() {
  await mkdir(dataDirectory, { recursive: true });
}

async function readJsonFile(filePath, fallback) {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function readSettingsSnapshot() {
  await ensureDataDirectory();
  return readJsonFile(settingsPath, defaultContent);
}

export async function readPostsSnapshot() {
  await ensureDataDirectory();
  return readJsonFile(postsPath, defaultPosts);
}

export async function writeSettingsSnapshot(content) {
  await ensureDataDirectory();
  await writeFile(settingsPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

export async function writePostsSnapshot(posts) {
  await ensureDataDirectory();
  await writeFile(postsPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
}
