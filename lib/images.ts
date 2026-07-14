// Curated, verified free-to-use Unsplash photos (Unsplash License — free for commercial use,
// no attribution required). Each constant is the photo's unique Unsplash CDN id.
// Every key below maps to a DIFFERENT photo so no two sections of the site repeat an image.
// Source pages (for reference / re-verification):
//   heroInterior           -> unsplash.com/photos/elegant-bathroom-with-marble-walls-and-natural-elements-vYqFeeM2XPk
//   aboutLounge             -> unsplash.com/photos/woman-in-white-robe-sitting-on-white-couch-I3VF9Cu4agc
//   hydrafacialTreatment    -> unsplash.com/photos/woman-lying-on-blue-towel-with-white-cream-on-face-g-m8EDc4X6Q
//   microneedlingTreatment  -> unsplash.com/photos/woman-doing-liposuction-on-her-face-PqyzuzFiQfY
//   antiAgingTreatment      -> unsplash.com/photos/a-woman-getting-a-facial-massage-on-her-face-rWwuf8yKw4Y
//   chemicalPeelTreatment   -> unsplash.com/photos/a-woman-getting-a-facial-peel-from-a-doctor-HtXyytr9304
//   ledTherapyTreatment     -> unsplash.com/photos/a-woman-getting-a-facial-mask-on-her-face-u93nTfWqR9w
//   browLaminationTreatment -> unsplash.com/photos/woman-wearing-white-towel-y2T5hT7pWx4
//   galleryReception        -> unsplash.com/photos/white-pillar-candle-on-silver-holder-W7AyAs7azHc
//   galleryHydrafacialSuite -> unsplash.com/photos/woman-lying-with-prone-position-cU53ZFBr3lk
//   galleryConsultation     -> unsplash.com/photos/white-and-brown-ceramic-figurine-ZbzYDboN7fg
//   galleryLedRoom          -> unsplash.com/photos/a-woman-laying-on-a-bed-with-hot-stones-on-her-back-_TyrA1RUaiI
//   galleryApothecary       -> unsplash.com/photos/white-plastic-pump-bottle-beside-pink-tulips-and-gray-towel-VxAwTeiqDao
//   galleryTreatmentRoom    -> unsplash.com/photos/clear-glass-bottle-on-white-wooden-round-table-Mxy5gokl8mE
//   productSerum            -> unsplash.com/photos/white-and-black-plastic-bottles-_42NKYROG7g
//   productVitaminC         -> unsplash.com/photos/person-holding-white-round-ornament-dFBhXJHKNeo
//   productRetinol          -> unsplash.com/photos/person-holding-black-glass-bottle-FDRaYqiTY1k
//   productBalm             -> unsplash.com/photos/white-and-orange-plastic-bottle-7tDGb3HrITg
//   baBeforeMud             -> unsplash.com/photos/man-wearing-mud-mask-Pe9IXUuC6QU
//   baAfterCalm             -> unsplash.com/photos/a-woman-is-laying-down-with-her-eyes-closed-MGKzomg0Dts
//   baBeforeNeutral         -> unsplash.com/photos/person-lying-down-on-white-surface-DhIarbBYCWU
//   baAfterBrighten         -> unsplash.com/photos/a-woman-with-a-towel-on-her-head-and-two-slices-of-lemon-on-her-face-3r5n5i8mzcw
//   baBeforeManNeutral      -> unsplash.com/photos/mans-face-KVIlNRoGwxk
//   womanPortrait1          -> unsplash.com/photos/woman-in-brown-long-sleeved-top-standing-beside-wall-kvKSL7B6eTo
//   womanPortrait2          -> unsplash.com/photos/woman-in-silver-framed-eyeglasses-5XdgEXbx1UA
//   manPortrait1            -> unsplash.com/photos/a-man-with-dreadlocks-standing-in-front-of-a-wall-sjc_Gg0hBI0
//   manPortrait2            -> unsplash.com/photos/a-man-standing-in-front-of-a-red-light-byFYgthFd8Q

export const photoIds = {
  // Hero / About — distinct interior & lifestyle shots
  heroInterior: "photo-1754522711595-84428937b07a",
  aboutLounge: "photo-1630595271375-5073a6c0638b",

  // Treatments grid — one unique photo per treatment
  hydrafacialTreatment: "photo-1616394584738-fc6e612e71b9",
  microneedlingTreatment: "photo-1552693673-1bf958298935",
  antiAgingTreatment: "photo-1643684391140-c5056cfd3436",
  chemicalPeelTreatment: "photo-1713085085470-fba013d67e65",
  ledTherapyTreatment: "photo-1731514771613-991a02407132",
  browLaminationTreatment: "photo-1544717304-a2db4a7b16ee",

  // Studio gallery — interior & ambience, distinct from the treatment cards above
  galleryReception: "photo-1620733723572-11c53f73a416",
  galleryHydrafacialSuite: "photo-1544161515-4ab6ce6db874",
  galleryConsultation: "photo-1600334089648-b0d9d3028eb2",
  galleryLedRoom: "photo-1696841212541-449ca29397cc",
  galleryApothecary: "photo-1540555700478-4be289fbecef",
  galleryTreatmentRoom: "photo-1608571423902-eed4a5ad8108",

  // Skincare products — premium product photography, one per product
  productSerum: "photo-1580870069867-74c57ee1bb07",
  productVitaminC: "photo-1619451427882-6aaaded0cc61",
  productRetinol: "photo-1620916297397-a4a5402a3c6c",
  productBalm: "photo-1598440947619-2c35fc9aa908",

  // Before & after — genuinely different before/after photos for every pair
  baBeforeMud: "photo-1570172619644-dfd03ed5d881",
  baAfterCalm: "photo-1683408640631-2c99fff964d7",
  baBeforeNeutral: "photo-1531299204812-e6d44d9a185c",
  baAfterBrighten: "photo-1713824096348-c1956e6da321",
  baBeforeManNeutral: "photo-1555820585-c5ae44394b79",

  // Experts / team portraits
  womanPortrait1: "photo-1502323777036-f29e3972d82f",
  womanPortrait2: "photo-1598343672916-de13ab0636ed",
  manPortrait1: "photo-1691413436815-be2465a5db0b",
  manPortrait2: "photo-1673557148525-0607550d1212",
} as const;

export type PhotoKey = keyof typeof photoIds;

/**
 * Builds an optimised Unsplash CDN URL. Since this passes through next/image,
 * width/height are hints for the source asset — next/image still generates
 * responsive variants on top of this.
 */
export function img(
  key: PhotoKey,
  opts: { w?: number; h?: number; fit?: "crop" | "clip"; x?: "left" | "center" | "right"; y?: "top" | "center" | "bottom" } = {}
) {
  const { w = 1200, h, fit = "crop", x = "center", y = "center" } = opts;
  const params = new URLSearchParams({
    auto: "format",
    fit,
    q: "80",
    w: String(w),
  });
  if (h) params.set("h", String(h));
  if (x !== "center" || y !== "center") {
    params.set("crop", "focalpoint");
    params.set("fp-x", x === "left" ? "0.2" : x === "right" ? "0.8" : "0.5");
    params.set("fp-y", y === "top" ? "0.2" : y === "bottom" ? "0.8" : "0.5");
  }
  return `https://images.unsplash.com/${photoIds[key]}?${params.toString()}`;
}
