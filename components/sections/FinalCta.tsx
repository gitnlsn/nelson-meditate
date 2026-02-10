import Image from "next/image";
import { FINAL_CTA } from "@/lib/constants";
import Container from "@/components/ui/Container";
import HotmartCheckout from "@/components/hotmart/HotmartCheckout";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background image */}
      <Image
        src="/images/trees-01.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-primary-900/85" />

      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
          {FINAL_CTA.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-100">
          {FINAL_CTA.subheadline}
        </p>
        <div className="mt-10">
          <HotmartCheckout className="inline-flex items-center justify-center rounded-full bg-accent-400 px-10 py-5 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:bg-accent-500 hover:shadow-2xl hover:scale-[1.02] no-underline">
            {FINAL_CTA.cta}
          </HotmartCheckout>
        </div>
        <p className="mt-6 text-sm text-primary-200">
          Garantia incondicional de 7 dias. Sem risco.
        </p>
      </Container>
    </section>
  );
}
