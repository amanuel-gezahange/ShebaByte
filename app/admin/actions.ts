"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, endSession, isAdmin, startSession } from "@/lib/admin";
import { tooMany } from "@/lib/request";
import { db } from "@/lib/supabase";

const PAGE = "/admin/reviews";

// Server actions can be called directly by anyone, so each one checks the sign-in itself.
async function requireAdmin() {
  if (!(await isAdmin())) redirect(PAGE);
}

export async function signIn(form: FormData) {
  if (await tooMany("admin", 8)) redirect(`${PAGE}?error=wait`);
  if (!checkPassword(String(form.get("password") ?? ""))) redirect(`${PAGE}?error=password`);
  await startSession();
  redirect(PAGE);
}

export async function signOut() {
  await endSession();
  redirect(PAGE);
}

export async function moderate(form: FormData) {
  await requireAdmin();
  const id = Number(form.get("id"));
  const action = String(form.get("action"));
  const table = db().from("reviews");
  const { error } = action === "delete" ? await table.delete().eq("id", id)
    : action === "published" || action === "hidden" ? await table.update({ status: action }).eq("id", id)
    : { error: { message: "unknown action" } };
  if (error) console.error("[admin] could not change review:", error.message);
  revalidatePath("/", "layout"); // the home page, menu, /reviews and sitemap all show reviews
}
