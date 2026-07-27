import Reveal from "./Reveal";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { beforeAfterItems } from "@/lib/data";

export default function Transformations() {
  return (
    <section className="page-x bg-[color:var(--surface)] py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="eyebrow">Skin transformations</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Drag to see the difference.
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-bodytext">
            Real protocols, real timelines. Results vary by skin type and consistency of care.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          {beforeAfterItems.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-sm border border-line bg-[color:var(--bg)]">
              <BeforeAfterSlider before={item.before} after={item.after} />
              <div className="p-6">
                <h4 className="font-display text-[17px] text-[color:var(--text)]">{item.title}</h4>
                <div className="mt-3 flex flex-wrap gap-4 text-[12.5px] text-bodytext">
                  <span>{item.treatment}</span>
                  <span>{item.duration}</span>
                  <span>{item.sessions}</span>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
