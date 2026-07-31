"use client";

import { useState } from "react";
import { techStack } from "@/lib/data";

type Tool = { label: string; initials: string; color: string };

const allTools: Tool[] = techStack.flatMap((group) =>
  group.items.map((item) => ({ ...item }))
);
const half = Math.ceil(allTools.length / 2);
const rowA = allTools.slice(0, half);
const rowB = allTools.slice(half);

function MarqueeRow({
  items,
  reverse,
  selected,
  onSelect,
  onClear,
}: {
  items: Tool[];
  reverse?: boolean;
  selected: string | null;
  onSelect: (label: string) => void;
  onClear: () => void;
}) {
  const track = [...items, ...items];
  const isPaused = items.some((item) => item.label === selected);

  return (
    <div className="marquee-row overflow-hidden" onMouseLeave={onClear}>
      <div
        className={`flex w-max gap-3 ${reverse ? "marquee-track-reverse" : "marquee-track"}`}
        style={{ animationPlayState: isPaused ? "paused" : "running" }}
      >
        {track.map((item, i) => {
          const isSelected = selected === item.label;
          return (
            <button
              key={`${item.label}-${i}`}
              type="button"
              onClick={() => onSelect(item.label)}
              className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 shrink-0 transition-colors duration-200 ${
                isSelected
                  ? "border-teal bg-teal/15"
                  : "border-line bg-card hover:border-teal/40"
              }`}
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md font-extrabold text-[10px] text-bg"
                style={{ backgroundColor: item.color }}
              >
                {item.initials}
              </span>
              <span
                className={`font-mono text-xs whitespace-nowrap ${
                  isSelected ? "text-teal" : "text-dim"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function TechStack() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="techstack" className="pt-20 md:pt-24 pb-20 md:pb-28">
      <div className="section">
        <h2 className="font-extrabold text-3xl md:text-5xl tracking-tight mb-12">
          Skills
        </h2>
      </div>

      <div
        className="flex flex-col gap-3"
        style={{ width: "100vw", marginLeft: "calc(50% - 50vw)" }}
      >
        <MarqueeRow
          items={rowA}
          selected={selected}
          onSelect={setSelected}
          onClear={() => setSelected(null)}
        />
        <MarqueeRow
          items={rowB}
          reverse
          selected={selected}
          onSelect={setSelected}
          onClear={() => setSelected(null)}
        />
      </div>
    </section>
  );
}
