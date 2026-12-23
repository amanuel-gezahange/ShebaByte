"use server";
import nodemailer from "nodemailer";
import { needs, services, site } from "@/lib/data";
import { tooMany } from "@/lib/request";
import { db, dbConfigured } from "@/lib/supabase";

export type ContactValues = { name: string; contact: string; need: string; msg: string };
export type ContactState = { ok: boolean; message: string; errors?: Record<string, string>; values?: ContactValues };

export type ReviewValues = { name: string; role: string; business: string; service: string; contact: string; quote: string; consent: boolean };
export type ReviewState = { ok: boolean; message: string; errors?: Record<string, string>; values?: ReviewValues };

const isDev = process.env.NODE_ENV !== "production";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// A phone number: digits with optional +, spaces, dashes or brackets, and at least 9 digits.
const isPhone = (s: string) => /^\+?[\d\s()-]+$/.test(s) && s.replace(/\D/g, "").length >= 9 && s.replace(/\D/g, "").length <= 15;
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const field = (form: FormData, k: string, max: number) => oneLine(String(form.get(k) ?? "")).slice(0, max);

/** Emails the site owner. Tries the business mailbox (Neo) first, then Gmail as a backup, using whichever have credentials set.
    "off" means no mail credentials are set at all, so nothing was sent. */
async function deliver(mail: { subject: string; text: string; replyTo?: string }): Promise<"sent" | "off" | "failed"> {
  const env = process.env;
  const senders = [
    env.MAIL_USER && env.MAIL_PASSWORD && { name: "neo", user: env.MAIL_USER, transport: { host: env.MAIL_HOST || "smtp0001.neo.space", port: 465, secure: true, auth: { user: env.MAIL_USER, pass: env.MAIL_PASSWORD } } },
    env.GMAIL_USER && env.GMAIL_APP_PASSWORD && { name: "gmail", user: env.GMAIL_USER, transport: { service: "gmail", auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD } } },
  ].filter((s) => !!s);
  if (!senders.length) return "off";
  for (const s of senders) {
    try {
      await nodemailer.createTransport(s.transport).sendMail({ from: `"ShebaByte website" <${s.user}>`, to: env.CONTACT_TO || "info@shebabyte.com", ...mail });
      return "sent";
    } catch (e) {
      console.error(`[mail] send through ${s.name} failed`, e);
    }
  }
  return "failed";
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (String(form.get("website") ?? "").trim()) return { ok: true, message: "Thanks! We'll be in touch shortly." };
  if (await tooMany("contact")) return { ok: false, message: "You've sent several messages recently. Please wait a few minutes, or email info@shebabyte.com directly." };

  const name = field(form, "name", 100);
  // Visitors may leave a phone number or an email address, whichever they prefer.
  const contact = field(form, "contact", 200);
  const isEmail = emailRe.test(contact);
  const needRaw = field(form, "need", 200);
  const need = (needs as readonly string[]).includes(needRaw) ? needRaw : needs[0];
  const msg = String(form.get("msg") ?? "").trim().slice(0, 5000);
  const values: ContactValues = { name, contact, need, msg };

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!isEmail && !isPhone(contact)) errors.contact = "Enter a phone number or an email address so we can reply.";
  if (msg.length < 10) errors.msg = "Tell us a little more (10+ characters).";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors, values };

  const thanks = `Thank you, ${name.split(" ")[0]}! We've got your message and we'll get back to you on ${contact} soon.`;
  const result = await deliver({
    subject: `New message from ${name} — ${need}`,
    text: `Name: ${name}\n${isEmail ? "Email" : "Phone"}: ${contact}\nInterested in: ${need}\n\n${msg}\n`,
    ...(isEmail ? { replyTo: `"${name.replace(/"/g, "")}" <${contact}>` } : {}),
  });
  if (result === "sent") return { ok: true, message: thanks };
  if (result === "off" && isDev) {
    // Local development without email credentials: log instead of sending.
    console.log("[contact:not-sent — set MAIL_USER and MAIL_PASSWORD, or the GMAIL_ pair]", values);
    return { ok: true, message: `${thanks} (Dev mode: email not sent — add MAIL_USER and MAIL_PASSWORD to .env.local.)` };
  }
  // Never pretend a message was delivered.
  if (result === "off") console.error("[contact] no mail credentials are set — message NOT sent");
  return { ok: false, message: "Sorry, we couldn't send your message. Please email info@shebabyte.com or call us instead.", values };
}

/** A star rating and review from the website. It waits in /admin/reviews until approved. */
export async function sendReview(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  if (String(form.get("website") ?? "").trim()) return { ok: true, message: "Your review has been sent." };
  if (await tooMany("review")) return { ok: false, message: "You've sent several reviews recently. Please wait a few minutes and try again." };

  const rating = Number(form.get("rating"));
  const serviceRaw = field(form, "service", 100);
  const values: ReviewValues = {
    name: field(form, "name", 100), role: field(form, "role", 80), business: field(form, "business", 120),
    service: services.some((s) => s.name === serviceRaw) ? serviceRaw : "", contact: field(form, "contact", 200),
    quote: String(form.get("quote") ?? "").replace(/\s+/g, " ").trim().slice(0, 1500), consent: form.get("consent") === "on",
  };

  const errors: Record<string, string> = {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = "Please choose a rating from 1 to 5 stars.";
  if (values.quote.length < 20) errors.quote = "Please write a sentence or two (20+ characters).";
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (values.business.length < 2) errors.business = "Please enter your business name.";
  if (!values.consent) errors.consent = " Please tick this box so we are allowed to publish your review.";
  if (Object.keys(errors).length) return { ok: false, message: "Please fix the highlighted fields.", errors, values };

  if (!dbConfigured) return { ok: false, message: "Reviews are not available right now. Please try again later.", values };
  const { error } = await db().from("reviews").insert({
    rating, quote: values.quote, name: values.name, business: values.business,
    role: values.role || null, service: values.service || null, contact: values.contact || null,
  });
  if (error) {
    console.error("[review] could not save:", error.message);
    return { ok: false, message: "Sorry, we couldn't save your review. Please try again in a few minutes.", values };
  }

  // Tell us one is waiting. The review is already saved, so a mail problem does not matter to the client.
  await deliver({
    subject: `New ${rating}-star review from ${values.name}`,
    ...(emailRe.test(values.contact) ? { replyTo: values.contact } : {}),
    text: `${"★".repeat(rating)}${"☆".repeat(5 - rating)}\n\n${values.quote}\n\n— ${values.name}, ${values.business}\nContact: ${values.contact || "not given"}\n\nPublish or hide it: ${site.url}/admin/reviews\n`,
  });
  return { ok: true, message: "Your review will appear on our website once we have checked it." };
}
