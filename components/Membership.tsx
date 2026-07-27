import Reveal from "./Reveal";
import { membershipPlans } from "@/lib/data";

export default function Membership() {
  return (
    <section id="membership" className="page-x bg-[color:var(--surface)] py-24 md:py-32">
      <div className="mx-auto w-full max-w-wrap">
        <Reveal className="mx-auto mb-16 max-w-[640px] text-center">
          <span className="eyebrow justify-center">Membership programs</span>
          <h2 className="mt-3.5 font-display text-[32px] leading-tight text-[color:var(--text)] sm:text-[40px]">
            Consistent care, at a considered price.
          </h2>
        </Reveal>

        <Reveal className="mx-auto grid max-w-[440px] grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
          {membershipPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-sm border bg-[color:var(--surface)] p-9 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--card-shadow-hover)] ${
                plan.featured ? "border-gold" : "border-line"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-9 rounded-full bg-gold px-3.5 py-1.5 text-[11px] uppercase tracking-wide text-primary">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl text-[color:var(--text)]">{plan.name}</h3>
              <div className="mt-3 font-display text-[34px] text-[color:var(--text)]">
                {plan.price} <span className="font-sans text-[13px] text-bodytext">{plan.period}</span>
              </div>
              <ul className="my-7 grid gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-bodytext">
                    <span className="font-semibold text-success">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block w-full rounded-sm py-3.5 text-center text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                  plan.featured
                    ? "bg-gold text-primary hover:bg-primary hover:text-cream"
                    : "border border-[color:var(--text)] text-[color:var(--text)] hover:bg-[color:var(--text)] hover:text-[color:var(--bg)]"
                }`}
              >
                Choose plan
              </a>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
