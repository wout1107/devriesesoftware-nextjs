"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="dc-faq">
      {items.map((it, i) => (
        <div key={it.q} className={`dc-faq-item${open === i ? " is-open" : ""}`}>
          <button type="button" className="dc-faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            {it.q}
            <span className="dc-faq-ic" aria-hidden="true">+</span>
          </button>
          <div className="dc-faq-a">
            <p>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
