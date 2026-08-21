import { useState } from "react";
import { AXIS_META } from "../data/questions";
import { TYPES } from "../data/types";
import { generatePDF } from "../utils/generatePDF";
import RadarChart from "./RadarChart";

export default function Results({ result, onRestart }) {
  const [downloading, setDownloading] = useState(false);
  const type = TYPES[result.code];

  function handleDownload() {
    setDownloading(true);
    setTimeout(() => {
      generatePDF(result, type);
      setDownloading(false);
    }, 250);
  }

  return (
    <section className="animate-fadein">
      <div className="text-center pb-10 border-b border-line mb-10">
        <p className="font-display font-bold text-[clamp(3.2rem,10vw,5.5rem)] tracking-wide m-0 flex justify-center gap-0.5">
          {result.code.split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block opacity-0 animate-letter-in"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {ch}
            </span>
          ))}
        </p>
        <p className="font-display italic text-gold text-[1.3rem] mt-2.5 mb-1.5">“{type.nick}”</p>
        <p className="text-inkDim max-w-[52ch] mx-auto leading-relaxed">{type.tagline}</p>
      </div>

      <div className="grid gap-4 mb-11">
        {Object.keys(AXIS_META).map((axis) => {
          const meta = AXIS_META[axis];
          const res = result.axes[axis];
          const winIsLeft = res.letter === meta.left;
          const fillPct = winIsLeft ? res.strength : 100 - res.strength;
          return (
            <div key={axis} className="grid grid-cols-[34px_1fr_34px] gap-3.5 items-center">
              <div className={`font-display text-xl text-center ${winIsLeft ? "text-gold" : "text-inkFaint"}`}>
                {meta.left}
              </div>
              <div>
                <div className="relative h-2.5 rounded-full bg-bgElevated overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 h-full rounded-full bg-gradient-to-r from-teal to-gold transition-[width] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
                <div className="flex justify-between font-mono text-[0.68rem] text-inkFaint mt-1 uppercase tracking-wider">
                  <span>{meta.leftLabel}</span>
                  <span>
                    {res.strength}% {res.letter}
                  </span>
                  <span>{meta.rightLabel}</span>
                </div>
              </div>
              <div className={`font-display text-xl text-center ${!winIsLeft ? "text-gold" : "text-inkFaint"}`}>
                {meta.right}
              </div>
            </div>
          );
        })}
      </div>

      <RadarChart result={result} />

      <SectionBlock title="Core disposition" tag="Overview">
        <p className="text-inkDim leading-relaxed">{type.summary}</p>
      </SectionBlock>

      <SectionBlock title="Natural strengths" tag="Strengths">
        <PillGrid items={type.strengths} />
      </SectionBlock>

      <SectionBlock title="Growth edges" tag="Watch for">
        <PillGrid items={type.growth} />
      </SectionBlock>

      <SectionBlock title="At work" tag="Style">
        <p className="text-inkDim leading-relaxed">{type.work}</p>
      </SectionBlock>

      <SectionBlock title="In relationships" tag="Style">
        <p className="text-inkDim leading-relaxed">{type.relationships}</p>
      </SectionBlock>

      <div className="flex gap-3.5 justify-center flex-wrap my-11">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="rounded-full px-7 py-3.5 font-bold text-[0.95rem] bg-gradient-to-br from-gold to-goldDim text-[#1a1408] shadow-[0_10px_30px_-8px_rgba(231,179,75,0.5)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(231,179,75,0.65)] transition-all disabled:opacity-60 disabled:pointer-events-none"
        >
          {downloading ? "Preparing PDF…" : "↓ Download PDF report"}
        </button>
        <button
          onClick={onRestart}
          className="rounded-full px-7 py-3.5 font-bold text-[0.95rem] bg-transparent text-ink border border-line hover:border-teal hover:text-teal transition-all"
        >
          ↻ Retake the test
        </button>
      </div>

      <p className="text-center text-inkFaint text-[0.78rem] max-w-[60ch] mx-auto mt-6 leading-relaxed">
        Compass is a self-reflection tool inspired by the Myers-Briggs framework. It's meant to
        spark insight and conversation, not to serve as a clinical or scientific assessment of
        who you are.
      </p>
    </section>
  );
}

function SectionBlock({ title, tag, children }) {
  return (
    <div className="bg-bgCard border border-line rounded-[18px] px-7.5 py-8 mb-5.5">
      <h3 className="font-display font-semibold text-xl mb-4 flex items-center gap-2.5">
        {title}
        <span className="font-mono text-[0.65rem] text-teal border border-teal/35 px-2 py-0.5 rounded-full uppercase tracking-wider">
          {tag}
        </span>
      </h3>
      {children}
    </div>
  );
}

function PillGrid({ items }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-1 gap-2.5">
      {items.map((item, i) => (
        <div key={i} className="bg-bgElevated border border-line rounded-[10px] px-3.5 py-3 text-[0.88rem] text-inkDim leading-relaxed">
          <b className="block mb-0.5 font-mono text-[0.72rem] uppercase tracking-wider text-ink">
            {String(i + 1).padStart(2, "0")}
          </b>
          {item}
        </div>
      ))}
    </div>
  );
}
