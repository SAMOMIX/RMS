import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import Post from "@/models/Post";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { writePostsSnapshot } from "@/lib/site-snapshots";

export async function GET() {
  const connection = await connectToDatabase();
  if (!connection) {
    return NextResponse.json({ posts: [] });
  }

  const posts = await Post.find().sort({ publishedAt: -1, createdAt: -1 }).lean();
  const normalizedPosts = JSON.parse(JSON.stringify(posts));
  await writePostsSnapshot(normalizedPosts);
  return NextResponse.json({ posts: normalizedPosts });
}

export async function POST(request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const body = await request.json();
  const connection = await connectToDatabase();
  if (!connection) {
    return NextResponse.json({ error: "MongoDB n'est pas configuré." }, { status: 503 });
  }

  const post = await Post.create(body);
  const posts = await Post.find().sort({ publishedAt: -1, createdAt: -1 }).lean();
  await writePostsSnapshot(JSON.parse(JSON.stringify(posts)));
  revalidateTag("site-posts");

  return NextResponse.json({ post });
}
