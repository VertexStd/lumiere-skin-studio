import Reveal from "./Reveal";
import { whyChooseUs } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section className="page-x bg-[color:var(--surface)] py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-wrap grid-cols-1 items-center gap-16 md:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="relative mx-auto aspect-square w-full max-w-[420px]">
          <svg viewBox="0 0 300 300" className="h-full w-full">
            <circle cx="150" cy="150" r="140" fill="none" stroke="#C8A96A" strokeWidth="0.6" opacity="0.5" />
            <circle cx="150" cy="150" r="105" fill="none" stroke="#C8A96A" strokeWidth="0.6" opacity="0.6" />
            <circle cx="150" cy="150" r="70" fill="none" stroke="#C8A96A" strokeWidth="0.6" opacity="0.7" />
            <circle cx="150" cy="150" r="35" fill="none" stroke="#C8A96A" strokeWidth="0.8" />
            <line x1="150" y1="10" x2="150" y2="290" stroke="#C8A96A" strokeWidth="0.4" opacity="0.4" />
            <line x1="10" y1="150" x2="290" y2="150" stroke="#C8A96A" strokeWidth="0.4" opacity="0.4" />
            <circle
              className="animate-sweep"
              cx="150"
              cy="150"
              r="140"
              fill="none"
              stroke="#C8A96A"
              strokeWidth="1.6"
              strokeDasharray="4 870"
            />
          </svg>
        </Reveal>

        <div>
          <Reveal className="mb-9">
            <span className="eyebrow">Why clients choose us</span>
            <h2 className="mt-3.5 font-display text-[28px] leading-tight text-[color:var(--text)] sm:text-[38px]">
              Every treatment starts with a real understanding of your skin.
            </h2>
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-x-10">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="flex gap-4">
                <span className="w-7 flex-none font-display text-xl italic text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="text-[16.5px] font-medium text-[color:var(--text)]">{item.title}</h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-bodytext">{item.desc}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
