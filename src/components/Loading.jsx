export default function Loading() {
  return (
    <section className="animate-fadein flex flex-col items-center justify-center py-32 text-center gap-5">
      <div className="w-16 h-16">
        <svg viewBox="0 0 60 60" className="w-full h-full animate-spin motion-reduce:animate-none">
          <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(231,179,75,0.15)" strokeWidth="4" />
          <path d="M30 4 A26 26 0 0 1 56 30" fill="none" stroke="#e7b34b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <p className="font-mono text-[0.85rem] tracking-wider text-inkDim">
        MAPPING YOUR RESPONSES ACROSS FOUR AXES…
      </p>
    </section>
  );
}
