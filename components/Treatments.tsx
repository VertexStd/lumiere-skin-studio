"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { treatments } from "@/lib/data";
import { img } from "@/lib/images";

const filters = [
  { key: "all", label: "All treatments" },
  { key: "facial", label: "Signature facials" },
  { key: "advanced", label: "Advanced treatments" },
  { key: "beauty", label: "Eye & beauty" },
] as const;

export default function Treatments() {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");
  const visible =
    active === "all" ? treatments : treatments.filter((t) => t.category === active);

  return (
    <section id="treatments" className="page-x py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mb-11 max-w-[640px]">
          <span className="eyebrow">Signature treatments</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Treatments chosen for your skin, not a menu.
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-bodytext">
            A selection of our most requested facials and advanced skin treatments &mdash; every
            plan begins with a consultation.
          </p>
        </Reveal>

        <Reveal className="mb-11 flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`rounded-full border px-5 py-2.5 text-[13px] tracking-wide transition-colors ${
                active === f.key
                  ? "border-gold bg-gold/10 text-[color:var(--text)]"
                  : "border-line text-bodytext hover:border-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, i) => (
            <motion.div
              key={t.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-sm border border-line bg-[color:var(--surface)] shadow-[var(--card-shadow)] transition-shadow duration-300 hover:shadow-[var(--card-shadow-hover)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img(t.image.key, { w: 800, x: t.image.x, y: t.image.y })}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
                <span className="absolute right-3.5 top-3.5 rounded-full bg-cream/90 px-3 py-1.5 text-xs text-primary">
                  {t.price}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-[19px] text-[color:var(--text)]">{t.name}</h3>
                <div className="mt-2.5 flex gap-3.5 text-xs text-bodytext">
                  <span>{t.duration}</span>
                  <span>&middot;</span>
                  <span>{t.skinType}</span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-bodytext">{t.description}</p>
                <div className="mt-3.5 text-[11.5px] uppercase tracking-wide text-gold">{t.note}</div>
                <div className="mt-4.5 flex items-center justify-between">
                  <span />
                  <a
                    href="#contact"
                    className="border-b border-gold pb-0.5 text-[12.5px] uppercase tracking-wide text-[color:var(--text)] transition-colors hover:text-gold"
                  >
                    Book now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
