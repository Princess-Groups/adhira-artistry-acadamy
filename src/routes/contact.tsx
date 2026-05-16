import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Instagram } from "lucide-react";
import { INSTAGRAM_URL, PHONE, ADDRESS } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Athira Academy" },
      { name: "description", content: "Visit, call or message Athira Academy in Nagercoil." },
      { property: "og:title", content: "Contact Athira Academy" },
      { property: "og:description", content: "Get in touch with Athira Academy, Nagercoil." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const mapsQuery = encodeURIComponent(ADDRESS);
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <header className="max-w-2xl mb-12">
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">Contact</p>
        <h1 className="font-display text-5xl text-foreground">Come say hello.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          We'd love to meet you and show you around the academy.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition">
            <Phone className="w-6 h-6 text-primary mt-0.5" />
            <div>
              <div className="text-sm text-muted-foreground">Phone</div>
              <div className="font-display text-xl">{PHONE}</div>
            </div>
          </a>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border">
            <MapPin className="w-6 h-6 text-primary mt-0.5" />
            <div>
              <div className="text-sm text-muted-foreground">Address</div>
              <div className="font-display text-xl leading-snug">{ADDRESS}</div>
            </div>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition">
            <Instagram className="w-6 h-6 text-primary mt-0.5" />
            <div>
              <div className="text-sm text-muted-foreground">Instagram</div>
              <div className="font-display text-xl">@athiraacademy</div>
            </div>
          </a>
        </div>
        <div className="rounded-2xl overflow-hidden border border-border min-h-[360px]">
          <iframe
            title="Athira Academy location"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="w-full h-full min-h-[360px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
