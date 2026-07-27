"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="page-x py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
          <span className="eyebrow justify-center">Client stories</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Skin results, in their words.
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-[760px]">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="min-w-full px-5 text-center">
                  <div className="tracking-[3px] text-gold">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                  <blockquote className="mt-5 font-display text-[19px] italic leading-relaxed text-[color:var(--text)] sm:text-[25px]">
                    {t.quote}
                  </blockquote>
                  <div className="mt-5 flex items-center justify-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#EFE3CF] to-gold font-display text-[15px] text-primary">
                      {t.initials}
                    </div>
                    <div className="text-left">
                      <b className="block text-sm text-[color:var(--text)]">{t.name}</b>
                      <span className="text-[12.5px] text-bodytext">{t.detail}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-gold" : "w-1.5 bg-line"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
