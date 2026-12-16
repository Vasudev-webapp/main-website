import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import { getSiteImages } from "@/lib/siteImages";

export default async function HeroSection() {
  const siteImagesData = await getSiteImages();
  const backgroundVideoUrl = siteImagesData.homePage?.heroSection?.backgroundVideoUrl || "https://atjtpw4vvodv5rtp.public.blob.vercel-storage.com/Videos/herosection.mp4";

  return (
    <section className="home-hero relative isolate flex items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={backgroundVideoUrl} type="video/mp4" />
      </video>

      <div className="home-hero-content relative z-10 mx-auto w-full max-w-container px-6 lg:px-10">
        <SectionLabel className="home-hero-badge">ISO 9001:2015 Certified Manufacturer</SectionLabel>

        <h1 className="mt-6 max-w-[58rem] font-heading text-[clamp(2rem,4.6vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] sm:mt-8">
          India&apos;s{" "}
          <span className="home-hero-accent">
            Industrial, Specialty &amp; <br />Surfactant Chemicals
          </span>{" "}
          <span className="block max-sm:text-[0.875em]">manufacturer &amp; Exporter</span>
        </h1>

        <div className="mt-7 max-w-[38rem] sm:mt-9">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] sm:text-sm">
            5+ YEARS OF EXCELLENCE
          </p>
          <p className="mt-3 text-base leading-relaxed sm:text-lg sm:leading-relaxed">
            We make 15+ industrial chemicals in Gujarat, India. That includes{" "}
            <Link href="/supply/mea-triazine-78" className="home-hero-accent font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
              MEA Triazine 78% H2S scavenger
            </Link>. We supply customers directly in oil and gas, petrochemicals, and water treatment across{" "}
            <Link href="/supply/mea-triazine-78" className="home-hero-accent font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
              10+ countries
            </Link>.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5 text-sm font-medium sm:mt-7">
            <li className="home-hero-pill rounded-full px-3.5 py-2"><strong className="home-hero-accent font-semibold">15+</strong> Chemicals</li>
            <li className="home-hero-pill rounded-full px-3.5 py-2"><strong className="home-hero-accent font-semibold">10+</strong> Countries</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
