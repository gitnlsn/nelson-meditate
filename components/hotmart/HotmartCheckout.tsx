"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { trackEvent } from "@/lib/gtm";

interface HotmartCheckoutProps {
  className?: string;
  children: React.ReactNode;
}

export default function HotmartCheckout({
  className = "",
  children,
}: HotmartCheckoutProps) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const existingScript = document.querySelector(
      'script[src*="hotmart"]'
    );
    if (!existingScript) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://static.hotmart.com/css/hotmart-fb.min.css";
      document.head.appendChild(link);

      const script = document.createElement("script");
      script.src =
        "https://static.hotmart.com/js/hotmart-fb.min.js";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <a
      href={SITE_CONFIG.hotmartCheckoutUrl}
      onClick={() =>
        trackEvent("begin_checkout", {
          currency: "BRL",
          value: 150.0,
          item_name: SITE_CONFIG.brandName,
        })
      }
      className={`hotmart-fb hotmart__button-checkout ${className}`}
    >
      {children}
    </a>
  );
}
