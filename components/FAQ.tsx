import Reveal from "./Reveal";
import { faqs } from "@/lib/data";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section id="faq" className="page-x bg-[color:var(--surface)] py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
          <span className="eyebrow justify-center">Frequently asked</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Questions, answered plainly.
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-[820px]">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
