import Content from "@/models/Content";
import Post from "@/models/Post";
import { connectToDatabase } from "@/lib/mongodb";
import { defaultContent, defaultPosts } from "@/lib/default-content";
import {
  readPostsSnapshot,
  readSettingsSnapshot,
  writePostsSnapshot,
  writeSettingsSnapshot
} from "@/lib/site-snapshots";

export async function getSiteSettings() {
  const content = await readSettingsSnapshot();
  return { content };
}

export async function getSitePosts() {
  const posts = await readPostsSnapshot();
  return { posts };
}

export async function getSiteContent() {
  const [content, posts] = await Promise.all([readSettingsSnapshot(), readPostsSnapshot()]);
  return { content, posts };
}

export async function getAdminSiteSettings() {
  const connection = await connectToDatabase();

  if (!connection) {
    const content = await readSettingsSnapshot();
    return { content };
  }

  const contentDoc = await Content.findOne({ key: "site" }).lean();
  const content = contentDoc?.data || defaultContent;
  await writeSettingsSnapshot(content);

  return { content };
}

export async function getAdminSitePosts() {
  const connection = await connectToDatabase();

  if (!connection) {
    const posts = await readPostsSnapshot();
    return { posts };
  }

  const posts = await Post.find().sort({ publishedAt: -1, createdAt: -1 }).lean();
  const normalizedPosts = posts?.length ? JSON.parse(JSON.stringify(posts)) : defaultPosts;
  await writePostsSnapshot(normalizedPosts);

  return { posts: normalizedPosts };
}

export async function getAdminSiteContent() {
  const [{ content }, { posts }] = await Promise.all([getAdminSiteSettings(), getAdminSitePosts()]);
  return { content, posts };
}
