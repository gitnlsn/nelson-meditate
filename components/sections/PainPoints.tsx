import { PAIN_POINTS } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function PainPoints() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={PAIN_POINTS.heading} subtitle={PAIN_POINTS.subtitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_POINTS.items.map((item, i) => (
            <AnimateOnScroll key={item.title} className={`delay-${i * 100}`}>
              <div className="group rounded-2xl border border-warm-200 bg-warm-50 p-6 transition-all duration-300 hover:border-primary-200 hover:shadow-lg">
                <div className="mb-4 text-4xl">{item.emoji}</div>
                <h3 className="mb-2 text-lg font-semibold text-warm-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-warm-500">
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
