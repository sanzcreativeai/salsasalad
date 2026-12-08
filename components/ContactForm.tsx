"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { DAYS } from "@/lib/data";
import { useOrder } from "@/components/OrderProvider";

const TOPICS = ["An order", "A meal plan", "Delivery to my area", "Something else"] as const;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [day, setDay] = useState("");
  const [message, setMessage] = useState("");
  const { review } = useOrder();

  const compose = () => {
    const lines = [`Hi Salsa Salad!`];
    if (name.trim()) lines.push(``, `My name is ${name.trim()}.`);
    lines.push(``, `I'm writing about: ${topic}`);
    if (day) lines.push(`Preferred day: ${day}`);
    if (message.trim()) lines.push(``, message.trim());
    lines.push(``, `My delivery address:`, `(please add)`, ``, `Thank you!`);
    review(lines.join("\n"), "Your message");
  };

  const field =
    "mt-2.5 w-full rounded-sm border border-green/15 bg-white px-4 py-3 text-[0.9rem] text-ink outline-none transition focus:border-gold";
  const label = "block text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-muted";

  return (
    <div className="keyline keyline-inset rounded-[3px] bg-white p-7 sm:p-9">
      <p className="eyebrow">Write to us</p>
      <h3 className="h3 mt-4">We&rsquo;ll draft it, you send it.</h3>
      <p className="body mt-3.5 text-[0.86rem]">
        Fill this in and we&rsquo;ll build the WhatsApp message. You can read and edit it before anything
        is sent.
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <label htmlFor="c-name" className={label}>Your name</label>
          <input
            id="c-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Optional"
            className={field}
            autoComplete="name"
          />
        </div>

        <fieldset>
          <legend className={label}>What&rsquo;s it about?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                aria-pressed={topic === t}
                className={`rounded-full border px-4 py-2 text-[0.76rem] font-medium transition-all duration-300 ${
                  topic === t ? "border-gold bg-gold/12 text-green" : "border-green/15 text-muted hover:border-gold/45"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="c-day" className={label}>Preferred delivery day</label>
          <select id="c-day" value={day} onChange={(e) => setDay(e.target.value)} className={field}>
            <option value="">No preference</option>
            {DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-msg" className={label}>Your message</label>
          <textarea
            id="c-msg"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What would you like to order, or what would you like to know?"
            className={`${field} resize-y`}
          />
        </div>

        <button onClick={compose} className="btn btn-solid w-full">
          <MessageCircle size={16} />
          Review &amp; send on WhatsApp
        </button>
      </div>
    </div>
  );
}
