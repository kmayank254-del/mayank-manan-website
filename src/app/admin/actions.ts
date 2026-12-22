"use server";

import { revalidatePath } from "next/cache";
import { invalidateCmsMemoryCache } from "@/lib/cms";
import { verifyAdminIdToken } from "@/lib/firebase-admin";

export async function revalidatePublicSite(idToken: string) {
  await verifyAdminIdToken(idToken);
  invalidateCmsMemoryCache();
  revalidatePath("/", "layout");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/products");
  revalidatePath("/pricing");
  revalidatePath("/blog");
  revalidatePath("/contact");
  return { ok: true };
}
