"use client";
import dynamic from "next/dynamic";
import Link from "next/link";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});

const Hero = () => {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <Spline scene="https://prod.spline.design/M-Mtbry8iLSdLj2Q/scene.splinecode" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 md:pb-16 pointer-events-none">
        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
          {/* Left: Headline + Tags */}
          <div className="flex-1">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight">
              Empowering
              <br />
              Young Builders
            </h1>
            <div className="flex items-center gap-4 mt-6 text-sm text-white/50 tracking-widest uppercase">
              <span>Mentorship</span>
              <span>\</span>
              <span>Competition</span>
              <span>\</span>
              <span>Community</span>
              <span>\</span>
              <span>Impact</span>
            </div>
          </div>

          {/* Right: Description + Buttons */}
          <div className="flex flex-col items-start lg:items-end gap-6 lg:max-w-md">
            <p className="text-base md:text-lg text-white/60 lg:text-right">
              A 501(c)(3) nonprofit helping students build real businesses and
              sharpen skills through collaborative competition.
            </p>
            <div className="flex items-center gap-3 pointer-events-auto">
              <Link
                href="/contact"
                className="px-6 py-3 text-sm font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/signup"
                className="px-6 py-3 text-sm font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors"
              >
                Join Now
              </Link>
              <Link
                href="/signup"
                className="flex items-center justify-center size-11 rounded-full bg-emerald-400 text-black hover:bg-emerald-300 transition-colors"
                aria-label="Get started"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
