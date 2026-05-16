import { createFileRoute } from "@tanstack/react-router";
import { Baby, Heart, Sun, Smile } from "lucide-react";

export const Route = createFileRoute("/nursery")({
  head: () => ({
    meta: [
      { title: "Nursery School & Daycare — Athira Academy" },
      { name: "description", content: "Pre-KG, LKG, UKG and full daycare at Athira Academy — a warm, playful start to learning in Nagercoil." },
      { property: "og:title", content: "Nursery & Daycare — Athira Academy" },
      { property: "og:description", content: "Pre-KG, LKG, UKG and daycare." },
    ],
  }),
  component: NurseryPage,
});

const programs = [
  { name: "Pre-KG", desc: "Gentle first steps — songs, stories and sensory play." },
  { name: "LKG", desc: "Letters, numbers and friendships in a play-based setting." },
  { name: "UKG", desc: "Reading readiness, early writing and confident expression." },
  { name: "Daycare", desc: "A safe, loving second home for the full day." },
];

const features = [
  { icon: Heart, title: "Warm caregivers", desc: "Patient, trained teachers who know each child." },
  { icon: Sun, title: "Bright, safe space", desc: "Child-proofed rooms with natural light." },
  { icon: Smile, title: "Play-based learning", desc: "Curiosity-led activities every day." },
  { icon: Baby, title: "Healthy routines", desc: "Nutritious meals, naps and outdoor time." },
];

export default function NurseryPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <header className="max-w-2xl mb-12">
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">Nursery & Daycare</p>
        <h1 className="font-display text-5xl text-foreground">A loving first school.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Little learners need big love. Our nursery and daycare give children the warmth, play and routine they thrive in.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {programs.map((p) => (
          <div key={p.name} className="p-6 rounded-2xl bg-card border border-border">
            <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground grid place-items-center font-display mb-4">
              {p.name[0]}
            </div>
            <h3 className="font-display text-xl mb-2">{p.name}</h3>
            <p className="text-muted-foreground text-sm">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex gap-4 p-6 rounded-2xl bg-secondary/60">
            <Icon className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h4 className="font-medium mb-1">{title}</h4>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
