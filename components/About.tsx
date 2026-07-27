import Image from "next/image";
import Reveal from "./Reveal";
import { img } from "@/lib/images";

export default function About() {
  return (
    <section className="page-x py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-wrap grid-cols-1 items-center gap-16 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line">
          <Image
            src={img("aboutLounge", { w: 900 })}
            alt="Lumière Skin Studio interior"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            className="object-cover"
          />
        </Reveal>

        <div>
          <span className="eyebrow">About the studio</span>
          <h2 className="mt-3.5 font-display text-[28px] leading-tight text-[color:var(--text)] sm:text-[38px]">
            A skincare studio built on precision, not guesswork.
          </h2>
          <p className="mt-5 text-[17px] leading-loose text-bodytext">
            We are a luxury skincare studio dedicated to helping every client achieve healthy,
            radiant and confident skin. Combining advanced skincare technology, premium
            medical-grade products and personalised treatments, we create exceptional experiences
            tailored to each individual&rsquo;s skin.
          </p>
          <p className="mt-5 text-[17px] leading-loose text-bodytext">
            From relaxing facials to advanced skin rejuvenation, every visit is designed around
            comfort, elegance and visible results &mdash; delivered through experienced
            professionals and exceptional client care.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {["Certified estheticians", "Medical-grade products", "Personalised plans", "Advanced technology"].map(
              (pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-line px-4 py-2 text-[12.5px] text-bodytext"
                >
                  {pill}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
