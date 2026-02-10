import Image from "next/image";
import { PRICING, SITE_CONFIG } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import HotmartCheckout from "@/components/hotmart/HotmartCheckout";

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-warm-50 py-20 md:py-28">
      {/* Background image accent */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <Image
          src="/images/sea-01.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <Container className="relative">
        <SectionHeading title={PRICING.heading} subtitle={PRICING.subtitle} />
        <AnimateOnScroll>
          <div className="mx-auto max-w-lg">
            <div className="overflow-hidden rounded-3xl border-2 border-primary-200 bg-white shadow-xl">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-6 text-center text-white">
                <p className="text-sm font-medium uppercase tracking-wider text-primary-100">
                  Acesso Completo
                </p>
                <div className="mt-2 flex items-baseline justify-center gap-1">
                  <span className="text-lg font-medium text-primary-200">
                    {SITE_CONFIG.priceCurrency}
                  </span>
                  <span className="font-heading text-5xl font-bold">
                    {SITE_CONFIG.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-primary-200">
                  pagamento único
                </p>
              </div>

              {/* Features */}
              <div className="px-8 py-8">
                <ul className="mb-8 space-y-3">
                  {PRICING.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-warm-700"
                    >
                      <svg
                        className="h-5 w-5 shrink-0 text-secondary-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Hotmart CTA */}
                <HotmartCheckout className="block w-full rounded-full bg-accent-400 px-8 py-4 text-center text-lg font-bold text-white shadow-lg transition-all duration-300 hover:bg-accent-500 hover:shadow-xl hover:scale-[1.02] no-underline">
                  Quero Começar Agora
                </HotmartCheckout>

                {/* Guarantee */}
                <div className="mt-6 flex items-start gap-3 rounded-xl bg-secondary-50 p-4">
                  <svg
                    className="mt-0.5 h-6 w-6 shrink-0 text-secondary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-secondary-700">
                      {PRICING.guarantee.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-secondary-600">
                      {PRICING.guarantee.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
