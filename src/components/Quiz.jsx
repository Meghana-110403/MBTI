import { QUESTIONS, AXIS_META, LIKERT_OPTIONS } from "../data/questions";

export default function Quiz({ current, answers, onSelect, onBack, onSkip }) {
  const q = QUESTIONS[current];
  const angle = (current / QUESTIONS.length) * 360;

  return (
    <section className="animate-fadein max-w-[640px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="w-14 h-14">
          <svg viewBox="0 0 56 56" className="w-full h-full">
            <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(243,241,234,0.1)" strokeWidth="2" />
            <g
              className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <line x1="28" y1="28" x2="28" y2="7" stroke="#e7b34b" strokeWidth="3" strokeLinecap="round" />
              <circle cx="28" cy="28" r="3.5" fill="#e7b34b" />
            </g>
          </svg>
        </div>
        <div className="font-mono text-[0.85rem] text-inkDim">
          Question <b className="text-gold">{current + 1}</b> / {QUESTIONS.length}
        </div>
      </div>

      <span className="inline-block font-mono text-[0.68rem] tracking-[0.14em] uppercase text-teal border border-teal/35 px-2.5 py-1 rounded-full mb-5">
        {AXIS_META[q.axis].title}
      </span>

      <div className="bg-bgCard border border-line rounded-[18px] px-9 py-11 shadow-card min-h-[220px] sm:px-6 sm:py-8">
        <p className="font-display text-2xl leading-snug font-medium mb-8">{q.text}</p>

        <div className="flex flex-col gap-2.5">
          {LIKERT_OPTIONS.map((opt) => {
            const selected = answers[current] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => onSelect(opt.value)}
                className={`text-left rounded-xl px-4.5 py-3.5 text-[0.92rem] font-semibold flex items-center gap-3.5 border transition-all ${
                  selected
                    ? "border-gold text-ink bg-gold/10"
                    : "border-line text-inkDim hover:border-goldDim hover:text-ink hover:bg-gold/5"
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full border-[1.5px] flex-none transition-all ${
                    selected ? "bg-gold border-gold shadow-[0_0_0_3px_rgba(231,179,75,0.25)]" : "border-inkFaint"
                  }`}
                />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center mt-7">
        <button
          onClick={onBack}
          disabled={current === 0}
          className="rounded-full px-7 py-3.5 font-bold text-[0.95rem] bg-transparent text-ink border border-line hover:border-teal hover:text-teal transition-all disabled:opacity-35 disabled:pointer-events-none"
        >
          ← Back
        </button>
        <button
          onClick={onSkip}
          className="rounded-full px-7 py-3.5 font-bold text-[0.95rem] bg-transparent text-ink border border-line hover:border-teal hover:text-teal transition-all"
        >
          Skip
        </button>
      </div>
    </section>
  );
}
