import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import { getSiteImages } from "@/lib/siteImages";

export default async function HeroSection() {
  const siteImagesData = await getSiteImages();
  const backgroundVideoUrl = siteImagesData.homePage?.heroSection?.backgroundVideoUrl || "/videos/herosection.mp4";

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-28">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="hero-video absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-75"
      >
        <source src={backgroundVideoUrl} type="video/mp4" />
      </video>

      <div className="w-full max-w-container mx-auto px-6 lg:px-10 relative z-10">
        {/* Top content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 lg:items-end">
          {/* Left - Heading */}
          <div>
            <SectionLabel>ISO 9001:2015 Certified Manufacturer</SectionLabel>
            <h1 className="font-heading text-[clamp(40px,5.5vw,72px)] leading-[1] font-semibold mt-8">
              India&apos;s {" "}
              <span className="text-accent">Industrial, Specialty & Surfactant Chemicals</span>{" "}
              manufacturer & Exporter
            </h1>
          </div>

          {/* Right - Description */}
          <div>
            <p className="text-sm font-medium text-black tracking-widest uppercase mb-4">
              {"// 5+ YEARS OF EXCELLENCE //"}
            </p>
            <p className="text-black text-base leading-relaxed">
              We make 15+ industrial chemicals in Gujarat, India. That includes{" "}
              <Link href="/supply/mea-triazine-78" className="text-accent font-semibold hover:underline">
                MEA Triazine 78% H2S scavenger
              </Link>. We supply customers directly in oil and gas, petrochemicals, and water treatment across{" "}
              <Link href="/supply/mea-triazine-78" className="text-accent font-semibold hover:underline">
                10+ countries
              </Link>.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium text-primary">
              <li className="rounded-full border border-gray-200 bg-light px-3 py-1.5">15+ Chemicals</li>
              <li className="rounded-full border border-gray-200 bg-light px-3 py-1.5">10+ Countries</li>
              <li className="rounded-full border border-gray-200 bg-light px-3 py-1.5">ISO 9001:2015 Certified</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
