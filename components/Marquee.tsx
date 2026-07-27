const items = [
  "HydraFacial",
  "Microneedling",
  "Chemical Peel",
  "LED Light Therapy",
  "Skin Rejuvenation",
  "Bridal Skin Journey",
  "Anti-Aging Programs",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-[color:var(--surface)] py-5">
      <div className="scroll-track flex w-max gap-10 pl-5 whitespace-nowrap sm:gap-14 sm:pl-8">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="font-display text-base italic text-bodytext opacity-75">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
