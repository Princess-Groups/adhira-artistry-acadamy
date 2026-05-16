import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import {
  Phone, MapPin, Instagram, ArrowRight, Sparkles, GraduationCap, Baby,
  Music2, Palette, Swords, Languages, Brain, Sun, Star, Quote,
  ChevronDown, Check,
} from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { INSTAGRAM_URL, PHONE, ADDRESS } from "@/components/SiteLayout";
import { FadeUp, Stagger, StaggerItem, MouseGlow, Parallax, motion } from "@/components/Motion";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <MouseGlow />

      {/* ============== HERO ============== */}
      <section className="relative overflow-hidden bg-hero">
        <div aria-hidden className="absolute inset-0 -z-10">
          <video
            src="/motion-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={heroImg}
            className="w-full h-full object-cover opacity-60"
          />
          <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/75 to-background" />
          <div className="absolute inset-0 bg-mesh opacity-30 mix-blend-soft-light" />
        </div>

        {/* Floating glow orbs */}
        <motion.div
          aria-hidden
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-[10%] w-32 h-32 rounded-full bg-gold/20 blur-2xl"
        />
        <motion.div
          aria-hidden
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-[12%] w-40 h-40 rounded-full bg-olive/25 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-32 md:pt-28 md:pb-44 min-h-[88vh] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-gold mb-7 ring-1 ring-gold/30">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Nagercoil's home for arts & learning
            </span>

            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tight">
              Where every child
              <br />
              <span className="text-gradient-gold italic">discovers</span> their art.
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-7 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
            >
              From classical veena to karate, from pre-KG storytelling to IGCSE tuition —
              one warm, luminous space for many talents.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-3 justify-center"
            >
              <Link
                to="/classes"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full text-gold-foreground font-medium shadow-[0_10px_40px_-10px_oklch(0.82_0.16_88/0.6)] hover:shadow-[0_20px_60px_-10px_oklch(0.82_0.16_88/0.8)] hover:-translate-y-0.5 transition-all"
                style={{ backgroundImage: "var(--gradient-gold)" }}
              >
                Explore Classes
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass hover:bg-white/10 transition"
              >
                Book a visit
              </Link>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-16 text-muted-foreground/60 flex justify-center"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============== STATS ============== */}
      <section className="relative max-w-6xl mx-auto px-6 -mt-16 mb-20">
        <FadeUp>
          <div className="glass rounded-3xl p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 shadow-elegant">
            {[
              { n: "20+", l: "Art & skill classes" },
              { n: "K–12", l: "Tuition coverage" },
              { n: "Pre-KG", l: "to UKG + daycare" },
              { n: "1", l: "Roof, many talents" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl text-gradient-gold">{s.n}</div>
                <div className="mt-1 text-xs md:text-sm text-muted-foreground uppercase tracking-wider">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ============== BENTO FEATURES ============== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeUp className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">What we offer</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4">
            Everything your child needs to <span className="text-gradient-gold">flourish</span>.
          </h2>
        </FadeUp>

        <Stagger className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5 auto-rows-[180px]">
          {/* Big card */}
          <StaggerItem className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-3xl gradient-border p-8 hover:-translate-y-1 transition-transform">
            <div className="absolute inset-0 -z-10 opacity-50 bg-mesh" />
            <div className="absolute top-6 right-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl group-hover:bg-gold/30 transition" />
            <Sparkles className="w-10 h-10 text-gold mb-4" />
            <h3 className="font-display text-3xl md:text-4xl mb-2">Arts & Skills</h3>
            <p className="text-muted-foreground max-w-md mb-6">
              Dance, music, martial arts, drawing, languages, crochet, fashion design and more — 20+ disciplines under one roof.
            </p>
            <Link to="/classes" className="inline-flex items-center gap-1.5 text-sm text-gold hover:gap-3 transition-all">
              Browse all classes <ArrowRight className="w-4 h-4" />
            </Link>
          </StaggerItem>

          <StaggerItem className="md:col-span-2 group relative overflow-hidden rounded-3xl gradient-border p-6 hover:-translate-y-1 transition-transform">
            <GraduationCap className="w-7 h-7 text-gold mb-3" />
            <h3 className="font-display text-xl mb-1">Tuition</h3>
            <p className="text-xs text-muted-foreground">Matric · CBSE · IGCSE · Pre-KG to 12th.</p>
            <Link to="/tuition" className="absolute bottom-5 left-6 text-xs text-gold-deep hover:text-gold">Learn more →</Link>
          </StaggerItem>

          <StaggerItem className="md:col-span-2 group relative overflow-hidden rounded-3xl gradient-border p-6 hover:-translate-y-1 transition-transform">
            <Baby className="w-7 h-7 text-gold mb-3" />
            <h3 className="font-display text-xl mb-1">Nursery & Daycare</h3>
            <p className="text-xs text-muted-foreground">Pre-KG, LKG, UKG + full daycare.</p>
            <Link to="/nursery" className="absolute bottom-5 left-6 text-xs text-gold-deep hover:text-gold">Learn more →</Link>
          </StaggerItem>

          {[
            { icon: Music2, t: "Music & Dance" },
            { icon: Swords, t: "Martial Arts" },
            { icon: Palette, t: "Art & Craft" },
            { icon: Languages, t: "Languages" },
            { icon: Brain, t: "Abacus & Focus" },
            { icon: Sun, t: "Yoga & Movement" },
          ].map(({ icon: Icon, t }) => (
            <StaggerItem
              key={t}
              className="md:col-span-1 group rounded-2xl glass p-5 flex flex-col justify-between hover:-translate-y-1 hover:bg-white/[0.08] transition-all"
            >
              <Icon className="w-5 h-5 text-gold-deep group-hover:text-gold transition" />
              <span className="text-sm font-medium">{t}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ============== TESTIMONIALS ============== */}
      <Testimonials />

      {/* ============== PRICING / PROGRAMS ============== */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <FadeUp className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">Our programs</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4">
            Choose the <span className="text-gradient-gold">journey</span>.
          </h2>
        </FadeUp>

        <Stagger className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: Sparkles, title: "Arts & Skills", to: "/classes",
              points: ["20+ classes from dance to drawing", "Classical & contemporary", "All ages welcome"],
              featured: false,
            },
            {
              icon: GraduationCap, title: "Tuition", to: "/tuition",
              points: ["Matric, CBSE, IGCSE", "Pre-KG through 12th", "Small focused batches"],
              featured: true,
            },
            {
              icon: Baby, title: "Nursery & Daycare", to: "/nursery",
              points: ["Pre-KG, LKG, UKG", "Full-day daycare", "Loving, playful setting"],
              featured: false,
            },
          ].map(({ icon: Icon, title, to, points, featured }) => (
            <StaggerItem
              key={title}
              className={`relative rounded-3xl p-8 transition-all hover:-translate-y-1 ${
                featured
                  ? "gradient-border glow-gold"
                  : "glass hover:bg-white/[0.08]"
              }`}
            >
              {featured && (
                <span className="absolute -top-3 left-8 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-gold-foreground font-semibold" style={{ backgroundImage: "var(--gradient-gold)" }}>
                  Most popular
                </span>
              )}
              <Icon className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-2xl mb-4">{title}</h3>
              <ul className="space-y-3 mb-7 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex gap-2 text-muted-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-gold shrink-0" /> {p}
                  </li>
                ))}
              </ul>
              <Link
                to={to}
                className={`inline-flex items-center justify-center w-full px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                  featured
                    ? "text-gold-foreground shadow-[0_10px_30px_-10px_oklch(0.82_0.16_88/0.6)] hover:-translate-y-0.5"
                    : "bg-white/5 hover:bg-white/10 text-foreground"
                }`}
                style={featured ? { backgroundImage: "var(--gradient-gold)" } : undefined}
              >
                Explore <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ============== FAQ ============== */}
      <FAQ />

      {/* ============== CONTACT STRIP ============== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl gradient-border p-10 md:p-14">
            <div aria-hidden className="absolute inset-0 -z-10 bg-mesh opacity-50" />
            <div aria-hidden className="absolute -top-20 -right-20 w-72 h-72 bg-gold/20 blur-3xl rounded-full" />
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-4xl mb-3">Visit our studio</h2>
                <p className="text-muted-foreground mb-6 max-w-md">
                  Walk in, meet the teachers, see a class in action. We'd love to show you around.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-gold-foreground font-medium"
                  style={{ backgroundImage: "var(--gradient-gold)" }}
                >
                  Get directions <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4 text-sm">
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-start gap-3 group">
                  <Phone className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <div className="font-medium text-foreground">Call us</div>
                    <div className="text-muted-foreground group-hover:text-gold transition">{PHONE}</div>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <div className="font-medium text-foreground">Visit</div>
                    <div className="text-muted-foreground">{ADDRESS}</div>
                  </div>
                </div>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <Instagram className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <div className="font-medium text-foreground">Follow</div>
                    <div className="text-muted-foreground group-hover:text-gold transition">@athiraacademy</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>
    </>
  );
}

/* -------------------- Testimonials -------------------- */
const testimonials = [
  { name: "Lakshmi R.", role: "Parent · LKG", quote: "My daughter walks in beaming every morning. The teachers treat each child like family." },
  { name: "Arun M.", role: "Parent · Karate", quote: "Within six months, my son's discipline and posture transformed. Worth every rupee." },
  { name: "Priya V.", role: "Student · Veena", quote: "I never thought I'd play the veena. Patient guidance, beautiful results." },
  { name: "Suresh K.", role: "Parent · CBSE Tuition", quote: "Small batches, real attention. My daughter's grades jumped a full grade." },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <section className="relative bg-secondary/30 border-y border-border/60 py-24">
      <div className="absolute inset-0 -z-10 bg-mesh opacity-20" />
      <div className="max-w-4xl mx-auto px-6 text-center">
        <FadeUp>
          <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">Loved by families</span>
          <h2 className="font-display text-4xl md:text-5xl mt-4 mb-12">
            Stories from our <span className="text-gradient-gold">community</span>.
          </h2>
        </FadeUp>

        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-8 md:p-12"
            >
              <Quote className="w-8 h-8 text-gold/60 mx-auto mb-5" />
              <p className="font-display text-xl md:text-2xl leading-relaxed text-foreground/90">
                "{t.quote}"
              </p>
              <div className="mt-7 flex items-center justify-center gap-2 text-sm">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
              </div>
              <div className="mt-2 text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="text-muted-foreground"> · {t.role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Testimonial ${k + 1}`}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- FAQ -------------------- */
const faqs = [
  { q: "What age groups do you accept?", a: "From Pre-KG (2.5 years) right through to 12th grade — and adults are welcome for many of our arts classes too." },
  { q: "Do you follow a particular school board?", a: "Our tuition supports Matriculation (Tamil Nadu State Board), CBSE and IGCSE syllabi, Pre-KG to Class 12." },
  { q: "Can I try a class before enrolling?", a: "Yes. Walk in, meet the teacher, and watch a session. Just call us to arrange a convenient time." },
  { q: "Are batches small enough for individual attention?", a: "Absolutely. We deliberately keep batch sizes small so every child gets focused, personal guidance." },
  { q: "Do you offer full-day daycare?", a: "Yes — our nursery wing offers safe, loving full-day care alongside Pre-KG, LKG and UKG programs." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="max-w-3xl mx-auto px-6 py-24">
      <FadeUp className="text-center mb-12">
        <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">Questions</span>
        <h2 className="font-display text-4xl md:text-5xl mt-4">
          Answers, briefly.
        </h2>
      </FadeUp>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <FadeUp key={f.q} delay={i * 0.05}>
              <div className={`rounded-2xl glass overflow-hidden transition-all ${isOpen ? "ring-1 ring-gold/30" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left p-5 hover:bg-white/[0.04] transition"
                >
                  <span className="font-medium">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-4 h-4 text-gold-deep" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}

// keep imports used
void Parallax;
