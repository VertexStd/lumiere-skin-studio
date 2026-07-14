"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Move } from "lucide-react";
import { img } from "@/lib/images";
import type { ImageRef } from "@/lib/data";

export default function BeforeAfterSlider({
  before,
  after,
}: {
  before: ImageRef;
  after: ImageRef;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(50);
  const dragging = useRef(false);

  function setFromClientX(clientX: number) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(0, Math.min(100, next)));
  }

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden"
      onPointerDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromClientX(e.clientX);
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      <Image
        src={img(after.key, { w: 1000, x: after.x, y: after.y })}
        alt="After treatment"
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        className="object-cover"
        draggable={false}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
        <Image
          src={img(before.key, { w: 1000, x: before.x, y: before.y })}
          alt="Before treatment"
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
          className="object-cover grayscale-[0.3] brightness-95"
          draggable={false}
        />
      </div>
      <div
        className="absolute bottom-0 top-0 w-0.5 bg-gold"
        style={{ left: `${pct}%`, transform: "translateX(-1px)" }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-primary shadow-lg">
          <Move size={16} />
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] uppercase tracking-wide text-primary">
        Before
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] uppercase tracking-wide text-primary">
        After
      </span>
    </div>
  );
}
