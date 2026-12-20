import type { Metadata } from "next";
import Link from "next/link";
import Stars from "@/components/Stars";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { db, dbConfigured } from "@/lib/supabase";
import { moderate, signIn, signOut } from "../actions";

export const metadata: Metadata = { title: "Manage reviews", robots: { index: false, follow: false } };

const tabs = [["pending", "Waiting"], ["published", "Published"], ["hidden", "Hidden"]] as const;
const PER_PAGE = 20;
const errors: Record<string, string> = { password: "Wrong password.", wait: "Too many tries. Wait 10 minutes." };
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Addis_Ababa" });

type Props = { searchParams: Promise<{ tab?: string; page?: string; error?: string }> };

export default async function AdminReviewsPage({ searchParams }: Props) {
  const query = await searchParams;
  const error = errors[query.error ?? ""];
  const shell = (children: React.ReactNode) => (
    <main id="main" className="min-h-screen px-5 pt-28 pb-24"><div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold text-fg">Manage reviews</h1>
      {error && <p role="alert" className="mt-4 text-rose-300">{error}</p>}
      {children}
    </div></main>
  );

  if (!adminConfigured || !dbConfigured) {
    return shell(<p className="mt-6">Not set up yet. Add SUPABASE_URL, SUPABASE_SECRET_KEY and ADMIN_PASSWORD (12 characters or more), then restart. See the README.</p>);
  }
  if (!(await isAdmin())) {
    return shell(
      <form action={signIn} className="mt-8 max-w-sm space-y-4">
        <label className="block text-sm font-medium text-fg">Password<input type="password" name="password" autoComplete="current-password" required className="input mt-1.5" /></label>
        <button className="btn w-full">Sign in</button>
      </form>,
    );
  }

  const tab = tabs.find(([id]) => id === query.tab)?.[0] ?? "pending";
  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const from = (page - 1) * PER_PAGE;
  const header = (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {tabs.map(([id, label]) => <Link key={id} href={`?tab=${id}`} aria-current={tab === id ? "page" : undefined} className="rounded-full border border-white/10 px-4 py-1.5 text-sm hover:text-fg aria-[current]:bg-brand aria-[current]:text-white">{label}</Link>)}
        <form action={signOut} className="ml-auto"><button className="text-sm text-dim hover:text-fg">Sign out</button></form>
      </div>
    </>
  );
  const pager = (total: number) => total > PER_PAGE && (
    <nav className="mt-6 flex items-center gap-4 text-sm">
      {page > 1 && <Link href={`?tab=${tab}&page=${page - 1}`} className="link">Newer</Link>}
      <span className="text-dim">Page {page} of {Math.ceil(total / PER_PAGE)}</span>
      {page * PER_PAGE < total && <Link href={`?tab=${tab}&page=${page + 1}`} className="link">Older</Link>}
    </nav>
  );

  const { data, count, error: failed } = await db().from("reviews").select("*", { count: "exact" }).eq("status", tab)
    .order("created_at", { ascending: false }).range(from, from + PER_PAGE - 1);
  return shell(
    <>
      {header}
      <p className="mt-4 text-sm text-dim">Publish honest reviews whatever their rating. Hide only spam, abuse or reviews from people who were never your client.</p>
      {failed && <p className="mt-4 text-rose-300">Could not load: {failed.message}</p>}
      {data?.length === 0 && <p className="mt-6">Nothing here.</p>}
      <ul className="mt-6 space-y-4">
        {data?.map((r) => (
          <li key={r.id} className="card p-6">
            <div className="flex justify-between gap-3"><Stars rating={r.rating} /><span className="text-xs text-dim">{day(r.created_at)}</span></div>
            <p className="mt-3 break-words text-fg">{r.quote}</p>
            <p className="mt-3 text-sm">{[r.name, r.role, r.business].filter(Boolean).join(", ")}{r.service && ` · ${r.service}`}{r.contact && ` · ${r.contact}`}</p>
            <form action={moderate} className="mt-4 flex flex-wrap gap-3">
              <input type="hidden" name="id" value={r.id} />
              {tab !== "published" && <button name="action" value="published" className="btn">Publish</button>}
              {tab !== "hidden" && <button name="action" value="hidden" className="btn btn-outline">Hide</button>}
              <details className="ml-auto text-sm">
                <summary className="cursor-pointer py-2.5 text-dim">Delete…</summary>
                <button name="action" value="delete" className="btn btn-outline text-rose-300">Delete for good</button>
              </details>
            </form>
          </li>
        ))}
      </ul>
      {pager(count ?? 0)}
    </>,
  );
}
