"use client";
import { ReactNode, useEffect } from "react";
import AOS from "aos";

const Providers = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      offset: 60,
      // once: true,
      // disable: "mobile",
    });

    // Refresh AOS on scroll for smoother animations
    let scrollRef = 0;
    const handleScroll = () => {
      scrollRef <= 10 ? scrollRef++ : AOS.refresh();
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return <>{children}</>;
};

export default Providers;
