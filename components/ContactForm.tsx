"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

const SUBJECTS = [
  "An order", "A meal plan", "Delivery to my area",
  "Menu or nutrition question", "Something else",
];

/**
 * The designer's form, wired to WhatsApp instead of a server.
 *
 * Their markup posts to /api/contact, and their own fallback panel admits
 * that endpoint does not exist. This site is a static export, so there is no
 * server to receive it — and an inbox nobody checks is worse than no form.
 * The fields, validation and wording are theirs; on submit it composes the
 * same message and hands it to the channel Jemima actually reads.
 */
export default function ContactForm() {
  const [v, setV] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [touched, setTouched] = useState(false);
  const [link, setLink] = useState<string | null>(null);

  const errors = {
    name: v.name.trim() ? null : "Please enter your name.",
    phone: v.phone.replace(/\D/g, "").length >= 8 ? null : "Please enter a valid phone number.",
    subject: v.subject ? null : "Please choose a subject.",
    message: v.message.trim() ? null : "Please enter your message.",
  };
  const valid = Object.values(errors).every((e) => e === null);

  const field = "min-h-11 rounded border border-warmgrey bg-cream px-3.5 py-2.5 t-body text-charcoal focus:border-olive";
  const err = (k: keyof typeof errors) =>
    touched && errors[k] ? <span className="t-label-sm text-[color:var(--color-error)]">{errors[k]}</span> : null;

  return (
    <div>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setTouched(true);
          if (!valid) return;
          const text = [
            `Hi Salsa Salad! (${v.subject})`,
            `Name: ${v.name.trim()}`,
            `Phone: ${v.phone.trim()}`,
            v.email.trim() ? `Email: ${v.email.trim()}` : null,
            `Message: ${v.message.trim()}`,
          ].filter(Boolean).join("\n");
          setLink(waLink(text));
        }}
        className="flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="t-label text-charcoal">Name <span className="text-accent-dark">*</span></span>
            <input type="text" required value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })}
              placeholder="Your full name" aria-invalid={touched && !!errors.name} className={field} />
            {err("name")}
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="t-label text-charcoal">Phone number <span className="text-accent-dark">*</span></span>
            <input type="tel" required value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })}
              placeholder="+91 98765 43210" aria-invalid={touched && !!errors.phone} className={field} />
            {err("phone")}
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="t-label text-charcoal">Email <span className="text-subtle">(optional)</span></span>
            <input type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })}
              placeholder="you@example.com" className={field} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="t-label text-charcoal">Subject <span className="text-accent-dark">*</span></span>
            <select required value={v.subject} onChange={(e) => setV({ ...v, subject: e.target.value })}
              aria-invalid={touched && !!errors.subject} className={field}>
              <option value="">Choose a topic</option>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {err("subject")}
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="t-label text-charcoal">Message <span className="text-accent-dark">*</span></span>
          <textarea rows={4} required value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })}
            placeholder="Tell us what you'd like to ask or order…"
            aria-invalid={touched && !!errors.message}
            className="rounded border border-warmgrey bg-cream px-3.5 py-2.5 t-body text-charcoal focus:border-olive" />
          {err("message")}
        </label>

        <div className="pt-2">
          <button type="submit" className="btn btn-primary">Review &amp; continue</button>
        </div>
      </form>

      {link && (
        <div role="status" className="mt-6 flex flex-col gap-3 rounded-md border border-olive bg-sage p-5">
          <h3 className="t-title text-olive">Your message is ready</h3>
          <p className="t-body text-charcoal">
            We take orders and questions on WhatsApp, so your message goes straight to the kitchen rather than an
            inbox. Tap below to send it — nothing is submitted until you do.
          </p>
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary self-start">
            <MessageCircle size={18} aria-hidden="true" />
            Send on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
