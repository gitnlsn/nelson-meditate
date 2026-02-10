"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between md:h-20">
          <a href="#" className="font-heading text-lg font-bold text-primary-700 md:text-xl">
            {SITE_CONFIG.brandName}
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-[1.02]"
          >
            Comece Agora
          </a>
        </div>
      </Container>
    </nav>
  );
}
