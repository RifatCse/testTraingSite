import Link from "next/link";
import CourseCard, { type Course } from "@/components/CourseCard";
import Stars from "@/components/Stars";

const courses: Course[] = [
  {
    title: "Executive AI Briefing",
    blurb:
      "60–90 minute strategic overview for leadership teams: where AI delivers ROI, and where it doesn't.",
    rating: 4.9,
    reviews: 312,
    learners: "1,200+",
    level: "Leadership",
    badge: "Most booked",
    gradient: "bg-gradient-to-br from-violet-700 via-purple-700 to-fuchsia-700",
  },
  {
    title: "Hands-on Workplace Workshop",
    blurb:
      "Half or full day. Your team uses AI tools on their own work and leaves with templates they'll actually use.",
    rating: 4.8,
    reviews: 1840,
    learners: "4,200+",
    level: "All levels",
    badge: "Bestseller",
    gradient: "bg-gradient-to-br from-indigo-700 via-blue-600 to-sky-500",
  },
  {
    title: "Government & Public Sector Program",
    blurb:
      "Multi-session program built around public-sector constraints — privacy, procurement, accessibility, and accountability.",
    rating: 4.9,
    reviews: 248,
    learners: "900+",
    level: "Intermediate",
    gradient: "bg-gradient-to-br from-emerald-700 via-teal-600 to-cyan-600",
  },
  {
    title: "Prompt Engineering Essentials",
    blurb:
      "Build a reusable prompt library and learn the patterns that get reliable, high-quality output.",
    rating: 4.8,
    reviews: 760,
    learners: "2,400+",
    level: "Beginner",
    gradient: "bg-gradient-to-br from-rose-600 via-pink-500 to-orange-500",
  },
  {
    title: "AI Risk, Privacy & Governance",
    blurb:
      "Understand hallucinations, data leakage, and responsible-AI guardrails for enterprise use.",
    rating: 4.7,
    reviews: 410,
    learners: "1,300+",
    level: "Intermediate",
    gradient: "bg-gradient-to-br from-amber-600 via-orange-600 to-red-600",
  },
  {
    title: "Custom Team Training",
    blurb:
      "A program scoped to your specific goals, tools, and roles — designed after a discovery call with your team.",
    rating: 5.0,
    reviews: 96,
    learners: "300+",
    level: "Custom",
    badge: "New",
    gradient: "bg-gradient-to-br from-slate-700 via-zinc-700 to-neutral-800",
  },
];

const filters = [
  "All",
  "Beginner",
  "Intermediate",
  "Leadership",
  "Public Sector",
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brand-ink text-white">
        <div className="container-x py-14 md:py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-brand">
            Training catalog
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            AI training, tailored to your team.
          </h1>
          <p className="mt-5 max-w-2xl text-white/70 md:text-lg">
            Every program below can be delivered on-site in Australia or fully
            remote. Each engagement starts with a free 30-minute scoping call.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <span className="text-3xl font-extrabold text-brand-star">4.8</span>
            <Stars rating={4.8} size="md" />
            <span className="text-sm text-white/70">
              from 4,000+ learner reviews
            </span>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x py-12">
          <div className="flex flex-wrap items-center gap-3">
            {filters.map((f, i) => (
              <button
                key={f}
                className={
                  i === 0
                    ? "border border-brand-ink bg-brand-ink px-4 py-2 text-sm font-bold text-white"
                    : "border border-brand-line bg-white px-4 py-2 text-sm font-bold text-brand-ink hover:border-brand-ink"
                }
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <CourseCard key={c.title} course={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-bg">
        <div className="container-x py-16">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink">
                Not sure which program fits?
              </h2>
              <p className="mt-3 text-brand-muted">
                Send a quick note about your team's role and goals — I'll
                respond with a tailored recommendation and pricing.
              </p>
              <Link href="/contact" className="btn-purple mt-6">
                Start the conversation
              </Link>
            </div>
            <ul className="space-y-3 bg-white p-8 shadow-card">
              {[
                "30-minute free scoping call",
                "Custom agenda based on your tools (Microsoft 365, Google, etc.)",
                "Optional follow-up coaching",
                "Materials your team keeps after the session",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-sm text-brand-ink"
                >
                  <span
                    aria-hidden
                    className="mt-1 inline-block h-2 w-2 flex-none bg-brand"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
