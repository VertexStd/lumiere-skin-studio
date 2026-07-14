import type { PhotoKey } from "./images";

export type ImageRef = { key: PhotoKey; x?: "left" | "center" | "right"; y?: "top" | "center" | "bottom" };

export type Treatment = {
  name: string;
  category: "facial" | "advanced" | "beauty";
  duration: string;
  skinType: string;
  price: string;
  description: string;
  note: string;
  image: ImageRef;
};

export const treatments: Treatment[] = [
  {
    name: "HydraFacial",
    category: "facial",
    duration: "45 min",
    skinType: "All skin types",
    price: "From \u20ac120",
    description:
      "Deep cleansing, gentle exfoliation and intense hydration in one advanced, non-invasive treatment.",
    note: "Suitable for sensitive skin",
    image: { key: "hydrafacialTreatment" },
  },
  {
    name: "Microneedling",
    category: "advanced",
    duration: "60 min",
    skinType: "Mature & textured skin",
    price: "From \u20ac180",
    description:
      "Collagen-stimulating treatment that visibly improves texture, scarring and fine lines.",
    note: "Includes aftercare consultation",
    image: { key: "microneedlingTreatment" },
  },
  {
    name: "Anti-Aging Facial",
    category: "facial",
    duration: "50 min",
    skinType: "Aging skin",
    price: "From \u20ac150",
    description:
      "Firming actives and lifting massage techniques for visibly smoother, more radiant skin.",
    note: "Course of 4 recommended",
    image: { key: "antiAgingTreatment" },
  },
  {
    name: "Chemical Peel",
    category: "advanced",
    duration: "40 min",
    skinType: "Pigmented & dull skin",
    price: "From \u20ac140",
    description:
      "Medical-grade peel that resurfaces skin, fading pigmentation and refining tone.",
    note: "Minimal downtime",
    image: { key: "chemicalPeelTreatment" },
  },
  {
    name: "LED Light Therapy",
    category: "advanced",
    duration: "30 min",
    skinType: "Acne-prone & sensitive",
    price: "From \u20ac95",
    description:
      "Clinically-proven light wavelengths that calm inflammation and support skin repair.",
    note: "Pairs well with any facial",
    image: { key: "ledTherapyTreatment" },
  },
  {
    name: "Brow Lamination & Tint",
    category: "beauty",
    duration: "35 min",
    skinType: "All skin types",
    price: "From \u20ac55",
    description:
      "Sculpted, fuller-looking brows with a lasting lift and natural-looking tint.",
    note: "Lasts up to 6 weeks",
    image: { key: "browLaminationTreatment" },
  },
];

export type Expert = {
  initials: string;
  name: string;
  role: string;
  years: string;
  image: ImageRef;
};

export const experts: Expert[] = [
  { initials: "EM", name: "Elena Moreau", role: "Lead esthetician", years: "14 years experience \u00b7 HydraFacial certified", image: { key: "womanPortrait1" } },
  { initials: "RK", name: "Ravi Kapoor", role: "Advanced treatment specialist", years: "10 years experience \u00b7 Microneedling expert", image: { key: "manPortrait1" } },
  { initials: "SL", name: "Sofia Lindqvist", role: "Skin consultant", years: "8 years experience \u00b7 Certified dermal therapist", image: { key: "womanPortrait2" } },
  { initials: "MB", name: "Marco Bellini", role: "Facial specialist", years: "11 years experience \u00b7 Chemical peel certified", image: { key: "manPortrait2" } },
];

export const journeySteps = [
  { title: "Skin consultation", desc: "A private conversation about your skin history, concerns and goals." },
  { title: "Advanced skin analysis", desc: "Digital diagnostics to understand hydration, pigment and texture beneath the surface." },
  { title: "Personalised treatment plan", desc: "A protocol built specifically for your skin type, concerns and timeline." },
  { title: "Luxury treatment", desc: "Your treatment, delivered in a calm, unhurried studio environment." },
  { title: "Skin nourishment", desc: "Targeted serums and masks to lock in results immediately after treatment." },
  { title: "Home care recommendations", desc: "A simple, effective home routine to extend results between visits." },
  { title: "Follow-up & progress review", desc: "We track your skin's progress and adjust your plan as it improves." },
];

export const whyChooseUs = [
  { title: "Advanced skin analysis", desc: "Digital diagnostics that map hydration, pigment and texture before any treatment plan." },
  { title: "Certified experts", desc: "Licensed estheticians and skin therapists trained in medical-grade protocols." },
  { title: "Medical-grade products", desc: "Formulations selected for measurable results, not marketing claims." },
  { title: "Personalised plans", desc: "No two treatment plans are alike \u2014 every protocol is built around your skin." },
  { title: "Latest technologies", desc: "HydraFacial, LED therapy and microneedling delivered on modern equipment." },
  { title: "A calming studio", desc: "An unhurried, elegant environment designed around your comfort." },
];

export const testimonials = [
  {
    quote: "My skin has never looked this even. The consultation alone felt more thorough than any dermatologist visit I've had.",
    name: "Amira H.",
    detail: "Anti-Aging Facial client",
    initials: "AH",
  },
  {
    quote: "The HydraFacial suite feels like a different world. Calm, precise and my skin genuinely glows for days after.",
    name: "Thomas L.",
    detail: "HydraFacial client",
    initials: "TL",
  },
  {
    quote: "Three sessions of microneedling and my acne scarring has visibly softened. The follow-up care made all the difference.",
    name: "Nadia P.",
    detail: "Microneedling client",
    initials: "NP",
  },
];

export const membershipPlans = [
  {
    name: "Glow Membership",
    price: "\u20ac89",
    period: "/ month",
    featured: false,
    features: ["One signature facial monthly", "10% off all add-on treatments", "Priority booking"],
  },
  {
    name: "VIP Glow Membership",
    price: "\u20ac149",
    period: "/ month",
    featured: true,
    features: [
      "One advanced treatment monthly",
      "Quarterly skin analysis",
      "15% off products & add-ons",
      "Complimentary LED therapy",
    ],
  },
  {
    name: "Bridal Glow Package",
    price: "\u20ac590",
    period: "/ program",
    featured: false,
    features: ["Four-month treatment calendar", "Custom bridal skin plan", "Wedding-day touch-up included"],
  },
];

export const products = [
  { brand: "Dermalogica", name: "Hydrating serum", desc: "Recommended after HydraFacial for hydration lock-in.", image: { key: "productSerum" } as ImageRef },
  { brand: "SkinCeuticals", name: "Vitamin C brightener", desc: "Suitable for dull and uneven-toned skin.", image: { key: "productVitaminC" } as ImageRef },
  { brand: "Obagi", name: "Retinol renewal cream", desc: "Recommended after microneedling programs.", image: { key: "productRetinol" } as ImageRef },
  { brand: "La Roche-Posay", name: "Sensitive skin balm", desc: "Suitable for post-peel and rosacea-prone skin.", image: { key: "productBalm" } as ImageRef },
];

export const faqs = [
  { q: "What happens during a first skin consultation?", a: "We review your skin history and goals, perform a digital skin analysis, and outline a treatment plan before any procedure begins." },
  { q: "Is there any downtime after a HydraFacial?", a: "No. HydraFacial is non-invasive with no downtime \u2014 most clients return to normal activities immediately with visibly glowing skin." },
  { q: "How many microneedling sessions will I need?", a: "Most treatment plans recommend a course of 3\u20134 sessions spaced four weeks apart, depending on your skin's response." },
  { q: "Can you treat sensitive or rosacea-prone skin?", a: "Yes. We tailor product selection and treatment intensity specifically for sensitive and reactive skin types." },
  { q: "What is your cancellation policy?", a: "We ask for at least 24 hours' notice to reschedule or cancel an appointment without charge." },
  { q: "Do you offer gift cards?", a: "Yes, gift cards are available for any treatment or membership and can be purchased in-studio or by phone." },
  { q: "Is parking available at the studio?", a: "Yes, complimentary parking is available directly outside the studio for all appointments." },
];

export const galleryItems: { label: string; image: ImageRef }[] = [
  { label: "Reception & lounge", image: { key: "galleryReception" } },
  { label: "HydraFacial suite", image: { key: "galleryHydrafacialSuite" } },
  { label: "Skin consultation", image: { key: "galleryConsultation" } },
  { label: "LED therapy room", image: { key: "galleryLedRoom" } },
  { label: "Product apothecary", image: { key: "galleryApothecary" } },
  { label: "Treatment room", image: { key: "galleryTreatmentRoom" } },
];

export const beforeAfterItems = [
  {
    title: "Acne clarity",
    treatment: "LED Light Therapy",
    duration: "6 weeks",
    sessions: "6 sessions",
    before: { key: "baBeforeMud" } as ImageRef,
    after: { key: "baAfterCalm" } as ImageRef,
  },
  {
    title: "Pigmentation removal",
    treatment: "Chemical Peel",
    duration: "8 weeks",
    sessions: "4 sessions",
    before: { key: "baBeforeNeutral" } as ImageRef,
    after: { key: "baAfterBrighten" } as ImageRef,
  },
  {
    title: "HydraFacial results",
    treatment: "HydraFacial",
    duration: "1 session",
    sessions: "Immediate glow",
    before: { key: "baBeforeManNeutral" } as ImageRef,
    after: { key: "hydrafacialTreatment" } as ImageRef,
  },
];

export const navLinks = [
  { href: "#treatments", label: "Treatments" },
  { href: "#gallery", label: "Gallery" },
  { href: "#experts", label: "Experts" },
  { href: "#membership", label: "Membership" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];
