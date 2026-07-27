import Image from "next/image";
import Reveal from "./Reveal";
import { experts } from "@/lib/data";
import { img } from "@/lib/images";

export default function Experts() {
  return (
    <section id="experts" className="page-x bg-[color:var(--surface)] py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="eyebrow">Meet our experts</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Skin specialists, not generalists.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {experts.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08} className="text-center">
              <div className="group relative mb-4.5 aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src={img(e.image.key, { w: 600, x: e.image.x, y: e.image.y })}
                  alt={e.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h4 className="font-display text-[17px] text-[color:var(--text)]">{e.name}</h4>
              <div className="mt-1.5 text-[12.5px] uppercase tracking-wide text-gold">{e.role}</div>
              <div className="mt-2.5 text-[13px] text-bodytext">{e.years}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
