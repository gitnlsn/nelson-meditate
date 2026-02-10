import Image from "next/image";
import { HERO_CONTENT } from "@/lib/constants";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Breathing circle decoration */}
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2">
        <div className="animate-breathe h-[400px] w-[400px] rounded-full bg-primary-200/40 blur-3xl md:h-[600px] md:w-[600px]" />
      </div>

      {/* Floating dots */}
      <div className="pointer-events-none absolute top-40 left-[15%] animate-float">
        <div className="h-3 w-3 rounded-full bg-secondary-300/60" />
      </div>
      <div className="pointer-events-none absolute top-60 right-[20%] animate-float" style={{ animationDelay: "2s" }}>
        <div className="h-2 w-2 rounded-full bg-accent-300/60" />
      </div>
      <div className="pointer-events-none absolute bottom-32 left-[25%] animate-float" style={{ animationDelay: "4s" }}>
        <div className="h-4 w-4 rounded-full bg-primary-300/40" />
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-warm-900 md:text-5xl lg:mx-0 lg:text-6xl">
              {HERO_CONTENT.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-warm-600 md:text-xl lg:mx-0">
              {HERO_CONTENT.subheadline}
            </p>
            <div className="mt-10">
              <Button href="#pricing">{HERO_CONTENT.cta}</Button>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:justify-start">
              {HERO_CONTENT.badges.map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 text-sm text-warm-500 md:text-base"
                >
                  <BadgeIcon type={badge.icon} />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative shrink-0">
            <div className="relative h-72 w-72 overflow-hidden rounded-full shadow-2xl ring-4 ring-white/80 md:h-80 md:w-80 lg:h-96 lg:w-96">
              <Image
                src="/images/flower-01.jpg"
                alt="Flor de lótus representando paz e mindfulness"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
              />
            </div>
            {/* Decorative ring */}
            <div className="animate-breathe absolute -inset-4 rounded-full border-2 border-primary-200/40" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function BadgeIcon({ type }: { type: string }) {
  switch (type) {
    case "shield":
      return (
        <svg className="h-5 w-5 text-secondary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case "zap":
      return (
        <svg className="h-5 w-5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case "clock":
      return (
        <svg className="h-5 w-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    default:
      return null;
  }
}
