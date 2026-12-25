import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/data";

export default function CTABand({
  title = "Your next good meal is just a message away.",
  body = "Message us on WhatsApp with what you would like and your delivery day. We'll confirm your timing and total, then prepare it fresh.",
}: { title?: string; body?: string }) {
  return (
    <section className="bg-sage">
      <div className="shell flex flex-col items-center gap-5 py-14 text-center lg:py-20">
        <h2 data-reveal className="t-headline max-w-2xl text-olive">{title}</h2>
        <p data-reveal data-reveal-delay="60" className="t-body max-w-xl text-charcoal">{body}</p>
        <a
          data-reveal data-reveal-delay="120"
          href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Order on WhatsApp
        </a>
      </div>
    </section>
  );
}
