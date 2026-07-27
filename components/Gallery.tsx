import Image from "next/image";
import Reveal from "./Reveal";
import { galleryItems } from "@/lib/data";
import { img } from "@/lib/images";

export default function Gallery() {
  return (
    <section id="gallery" className="page-x pb-24 md:pb-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="eyebrow">Inside the studio</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            A space designed for calm and precision.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
          {galleryItems.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 0.05}
              className={`group relative overflow-hidden rounded-sm border border-line ${
                i === 0 ? "col-span-2 row-span-2" : ""
              } ${i === 3 ? "row-span-2" : ""}`}
            >
              <div className="relative min-h-[150px] w-full" style={{ aspectRatio: i === 0 || i === 3 ? "1/1" : "4/3" }}>
                <Image
                  src={img(item.image.key, { w: 900, x: item.image.x, y: item.image.y })}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-primary/55 px-3 py-1.5 text-[12.5px] text-white backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
