import Image from "next/image";
import Reveal from "./Reveal";
import { products } from "@/lib/data";
import { img } from "@/lib/images";

export default function Products() {
  return (
    <section className="page-x py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="eyebrow">Skincare products</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Products we trust, used in-studio and at home.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className="overflow-hidden rounded-sm border border-line bg-[color:var(--surface)]">
              <div className="relative aspect-square">
                <Image
                  src={img(p.image.key, { w: 600, x: p.image.x, y: p.image.y })}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4.5">
                <div className="text-[11px] uppercase tracking-wide text-gold">{p.brand}</div>
                <h4 className="mt-1.5 text-[15.5px] text-[color:var(--text)]">{p.name}</h4>
                <p className="mt-2 text-[13px] leading-relaxed text-bodytext">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
