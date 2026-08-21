import Compass from "./Compass";
import { QUESTIONS } from "../data/questions";

export default function Landing({ onStart }) {
  return (
    <section className="animate-fadein">
      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center py-4">
        <div>
          <span className="block font-mono text-[0.7rem] tracking-[0.16em] uppercase text-gold mb-3.5">
            {QUESTIONS.length} questions · ~6 minutes
          </span>
          <h1 className="font-display text-[clamp(2.3rem,5vw,3.4rem)] leading-[1.05] font-semibold mb-4.5">
            Find the pattern <br />
            <em className="italic text-gold font-medium">behind</em> how you think.
          </h1>
          <p className="text-inkDim text-[1.05rem] leading-relaxed max-w-[46ch] mb-7">
            Answer a short set of situational questions and Compass will chart your position
            across the four core personality axes — then hand you a full written reading you can
            keep.
          </p>
          <div className="flex gap-5 mb-7 flex-wrap">
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-2xl text-teal">16</span>
              <span className="text-[0.72rem] text-inkFaint uppercase tracking-wider">Possible Types</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-2xl text-teal">4</span>
              <span className="text-[0.72rem] text-inkFaint uppercase tracking-wider">Trait Axes</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-2xl text-teal">1</span>
              <span className="text-[0.72rem] text-inkFaint uppercase tracking-wider">PDF Report</span>
            </div>
          </div>
          <button
            onClick={onStart}
            className="rounded-full px-7 py-3.5 font-bold text-[0.95rem] bg-gradient-to-br from-gold to-goldDim text-[#1a1408] shadow-[0_10px_30px_-8px_rgba(231,179,75,0.5)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(231,179,75,0.65)] transition-all"
          >
            Begin the reading →
          </button>
        </div>
        <Compass />
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-6">
        <div className="border border-line rounded-xl px-3 py-2.5 bg-bgElevated flex items-center justify-between text-[0.8rem] text-inkDim">
          <span>Where you focus energy</span>
          <b className="font-mono text-ink">E / I</b>
        </div>
        <div className="border border-line rounded-xl px-3 py-2.5 bg-bgElevated flex items-center justify-between text-[0.8rem] text-inkDim">
          <span>How you take in information</span>
          <b className="font-mono text-ink">S / N</b>
        </div>
        <div className="border border-line rounded-xl px-3 py-2.5 bg-bgElevated flex items-center justify-between text-[0.8rem] text-inkDim">
          <span>How you make decisions</span>
          <b className="font-mono text-ink">T / F</b>
        </div>
        <div className="border border-line rounded-xl px-3 py-2.5 bg-bgElevated flex items-center justify-between text-[0.8rem] text-inkDim">
          <span>How you approach structure</span>
          <b className="font-mono text-ink">J / P</b>
        </div>
      </div>
    </section>
  );
}
