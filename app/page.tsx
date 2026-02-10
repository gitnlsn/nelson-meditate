import { SITE_CONFIG } from "@/lib/constants";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import Transformation from "@/components/sections/Transformation";
import CourseModules from "@/components/sections/CourseModules";
import Testimonials from "@/components/sections/Testimonials";
import Instructor from "@/components/sections/Instructor";
import Pricing from "@/components/sections/Pricing";

import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: SITE_CONFIG.brandName,
    description:
      "Curso completo de meditação mindfulness com 7 módulos, meditações guiadas e acesso vitalício.",
    provider: {
      "@type": "Person",
      name: SITE_CONFIG.instructorName,
    },
    offers: {
      "@type": "Offer",
      price: "150.00",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: SITE_CONFIG.hotmartUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Transformation />
        <CourseModules />
        <Testimonials />
        <Instructor />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
