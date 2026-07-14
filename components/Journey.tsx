import Reveal from "./Reveal";
import { journeySteps } from "@/lib/data";

export default function Journey() {
  return (
    <section className="px-8 py-24 md:py-32">
      <div className="mx-auto max-w-wrap">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="eyebrow">Your skin journey</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Seven steps, one clear path to visible results.
          </h2>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute bottom-3.5 left-7 top-3.5 hidden w-px bg-line sm:block" />
          <div className="grid gap-9">
            {journeySteps.map((step, i) => (
              <div key={step.title} className="relative grid grid-cols-[56px_1fr] items-start gap-6">
                <div className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-full border border-gold bg-[color:var(--bg)] font-display text-lg italic text-gold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h4 className="font-display text-lg text-[color:var(--text)]">{step.title}</h4>
                  <p className="mt-2 max-w-[580px] text-[14.5px] leading-relaxed text-bodytext">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
