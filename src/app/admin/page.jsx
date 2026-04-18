import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAdminSiteContent } from "@/lib/site-content";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata = {
  title: "Admin"
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  const { content, posts } = await getAdminSiteContent();
  return <AdminDashboard initialContent={content} initialPosts={posts} />;
}
