import Link from "next/link";
import Stars from "@/components/Stars";

const certifications = [
  "Microsoft Certified: Azure AI Fundamentals (AI-900)",
  "AWS Certified AI Practitioner",
  "Google Cloud — Generative AI Leader",
  "IBM AI Engineering Professional Certificate",
];

const stats = [
  { n: "8,200+", l: "Learners" },
  { n: "120+", l: "Workshops" },
  { n: "4.8", l: "Avg. rating" },
  { n: "30+", l: "Organisations" },
];

const testimonials = [
  {
    quote:
      "Easily the most practical AI session our leadership team has done. We left with a real plan, not a slide deck full of buzzwords.",
    author: "Director, Government Health Agency",
  },
  {
    quote:
      "The hands-on workshop changed how my team works. Three weeks later they're still using the prompt library every day.",
    author: "Operations Manager, Corporate Services",
  },
  {
    quote:
      "Pitch-perfect for public-sector context — privacy, accessibility, and procurement were all addressed without us having to ask.",
    author: "CIO, State Department",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Instructor hero — Udemy instructor profile style */}
      <section className="bg-brand-ink text-white">
        <div className="container-x grid items-center gap-10 py-16 md:grid-cols-[1fr_2fr] md:py-20">
          <div className="flex justify-center">
            <div className="grid h-48 w-48 place-items-center bg-gradient-to-br from-brand to-fuchsia-600 text-6xl font-extrabold shadow-card md:h-64 md:w-64">
              YN
            </div>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-brand">
              Instructor
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              [Your Name]
            </h1>
            <p className="mt-2 text-lg text-white/80">
              Systems Analyst · Certified AI Practitioner · Australia
            </p>

            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-extrabold text-brand">{s.n}</p>
                  <p className="mt-1 text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Stars rating={4.8} size="md" />
              <span className="text-sm text-white/70">
                4.8 instructor rating
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About me */}
      <section className="bg-white">
        <div className="container-x grid gap-12 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-ink md:text-3xl">
            About me
          </h2>
          <div className="space-y-4 text-brand-muted">
            <p>
              I'm a Systems Analyst with the Department of Health in Australia,
              and a certified AI practitioner. Day to day, I see how AI tools
              actually land inside large organisations — what works, what's
              hype, and what creates real risk.
            </p>
            <p>
              I started running training sessions because most teams don't
              need another tool — they need clarity, confidence, and a few
              good habits. My sessions are practical and grounded: we start
              from the work your team already does, identify where AI
              genuinely helps, and build the skills to use it responsibly.
            </p>
            <p>
              Every engagement is tailored. A one-hour executive briefing
              looks very different from a hands-on workshop for an operations
              team — and a public-sector audience has compliance considerations
              a startup doesn't.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-brand-bg">
        <div className="container-x py-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-ink md:text-3xl">
            Certifications
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-start gap-3 bg-white p-5 shadow-card"
              >
                <span
                  aria-hidden
                  className="mt-1 grid h-6 w-6 flex-none place-items-center bg-brand text-xs font-bold text-white"
                >
                  ✓
                </span>
                <p className="text-sm font-bold text-brand-ink">{cert}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-brand-muted">
            Placeholder list — replace with your actual credentials.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="container-x py-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-ink md:text-3xl">
            What learners say
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.author}
                className="flex flex-col bg-brand-bg p-6"
              >
                <Stars rating={5} />
                <blockquote className="mt-3 text-sm text-brand-ink">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-4 text-xs font-bold text-brand-muted">
                  — {t.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-ink">
        <div className="container-x py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold tracking-tight">
            Ready to bring AI training to your team?
          </h2>
          <Link href="/contact" className="btn-purple mt-8">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
