"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import GoogleTranslate from "./GoogleTranslate";

/* ── Static nav links (no dropdown) ──────────────────────────────────── */

/* ── Dropdown: Products ──────────────────────────────────────────────── */
type DropdownData = {
  label: string;
  sections: {
    heading: string;
    links: { label: string; href: string; accent?: boolean }[];
  }[];
};

/* ── Dropdown: Industries ────────────────────────────────────────────── */
const industriesDropdown = {
  label: "Industries",
  sections: [
    {
      heading: "Industries We Serve",
      links: [
        { label: "H2S Scavenger Oil & Gas", href: "/h2s-scavenger-oil-gas", accent: true },
        { label: "Oil & Gas", href: "/industries/oil-gas-h2s-scavenger" },
        { label: "Water Treatment", href: "/industries/water-treatment" },
        { label: "Metal Working Fluids", href: "/industries/metal-working-fluids" },
        { label: "Paper Mill", href: "/industries/paper-mill" },
      ],
    },
    {
      heading: "Applications",
      links: [
        { label: "Gas Sweetening", href: "/applications/gas-sweetening" },
        { label: "Pipeline H2S Treatment", href: "/applications/pipeline-h2s-treatment" },
        { label: "Biogas H2S Removal", href: "/applications/biogas-h2s-removal" },
        { label: "Case Studies", href: "/case-study" },
      ],
    },
  ],
};

/* ── Dropdown: Supply Regions ────────────────────────────────────────── */
const supplyDropdown = {
  label: "Supply Regions",
  sections: [
    {
      heading: "Middle East & GCC",
      links: [
        { label: "UAE", href: "/supply/mea-triazine-78/uae" },
        { label: "Saudi Arabia", href: "/supply/mea-triazine-78/saudi-arabia" },
        { label: "Qatar", href: "/supply/mea-triazine-78/qatar" },
        { label: "Kuwait", href: "/supply/mea-triazine-78/kuwait" },
        { label: "Oman", href: "/supply/mea-triazine-78/oman" },
        { label: "Iraq", href: "/supply/mea-triazine-78/iraq" },
      ],
    },
    {
      heading: "Asia & Americas",
      links: [
        { label: "United States", href: "/supply/mea-triazine-78/united-states" },
        { label: "Vietnam", href: "/supply/mea-triazine-78/vietnam" },
        { label: "Thailand", href: "/supply/mea-triazine-78/thailand" },
        { label: "Brazil", href: "/supply/mea-triazine-78/brazil" },
        { label: "View All Countries", href: "/supply/mea-triazine-78", accent: true },
      ],
    },
    {
      heading: "Specialty Export",
      links: [
        { label: "Global Hydrotropes Export", href: "/hydrotropes-global-export", accent: true },
      ],
    },
  ],
};

/* ── Chevron icon ────────────────────────────────────────────────────── */
function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ThemeToggle({ isDark, onToggle, showLabel = false }: {
  isDark: boolean;
  onToggle: () => void;
  showLabel?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={onToggle}
      className={`inline-flex items-center gap-2 rounded-full text-sm font-medium text-primary transition-colors hover:bg-light hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${showLabel ? "px-3 py-2" : "p-2"}`}
    >
      <svg className="theme-moon h-5 w-5" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
      </svg>
      <svg className="theme-sun hidden h-5 w-5" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </svg>
      {showLabel && <span>Dark mode</span>}
    </button>
  );
}

/* ── Desktop dropdown panel ──────────────────────────────────────────── */
function DesktopDropdown({ data, open }: { data: DropdownData; open: boolean }) {
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-150 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-6 py-6 min-w-[440px] max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain">
        <div className="grid grid-cols-2 gap-8">
          {data.sections.map((section) => (
            <div key={section.heading}>
              <p className="muted-in-dark text-[11px] font-semibold uppercase tracking-widest text-secondary/60 mb-3">
                {section.heading}
              </p>
              <div className="flex flex-col gap-1">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium rounded-lg px-3 py-2 transition-colors ${
                      "accent" in link && link.accent
                        ? "text-accent hover:bg-accent/5"
                        : "text-primary hover:bg-light hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Mobile accordion section ────────────────────────────────────────── */
function MobileAccordion({
  data,
  open,
  onToggle,
  onNavigate,
}: {
  data: DropdownData;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-3 text-sm font-medium text-primary hover:text-accent transition-colors"
      >
        <span>{data.label}</span>
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pl-4 pb-2">
          {data.sections.map((section) => (
            <div key={section.heading} className="mb-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-1">
                {section.heading}
              </p>
              {section.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block py-1.5 text-sm ${
                    "accent" in link && link.accent ? "text-accent font-medium" : "text-secondary hover:text-accent"
                  }`}
                  onClick={onNavigate}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Main Navbar ─────────────────────────────────────────────────────── */
export default function Navbar({
  productSections = [],
}: {
  productSections?: DropdownData["sections"];
}) {
  const productsDropdown: DropdownData = {
    label: "Products",
    sections: productSections,
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const lastScrollY = useRef(0);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 80) {
        setHidden(true);
        setMobileOpen(false);
        setActiveDropdown(null);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (hoverTimeout.current) {
        clearTimeout(hoverTimeout.current);
        hoverTimeout.current = null;
      }
    };
  }, []);

  const dropdowns: { key: string; data: DropdownData }[] = [
    { key: "products", data: productsDropdown },
    { key: "industries", data: industriesDropdown },
    { key: "supply", data: supplyDropdown },
  ];

  function handleDropdownEnter(key: string) {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setActiveDropdown(key);
  }

  function handleDropdownLeave() {
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
  }

  function closeDropdown() {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setActiveDropdown(null);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    setIsDark(theme === "dark");

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The theme still applies for the current visit.
    }
  }

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileAccordion(null);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="max-w-container mx-auto flex items-center justify-between gap-2 px-6 py-4 xl:px-10 relative">
        {/* Logo */}
        <Link href="/" className="brand-logo flex min-w-0 shrink-0 items-center gap-2 max-sm:shrink">
          <Image
            src="https://atjtpw4vvodv5rtp.public.blob.vercel-storage.com/Vasudev/Vasudev_Chemo_Pharma_LOGO.png"
            alt=""
            width={50}
            height={50}
            unoptimized
            className="h-11 w-auto min-w-0 object-contain"
          />
          <Image
            src="https://atjtpw4vvodv5rtp.public.blob.vercel-storage.com/Vasudev/Vasudev_Chemo_Pharma_Name.png"
            alt="Vasudev Chemo Pharma"
            width={220}
            height={50}
            unoptimized
            className="brand-wordmark h-10 w-auto min-w-0 object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-6 absolute left-1/2 -translate-x-1/2">
          {/* Home */}
          <Link
            href="/"
            className="text-sm font-medium text-primary hover:text-accent transition-colors"
            onMouseEnter={closeDropdown}
          >
            Home
          </Link>

          {/* About */}
          <Link
            href="/about"
            className="text-sm font-medium text-primary hover:text-accent transition-colors"
            onMouseEnter={closeDropdown}
          >
            About
          </Link>

          {/* Dropdown triggers */}
          {dropdowns.map(({ key, data }) => (
            <div
              key={key}
              className="relative"
              onMouseEnter={() => handleDropdownEnter(key)}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-colors py-2">
                <span>{data.label}</span>
                <ChevronDown
                  className={`transition-transform duration-200 ${activeDropdown === key ? "rotate-180" : ""}`}
                />
              </button>
              <DesktopDropdown data={data} open={activeDropdown === key} />
            </div>
          ))}

          {/* Blog */}
          <Link
            href="/blog"
            className="text-sm font-medium text-primary hover:text-accent transition-colors"
            onMouseEnter={closeDropdown}
          >
            Blog
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className="text-sm font-medium text-primary hover:text-accent transition-colors"
            onMouseEnter={closeDropdown}
          >
            Contact
          </Link>
        </div>

        {/* Header actions */}
        <div className="hidden lg:flex items-center xl:gap-4 absolute right-6 xl:right-10">
          <GoogleTranslate />
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          <Link
            href="/contact"
            className="flex items-center gap-2 bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-3 xl:px-6 py-3 rounded-full"
            onMouseEnter={closeDropdown}
          >
            <span>Get a quote</span>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex shrink-0 items-center gap-1">
          <GoogleTranslate />
          <button
            className="flex flex-col gap-1.5 p-2 text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className={`w-6 h-0.5 bg-current transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-6 h-0.5 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-0.5 bg-current transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 max-h-[calc(100dvh-172px)] overflow-y-auto overscroll-contain">
          <Link href="/" className="block py-3 text-sm font-medium text-primary hover:text-accent" onClick={closeMobile}>
            Home
          </Link>
          <Link href="/about" className="block py-3 text-sm font-medium text-primary hover:text-accent" onClick={closeMobile}>
            About
          </Link>

          {/* Mobile dropdown accordions */}
          {dropdowns.map(({ key, data }) => (
            <MobileAccordion
              key={key}
              data={data}
              open={mobileAccordion === key}
              onToggle={() => setMobileAccordion(mobileAccordion === key ? null : key)}
              onNavigate={closeMobile}
            />
          ))}

          <Link href="/blog" className="block py-3 text-sm font-medium text-primary hover:text-accent" onClick={closeMobile}>
            Blog
          </Link>
          <Link href="/contact" className="block py-3 text-sm font-medium text-primary hover:text-accent" onClick={closeMobile}>
            Contact
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-6 py-3 rounded-full"
              onClick={closeMobile}
            >
              <span>Get a quote</span>
            </Link>
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} showLabel />
          </div>
        </div>
      )}
    </nav>
  );
}
