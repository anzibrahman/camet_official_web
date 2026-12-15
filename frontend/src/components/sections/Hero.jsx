/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { RiFlowChart } from "react-icons/ri";
import { MdOutlineSupportAgent } from "react-icons/md";
import { getHeroBannerApi } from "../../services/heroApi";
import heroImage from "../../assets/hero/heroImage.webp";
import LogoStrip from "./LogoStrip";

const headingFont = { fontFamily: "var(--font-heading)" };
const stripFont = {
  fontFamily: '"Montserrat", "Montserrat Fallback", system-ui, sans-serif',
};

const trustPoints = [
  {
    icon: HiOutlineBadgeCheck,
    label: "Trusted Tally & ERP workflows",
  },
  {
    icon: RiFlowChart,
    label: "Custom business automation",
  },
  {
    icon: MdOutlineSupportAgent,
    label: "Fast local support",
  },
];

function Hero() {
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroBanner = async () => {
      try {
        const { data } = await getHeroBannerApi();
        setHeroData(data.hero);
      } catch (error) {
        console.error("Failed to fetch hero banner:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroBanner();
  }, []);

  if (loading) {
    return (
      <section className="flex min-h-svh items-center justify-center bg-slate-950 text-white">
        Loading...
      </section>
    );
  }

  const companyName = "CAMET IT SOLUTIONS LLP";
  const titleLine1 = heroData?.titleLine1 || "Software that makes";
  const titleLine2 = heroData?.titleLine2 || "business feel";
  const titleHighlight = heroData?.titleHighlight || "elegantly efficient.";
  const subtitle =
    heroData?.subtitle ||
    "TallyPrime, ERP, add-ons, and custom software solutions designed to simplify operations and accelerate your business.";
  const primaryCtaText = heroData?.primaryCtaText || "Schedule a Call";
  const primaryCtaLink = /schedule\s+a\s+call/i.test(primaryCtaText)
    ? "/contact"
    : heroData?.primaryCtaLink || "/contact";
  const secondaryCtaText = heroData?.secondaryCtaText || "Chat on WhatsApp";
  const secondaryCtaLink =
    heroData?.secondaryCtaLink ||
    "https://wa.me/919072632603?text=Hello%20CAMET%20IT%20Solutions%2C%20I%20want%20to%20know%20more%20about%20your%20services.";
  const bannerImageUrl = heroData?.bannerImageUrl || heroImage;

  return (
    <>
      <section
        style={{
          backgroundImage: `url(${bannerImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
        className="relative flex min-h-svh w-full flex-col justify-center overflow-hidden pt-20 pb-14 md:pb-3 lg:pt-24 lg:pb-8"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-900/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_30%)]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 md:pr-20 lg:pl-16">
          <div className="max-w-4xl max-[350px]:[&_p]:leading-5 max-[350px]:[&_h1]:mt-2">
            <div className="inline-flex items-center rounded-full border border-cyan-300/55 bg-cyan-300/15 px-4 py-2 text-xs sm:px-5 sm:py-2.5 font-bold uppercase tracking-[0.24em] text-cyan-100 shadow-[0_0_28px_rgba(103,232,249,0.2)] backdrop-blur-md sm:text-base">
              {companyName}
            </div>

            <h1
              style={headingFont}
              className="mt-4 sm:mt-6 text-pretty text-[clamp(1.5rem,6.5vw,1.875rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {titleLine1}
              <br />
              {titleLine2}
              <span className="block text-white/70">{titleHighlight}</span>
            </h1>

            <p className="mt-4 sm:mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-lg md:text-xl">
              {subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
              <a
                href={primaryCtaLink}
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-3 py-2 text-xs sm:px-5 sm:text-sm font-semibold tracking-[0.02em] text-slate-900 shadow-[0_18px_50px_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                {primaryCtaText}
              </a>

              <a
                href={secondaryCtaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/20 bg-white/8 px-3 py-2 text-xs sm:px-5 sm:text-sm font-medium tracking-[0.02em] text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/14"
              >
                {secondaryCtaText}
              </a>
            </div>
          </div>
        </div>
        <LogoStrip />
      </section>
    </>
  );
}

export default Hero;
