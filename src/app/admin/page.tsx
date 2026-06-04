import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { createPageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  ...PAGE_SEO.admin,
  noIndex: true,
});

export default function AdminPage() {
  return <AdminDashboard />;
}
