export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden pt-[84px]">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 900px 600px at 82% 18%, rgba(200,169,106,0.2), transparent 60%), linear-gradient(180deg, var(--bg), var(--bg))",
        }}
      />
      <svg
        className="pointer-events-none absolute right-[-120px] top-1/2 hidden h-[780px] w-[780px] -translate-y-1/2 opacity-50 md:block dark:opacity-30"
        viewBox="0 0 400 400"
        aria-hidden
      >
        <circle cx="200" cy="200" r="60" fill="none" stroke="#C8A96A" strokeWidth="0.6" />
        <circle cx="200" cy="200" r="110" fill="none" stroke="#C8A96A" strokeWidth="0.6" />
        <circle cx="200" cy="200" r="160" fill="none" stroke="#C8A96A" strokeWidth="0.6" />
        <circle
          className="sweep-ring"
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="#C8A96A"
          strokeWidth="1.4"
        />
      </svg>

      <div className="page-x relative mx-auto w-full max-w-wrap py-12 sm:py-16">
        <div className="w-full min-w-0 max-w-3xl">
          <span className="eyebrow">Luxury skincare studio</span>
          <h1 className="mt-5 font-display text-[clamp(2rem,8vw,4.625rem)] leading-[1.05] tracking-tight text-[color:var(--text)]">
            Reveal your best skin.{" "}
            <em className="text-gold not-italic font-normal italic">Naturally.</em>
          </h1>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-bodytext sm:text-lg">
            Experience luxury skincare tailored to your unique skin. From advanced facials and
            skin rejuvenation to personalised treatment plans, we help your skin glow with
            confidence.
          </p>
          <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center rounded-sm bg-primary px-6 py-4 text-center text-[12px] font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-gold hover:text-primary sm:w-auto sm:px-8 sm:text-[13px]"
            >
              Book a skin consultation
            </a>
            <a
              href="#treatments"
              className="inline-flex w-full items-center justify-center rounded-sm border border-[color:var(--text)] px-6 py-4 text-center text-[12px] font-semibold uppercase tracking-wider text-[color:var(--text)] transition-colors hover:bg-[color:var(--text)] hover:text-[color:var(--bg)] sm:w-auto sm:px-8 sm:text-[13px]"
            >
              Explore treatments
            </a>
          </div>
          <div className="mt-12 grid w-full grid-cols-3 gap-3 sm:mt-16 sm:gap-8 md:gap-11">
            {[
              ["12+", "Years of expertise"],
              ["4.9\u2605", "Client satisfaction"],
              ["30+", "Signature treatments"],
            ].map(([stat, label]) => (
              <div key={label} className="min-w-0 border-l border-line pl-3 sm:pl-4">
                <strong className="block font-display text-[22px] text-[color:var(--text)] sm:text-[28px]">
                  {stat}
                </strong>
                <span className="text-[11px] leading-snug text-bodytext sm:text-[12.5px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
