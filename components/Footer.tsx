import Link from "next/link";

const cols = [
  {
    title: "Training",
    links: [
      { href: "/services", label: "Executive Briefing" },
      { href: "/services", label: "Workplace Workshop" },
      { href: "/services", label: "Public Sector Program" },
      { href: "/services", label: "Custom Training" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Instructor" },
      { href: "/about", label: "Certifications" },
      { href: "/about", label: "Testimonials" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/contact", label: "Hire me" },
      { href: "mailto:contact@example.com", label: "contact@example.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-tight">
            [Your Name]<span className="text-brand">.ai</span>
          </p>
          <p className="mt-3 text-sm text-white/70">
            Practical AI training for corporate teams &amp; government agencies
            across Australia.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-bold uppercase tracking-widest text-white">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} [Your Name]. All rights reserved.
          </p>
          <p>Based in Australia 🇦🇺</p>
        </div>
      </div>
    </footer>
  );
}
