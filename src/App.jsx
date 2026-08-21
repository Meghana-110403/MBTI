import { useState } from "react";
import { QUESTIONS } from "./data/questions";
import { computeResult } from "./utils/scoring";
import Landing from "./components/Landing";
import Quiz from "./components/Quiz";
import Loading from "./components/Loading";
import Results from "./components/Results";

export default function App() {
  const [view, setView] = useState("landing");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [result, setResult] = useState(null);

  function startQuiz() {
    setCurrent(0);
    setAnswers(Array(QUESTIONS.length).fill(null));
    setView("quiz");
  }

  function finishQuiz(finalAnswers) {
    setView("loading");
    setTimeout(() => {
      setResult(computeResult(finalAnswers));
      setView("results");
    }, 1100);
  }

  function selectAnswer(value) {
    const next = [...answers];
    next[current] = value;
    setAnswers(next);

    setTimeout(() => {
      if (current < QUESTIONS.length - 1) {
        setCurrent((c) => c + 1);
      } else {
        finishQuiz(next);
      }
    }, 260);
  }

  function skipQuestion() {
    const next = [...answers];
    if (next[current] === null) next[current] = 0;
    setAnswers(next);

    if (current < QUESTIONS.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      finishQuiz(next);
    }
  }

  function goBack() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  function restart() {
    setResult(null);
    setView("landing");
  }

  return (
    <div className="max-w-[900px] mx-auto px-5 pt-8 pb-20 min-h-screen">
      <header className="flex items-center justify-between mb-7">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 40 40" fill="none" className="w-[30px] h-[30px]">
            <circle cx="20" cy="20" r="18" stroke="#e7b34b" strokeWidth="1.5" />
            <path d="M20 8L23 18L33 20L23 22L20 32L17 22L7 20L17 18L20 8Z" fill="#e7b34b" />
          </svg>
          <span className="font-display font-semibold text-[1.15rem] tracking-tight">Compass</span>
        </div>
        <span className="font-mono text-[0.7rem] text-inkFaint tracking-wider hidden sm:inline">
          A PERSONALITY TYPE READING
        </span>
      </header>

      {view === "landing" && <Landing onStart={startQuiz} />}

      {view === "quiz" && (
        <Quiz current={current} answers={answers} onSelect={selectAnswer} onBack={goBack} onSkip={skipQuestion} />
      )}

      {view === "loading" && <Loading />}

      {view === "results" && result && <Results result={result} onRestart={restart} />}

      <footer className="text-center mt-16 text-inkFaint text-[0.78rem]">
        Built with Compass · Your answers stay on your device and are never sent anywhere.
      </footer>
    </div>
  );
}
