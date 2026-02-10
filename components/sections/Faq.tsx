import { FAQ_ITEMS } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion, { AccordionItem } from "@/components/ui/Accordion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Faq() {
  return (
    <section className="bg-warm-50 py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Perguntas Frequentes"
          subtitle="Tire suas dúvidas sobre o curso e a prática da meditação."
        />
        <AnimateOnScroll>
          <div className="mx-auto max-w-3xl">
            <Accordion>
              {FAQ_ITEMS.map((item) => (
                <AccordionItem key={item.question} title={item.question}>
                  {item.answer}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
