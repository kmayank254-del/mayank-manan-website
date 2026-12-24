import { SiteHeader } from "@/components/SiteHeader";
import { getPublicCms } from "@/lib/cms";

export async function SiteHeaderShell() {
  const { products, posts } = await getPublicCms();
  return <SiteHeader hasProducts={products.length > 0} hasJournal={posts.length > 0} />;
}
