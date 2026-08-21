import { QUESTIONS, PRIMARY, SECONDARY } from "../data/questions";

/**
 * Computes the MBTI type code and per-axis preference strength from answers.
 * @param {Array<number|null>} answers - array aligned with QUESTIONS, values -2..2
 * @returns {{ code: string, axes: Record<string, {letter: string, strength: number}> }}
 */
export function computeResult(answers) {
  const raw = { EI: 0, SN: 0, TF: 0, JP: 0 };

  QUESTIONS.forEach((q, i) => {
    const val = answers[i] === null || answers[i] === undefined ? 0 : answers[i];
    if (q.letter === PRIMARY[q.axis]) {
      raw[q.axis] += val;
    } else {
      raw[q.axis] -= val;
    }
  });

  const axes = {};
  let code = "";
  const maxPossible = 14; // 7 questions per axis * max value of 2

  Object.keys(raw).forEach((axis) => {
    const score = raw[axis];
    const letter = score >= 0 ? PRIMARY[axis] : SECONDARY[axis];
    const strength = Math.min(Math.round(50 + (Math.abs(score) / maxPossible) * 50), 99);
    axes[axis] = { letter, strength };
    code += letter;
  });

  return { code, axes };
}
