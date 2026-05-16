import { createFileRoute } from "@tanstack/react-router";
import classesHero from "@/assets/classes-hero.jpg";
import {
  Music2, Sparkles, Music, Swords, Shield, Flame,
  Flower2, Activity, Wind, PartyPopper, Palette, Scissors,
  Shirt, Calculator, Languages, PenLine, BookOpen, MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const WHATSAPP_NUMBER = "919629295532"; // +91 9629295532

type ClassItem = {
  name: string;
  category: string;
  icon: LucideIcon;
  desc: string;
};

const classes: ClassItem[] = [
  { name: "Abacus", category: "Mind & Academics", icon: Calculator, desc: "Sharpen mental math and concentration with structured abacus levels." },
  { name: "Western Dance", category: "Dance", icon: PartyPopper, desc: "High-energy choreography across hip-hop, contemporary and freestyle." },
  { name: "Classical Dance", category: "Dance", icon: Sparkles, desc: "Traditional Bharatanatyam foundations — posture, mudra and rhythm." },
  { name: "Classical Vocal Music", category: "Music", icon: Music2, desc: "Carnatic vocal training from sarali varisai through varnams and kritis." },
  { name: "Classical Veena", category: "Music", icon: Music, desc: "Learn the divine string instrument with patient, guided lessons." },
  { name: "Classical Violin", category: "Music", icon: Music, desc: "Indian classical violin technique, bowing and ragam practice." },
  { name: "Karate", category: "Martial Arts", icon: Swords, desc: "Belt-graded karate training — discipline, strength and self-defence." },
  { name: "Silambam", category: "Martial Arts", icon: Shield, desc: "Traditional Tamil stick-fighting art rooted in heritage." },
  { name: "Adimurai", category: "Martial Arts", icon: Flame, desc: "Ancient Tamil martial art focused on hand-to-hand combat." },
  { name: "Yoga", category: "Movement", icon: Flower2, desc: "Asana, breathwork and stillness for flexibility and calm." },
  { name: "Gymnastics", category: "Movement", icon: Activity, desc: "Flexibility, balance and tumbling for all ages." },
  { name: "Tai Chi", category: "Movement", icon: Wind, desc: "Slow, flowing movements for balance, focus and inner calm." },
  { name: "Zumba Dance", category: "Dance", icon: PartyPopper, desc: "Fun dance-fitness that gets the whole body moving." },
  { name: "Drawing", category: "Art & Craft", icon: PenLine, desc: "Pencil, shading, perspective and observational drawing." },
  { name: "Art & Craft", category: "Art & Craft", icon: Palette, desc: "Hands-on creative projects with paint, paper and mixed media." },
  { name: "Crochet", category: "Art & Craft", icon: Scissors, desc: "Hook and yarn basics — from chains to finished pieces." },
  { name: "Fashion Designing", category: "Art & Craft", icon: Shirt, desc: "Sketching, draping and the fundamentals of garment design." },
  { name: "Spoken English", category: "Language", icon: Languages, desc: "Confident conversation, pronunciation and everyday fluency." },
  { name: "Handwriting — Tamil", category: "Handwriting", icon: PenLine, desc: "Neat, legible Tamil script with proper letter formation." },
  { name: "Handwriting — English", category: "Handwriting", icon: PenLine, desc: "Print and cursive English handwriting practice." },
  { name: "Handwriting — Hindi", category: "Handwriting", icon: PenLine, desc: "Devanagari script with clean strokes and spacing." },
  { name: "Grammar — English", category: "Language", icon: BookOpen, desc: "Tenses, structure and writing skills, step by step." },
  { name: "Grammar — Tamil", category: "Language", icon: BookOpen, desc: "Strong Tamil grammar fundamentals for school and beyond." },
];

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Classes — Athira Academy" },
      { name: "description", content: "Dance, music, martial arts, yoga, art & craft, languages and abacus classes at Athira Academy, Nagercoil." },
      { property: "og:title", content: "Classes — Athira Academy" },
      { property: "og:description", content: "Explore all the creative and skill classes we offer." },
    ],
  }),
  component: ClassesPage,
});

function whatsappLink(className: string) {
  const text = encodeURIComponent(
    `Hi Athira Academy! I'd like to know more about the ${className} class.`,
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function ClassesPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <header className="relative overflow-hidden rounded-3xl mb-12 ring-1 ring-gold/30 shadow-lg">
        <img
          src={classesHero}
          alt="Children learning and exploring creativity at Athira Academy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{ backgroundImage: "var(--gradient-gold)" }}
        />
        <div className="relative max-w-2xl px-8 py-16 md:px-12 md:py-20">
          <p className="text-gold-deep text-sm font-medium tracking-wide uppercase mb-3">Our Classes</p>
          <h1 className="font-display text-4xl md:text-5xl text-foreground drop-shadow-sm">Many talents, one academy.</h1>
          <p className="mt-4 text-foreground/80 text-lg">
            Tap WhatsApp on any class to enquire about timings, fees and joining dates.
          </p>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {classes.map(({ name, category, desc, icon: Icon }, i) => (
          <article
            key={name}
            className="group flex flex-col p-6 rounded-2xl glass gradient-border hover:-translate-y-1 hover:shadow-elegant transition-all duration-500"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="w-11 h-11 rounded-xl bg-white/5 ring-1 ring-gold/20 text-gold grid place-items-center group-hover:bg-gold/15 transition">
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-gold-deep/80">
                {category}
              </span>
            </div>
            <h2 className="font-display text-xl mb-2 text-foreground">{name}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">{desc}</p>
            <a
              href={whatsappLink(name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-gold-foreground text-sm font-medium hover:-translate-y-0.5 transition-all shadow-[0_8px_24px_-10px_oklch(0.82_0.16_88/0.6)]"
              style={{ backgroundImage: "var(--gradient-gold)" }}
              aria-label={`Enquire about ${name} on WhatsApp`}
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
