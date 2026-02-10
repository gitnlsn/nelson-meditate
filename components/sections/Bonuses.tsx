import { BONUSES } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Bonuses() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={BONUSES.heading} subtitle={BONUSES.subtitle} />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          {BONUSES.items.map((bonus) => (
            <AnimateOnScroll key={bonus.title}>
              <div className="relative overflow-hidden rounded-2xl border border-accent-200 bg-gradient-to-b from-accent-50 to-white p-6">
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700">
                    BÔNUS
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-warm-900">
                  {bonus.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-warm-600">
                  {bonus.description}
                </p>
                <p className="text-sm text-warm-400">
                  Valor:{" "}
                  <span className="font-semibold text-warm-500 line-through">
                    {bonus.value}
                  </span>{" "}
                  <span className="font-bold text-secondary-600">Grátis</span>
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
