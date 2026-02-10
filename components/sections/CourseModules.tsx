import { MODULES } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion, { AccordionItem } from "@/components/ui/Accordion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function CourseModules() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading title={MODULES.heading} subtitle={MODULES.subtitle} />
        <AnimateOnScroll>
          <div className="mx-auto max-w-3xl rounded-2xl border border-warm-200 bg-warm-50 p-6 md:p-8">
            <Accordion>
              {MODULES.items.map((mod, i) => (
                <AccordionItem
                  key={mod.title}
                  title={mod.title}
                  defaultOpen={i === 0}
                >
                  <p className="mb-3">{mod.description}</p>
                  <ul className="space-y-1.5">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2 text-sm">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-secondary-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
