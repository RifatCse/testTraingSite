import Link from "next/link";
import CourseCard, { type Course } from "@/components/CourseCard";
import Stars from "@/components/Stars";

const featured: Course[] = [
  {
    title: "AI for the Modern Workplace",
    blurb:
      "A practical introduction to using ChatGPT, Copilot, and Gemini in daily work.",
    rating: 4.7,
    reviews: 1284,
    learners: "3,400+",
    level: "Beginner",
    badge: "Bestseller",
    gradient: "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-purple-700",
  },
  {
    title: "Prompt Engineering Essentials",
    blurb: "Write prompts that get reliable, high-quality results — every time.",
    rating: 4.8,
    reviews: 942,
    learners: "2,100+",
    level: "All levels",
    badge: "Highest Rated",
    gradient: "bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600",
  },
  {
    title: "AI Risk, Privacy & Responsible Use",
    blurb:
      "Spot hallucinations, protect data, and stay compliant when using AI at work.",
    rating: 4.9,
    reviews: 612,
    learners: "1,800+",
    level: "Intermediate",
    gradient: "bg-gradient-to-br from-rose-600 via-orange-500 to-amber-500",
  },
  {
    title: "AI for Government & Public Sector",
    blurb:
      "Tailored training aligned with Australian public-sector AI guidance.",
    rating: 4.8,
    reviews: 421,
    learners: "950+",
    level: "Intermediate",
    badge: "New",
    gradient: "bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600",
  },
];

const categories = [
  "Generative AI",
  "Prompt Engineering",
  "AI for Leaders",
  "Microsoft Copilot",
  "ChatGPT at Work",
  "Data & Privacy",
  "Public Sector AI",
  "AI Strategy",
];

const trustLogos = [
  "Dept. of Health",
  "NSW Government",
  "Victoria Health",
  "City Council",
  "Federal Agency",
  "Healthcare Group",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-bg">
        <div className="container-x grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-ink md:text-5xl">
              Practical AI training for the modern workplace.
            </h1>
            <p className="mt-5 max-w-xl text-base text-brand-muted md:text-lg">
              Hands-on sessions for corporate teams, government agencies, and
              public-sector organisations — led by a working systems analyst
              and certified AI practitioner based in Australia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-purple">
                Book a session
              </Link>
              <Link href="/services" className="btn-outline">
                Browse training
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <span className="text-2xl font-bold text-brand-star">4.8</span>
              <Stars rating={4.8} size="md" />
              <span className="text-sm text-brand-muted">
                Rated by 8,000+ learners
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[5/4] w-full bg-gradient-to-br from-brand via-fuchsia-600 to-indigo-700 shadow-card">
              <div className="flex h-full items-center justify-center p-10 text-center">
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white/80">
                    Live & On-site
                  </p>
                  <p className="mt-3 text-3xl font-extrabold leading-tight text-white md:text-4xl">
                    AI skills your team can use on Monday morning.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden bg-white p-4 shadow-card md:block">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                Active learners
              </p>
              <p className="text-2xl font-extrabold text-brand-ink">8,200+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-brand-line bg-white">
        <div className="container-x py-10">
          <p className="text-center text-sm font-medium text-brand-muted">
            Trusted by teams at leading organisations
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustLogos.map((logo) => (
              <span
                key={logo}
                className="text-base font-bold tracking-tight text-brand-muted/80 grayscale"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured training */}
      <section className="bg-white">
        <div className="container-x py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink">
                Featured training programs
              </h2>
              <p className="mt-2 text-brand-muted">
                Our most-requested sessions for corporate and public-sector
                teams.
              </p>
            </div>
            <Link
              href="/services"
              className="hidden text-sm font-bold text-brand hover:text-brand-dark md:block"
            >
              See all →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((c) => (
              <CourseCard key={c.title} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-brand-bg">
        <div className="container-x py-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink">
            Top topics
          </h2>
          <p className="mt-2 text-brand-muted">
            Explore the AI skills most in demand across Australian workplaces.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href="/services"
                className="border border-brand-line bg-white px-4 py-2 text-sm font-bold text-brand-ink hover:border-brand-ink hover:bg-brand-bg"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-ink">
        <div className="container-x grid gap-10 py-16 text-white md:grid-cols-4">
          {[
            { n: "8,200+", l: "Learners trained" },
            { n: "120+", l: "Workshops delivered" },
            { n: "4.8/5", l: "Average rating" },
            { n: "30+", l: "Organisations served" },
          ].map((s) => (
            <div key={s.l}>
              <p className="text-4xl font-extrabold text-brand">{s.n}</p>
              <p className="mt-2 text-sm text-white/70">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Become a learner CTA */}
      <section className="bg-white">
        <div className="container-x py-16">
          <div className="grid items-center gap-10 bg-brand-bg p-10 md:grid-cols-2 md:p-14">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink">
                Become an AI-ready team.
              </h2>
              <p className="mt-3 text-brand-muted">
                From a one-hour exec briefing to a multi-week program — pick
                the format that fits, and I'll tailor the content to your
                team's actual work.
              </p>
              <Link href="/contact" className="btn-primary mt-6">
                Plan your training
              </Link>
            </div>
            <ul className="space-y-4 text-sm text-brand-ink">
              {[
                "Sessions designed around your team's real workflows",
                "Lifetime access to handouts and prompt libraries",
                "Available on-site across Australia or fully remote",
                "Tailored modules for compliance & public-sector teams",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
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
