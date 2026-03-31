"use client";
import { PricingType } from "@/types";
import PricingCard from "./PricingCard";
import { useEffect, useState, useRef } from "react";

const PricingSwitch = ({
  data,
}: {
  data: { pricing_plans: PricingType[]; offer_yearly?: string };
}) => {
  const [isYearly, setIsYearly] = useState(false);
  const toggleRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLSpanElement | null>(null);

  // measure and position the slider to match active tab
  useEffect(() => {
    const container = toggleRef.current;
    const slider = sliderRef.current;
    if (!container || !slider) return;

    const updateSlider = () => {
      const active = container.querySelector('[role="tab"][aria-selected="true"]') as HTMLElement | null;
      if (!active) return;
      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const left = activeRect.left - containerRect.left;
      const width = activeRect.width;
      slider.style.width = `${Math.round(width)}px`;
      slider.style.transform = `translateX(${Math.round(left)}px)`;
    };

    // initial position
    requestAnimationFrame(updateSlider);

    // update on resize
    window.addEventListener("resize", updateSlider);

    // observe small DOM changes that can affect sizing
    const observer = new MutationObserver(() => requestAnimationFrame(updateSlider));
    observer.observe(container, { childList: true, subtree: true, attributes: true });

    return () => {
      window.removeEventListener("resize", updateSlider);
      observer.disconnect();
    };
  }, [isYearly]);

  useEffect(() => {
    const monthlyElements = document.querySelectorAll(
      "[data-price-tag-monthly]",
    );
    const yearlyElements = document.querySelectorAll("[data-price-tag-yearly]");

    if (isYearly) {
      // Remove active from monthly, add to yearly
      monthlyElements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.remove("active");
          el.classList.add("inactive");
        }, index * 150);
      });
      yearlyElements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add("active");
          el.classList.remove("inactive");
        }, index * 150);
      });
    } else {
      // Add active to monthly, remove from yearly
      monthlyElements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add("active");
          el.classList.remove("inactive");
        }, index * 150);
      });
      yearlyElements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.remove("active");
          el.classList.add("inactive");
        }, index * 150);
      });
    }
  }, [isYearly]);

  return (
    <div className="flex flex-col gap-y-14">
      <div ref={toggleRef} className="relative bg-lighter border border-border p-2 rounded-full inline-flex w-max mx-auto gap-2" role="tablist" aria-label="Pricing toggle">
        {/* sliding background (positioned/sized by JS to match active tab) */}
        <span
          ref={sliderRef}
          aria-hidden
          style={{ width: 0, transform: "translateX(0px)" }}
          className={`absolute top-1/2 -translate-y-1/2 left-0 h-[84%] rounded-full bg-dark transition-all duration-300 pointer-events-none`}
        />

        <button
          role="tab"
          aria-selected={!isYearly}
          className={`px-6 py-2 rounded-full relative z-10 cursor-pointer ${!isYearly ? "text-text-light" : "text-text-dark"}`}
          onClick={() => setIsYearly(false)}
        >
          Monthly
        </button>
        <button
          role="tab"
          aria-selected={isYearly}
          className={`px-6 py-2 rounded-full relative z-10 cursor-pointer ${isYearly ? "text-text-light" : "text-text-dark"}`}
          onClick={() => setIsYearly(true)}
        >
          Yearly <span className="text-primary">({data.offer_yearly})</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.pricing_plans.map((plan, index) => (
          <PricingCard key={index} plan={plan} isHome={false} />
        ))}
      </div>
    </div>
  );
};

export default PricingSwitch;
