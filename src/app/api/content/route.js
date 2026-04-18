import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import Content from "@/models/Content";
import { isAdminAuthenticated } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { getAdminSiteSettings } from "@/lib/site-content";
import { writeSettingsSnapshot } from "@/lib/site-snapshots";

export async function GET() {
  const { content } = await getAdminSiteSettings();
  return NextResponse.json({ content });
}

export async function PUT(request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const body = await request.json();
  const connection = await connectToDatabase();
  if (!connection) {
    return NextResponse.json({ error: "MongoDB n'est pas configuré." }, { status: 503 });
  }

  const doc = await Content.findOneAndUpdate({ key: "site" }, { data: body }, { new: true, upsert: true });
  await writeSettingsSnapshot(doc.data);
  revalidateTag("site-settings");

  return NextResponse.json({ content: doc.data });
}
