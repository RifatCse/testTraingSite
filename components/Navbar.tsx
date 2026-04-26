"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/services", label: "Training" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-line bg-white">
      <div className="container-x flex h-16 items-center gap-4">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-brand-ink"
        >
          [Your Name]<span className="text-brand">.ai</span>
        </Link>

        <Link
          href="/services"
          className="hidden text-sm font-medium text-brand-ink hover:text-brand md:inline-block"
        >
          Training Catalog
        </Link>

        {/* Search bar */}
        <div className="hidden flex-1 lg:block">
          <div className="flex h-12 items-center gap-3 rounded-full border border-brand-ink bg-brand-bg px-5">
            <svg
              className="h-5 w-5 text-brand-ink"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search for AI training topics"
              className="w-full bg-transparent text-sm text-brand-ink outline-none placeholder:text-brand-muted"
            />
          </div>
        </div>

        <nav className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-ink hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary !py-2 !text-xs">
            Hire me
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className="ml-auto md:hidden"
          onClick={() => setOpen(!open)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={open ? "M6 18 18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-line bg-white md:hidden">
          <div className="container-x flex flex-col gap-4 py-4">
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="text-sm font-medium"
            >
              Training Catalog
            </Link>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary"
            >
              Hire me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
