import Image from "next/image";
import { TRANSFORMATION } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Transformation() {
  return (
    <section className="relative overflow-hidden bg-warm-50 py-20 md:py-28">
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image
          src="/images/grass-01.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <Container className="relative">
        <SectionHeading
          title={TRANSFORMATION.heading}
          subtitle={TRANSFORMATION.subtitle}
        />
        <div className="mx-auto max-w-3xl space-y-8">
          {TRANSFORMATION.benefits.map((item) => (
            <AnimateOnScroll key={item.after}>
              <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <span className="inline-flex items-center rounded-full bg-warm-100 px-4 py-1.5 text-sm font-medium text-warm-600 line-through decoration-warm-400">
                    {item.before}
                  </span>
                  <svg
                    className="hidden h-5 w-5 text-secondary-500 sm:block"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                  <span className="inline-flex items-center rounded-full bg-secondary-50 px-4 py-1.5 text-sm font-semibold text-secondary-700">
                    {item.after}
                  </span>
                </div>
                <p className="leading-relaxed text-warm-600">
                  {item.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
