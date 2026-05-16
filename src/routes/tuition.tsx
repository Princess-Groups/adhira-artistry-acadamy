import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, GraduationCap, School } from "lucide-react";

export const Route = createFileRoute("/tuition")({
  head: () => ({
    meta: [
      { title: "Tuition Classes — Athira Academy" },
      { name: "description", content: "Tuition for Matric, CBSE and IGCSE syllabi from Pre-KG to 12th grade at Athira Academy, Nagercoil." },
      { property: "og:title", content: "Tuition — Athira Academy" },
      { property: "og:description", content: "Matric, CBSE, IGCSE tuition — Pre-KG to 12th." },
    ],
  }),
  component: TuitionPage,
});

const boards = [
  { icon: BookOpen, name: "Matric", desc: "Tamil Nadu State Board syllabus, full subject coverage." },
  { icon: School, name: "CBSE", desc: "Central Board of Secondary Education — concept-first teaching." },
  { icon: GraduationCap, name: "IGCSE", desc: "Cambridge IGCSE — exam technique and depth." },
];

export default function TuitionPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <header className="max-w-2xl mb-12">
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">Tuition</p>
        <h1 className="font-display text-5xl text-foreground">Academics, made clear.</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          From the very first letters to board exams — tuition for every grade, across every major syllabus.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {boards.map(({ icon: Icon, name, desc }) => (
          <div key={name} className="p-8 rounded-2xl bg-card border border-border">
            <Icon className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-display text-2xl mb-2">{name}</h3>
            <p className="text-muted-foreground text-sm">{desc}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-primary text-primary-foreground">
        <h2 className="font-display text-3xl mb-3">Grades we tutor</h2>
        <p className="text-primary-foreground/80 mb-6">
          A continuous learning journey — Pre-KG all the way through Grade 12.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2">
          {["Pre-KG", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((g) => (
            <div key={g} className="text-center px-3 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-sm font-medium">
              {g}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
