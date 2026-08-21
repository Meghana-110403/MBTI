// Each question "leans" toward one letter of its axis.
// Primary letters per axis: E, S, T, J — used as the scoring reference point.
export const QUESTIONS = [
  // EI — Energy & Focus
  { axis: "EI", letter: "E", text: "Being around a group of people gives me energy rather than draining it." },
  { axis: "EI", letter: "E", text: "I'd rather think out loud with others than sit and mull things over alone." },
  { axis: "EI", letter: "I", text: "I need real quiet time alone to recharge after socializing." },
  { axis: "EI", letter: "E", text: "I enjoy being the center of attention at gatherings." },
  { axis: "EI", letter: "I", text: "I prefer a deep one-on-one conversation over a big group chat." },
  { axis: "EI", letter: "E", text: "It's easy for me to strike up a conversation with a stranger." },
  { axis: "EI", letter: "I", text: "I often rehearse what I want to say before speaking up in a group." },

  // SN — Information & Focus
  { axis: "SN", letter: "S", text: "I focus more on concrete facts and details than on abstract possibilities." },
  { axis: "SN", letter: "N", text: "I'm drawn to patterns and future possibilities more than present realities." },
  { axis: "SN", letter: "S", text: "I trust hands-on experience over untested theory." },
  { axis: "SN", letter: "N", text: "I enjoy imagining how things could be different than they are." },
  { axis: "SN", letter: "S", text: "I prefer clear, step-by-step instructions over figuring it out myself." },
  { axis: "SN", letter: "N", text: "I often find myself thinking about the big picture instead of the small details." },
  { axis: "SN", letter: "S", text: "I tend to notice specific details in my surroundings that others miss." },

  // TF — Decisions
  { axis: "TF", letter: "T", text: "I make decisions based on logic, even if it might upset someone." },
  { axis: "TF", letter: "F", text: "I weigh how a decision will affect people's feelings before making it." },
  { axis: "TF", letter: "T", text: "I value honesty over tact, even when the truth is blunt." },
  { axis: "TF", letter: "F", text: "Keeping harmony in a group matters more to me than being right." },
  { axis: "TF", letter: "T", text: "I like to weigh pros and cons objectively before deciding anything important." },
  { axis: "TF", letter: "F", text: "Empathizing with other people's emotions comes naturally to me." },
  { axis: "TF", letter: "T", text: "Blunt critiques of my work don't bother me much if they're accurate." },

  // JP — Structure
  { axis: "JP", letter: "J", text: "I like having a clear plan before I start a project." },
  { axis: "JP", letter: "P", text: "I'd rather keep my options open than commit early to one plan." },
  { axis: "JP", letter: "J", text: "I feel uneasy when things are left unresolved or open-ended." },
  { axis: "JP", letter: "P", text: "I actually do some of my best work under last-minute deadline pressure." },
  { axis: "JP", letter: "J", text: "I like to finish one task completely before starting another." },
  { axis: "JP", letter: "P", text: "I enjoy spontaneous plans more than scheduled ones." },
  { axis: "JP", letter: "J", text: "I keep my space fairly organized and tidy." },
];

export const AXIS_META = {
  EI: { title: "Energy & Focus", left: "E", right: "I", leftLabel: "Extraversion", rightLabel: "Introversion", color: "#e7b34b" },
  SN: { title: "Information & Focus", left: "S", right: "N", leftLabel: "Sensing", rightLabel: "Intuition", color: "#5fd9c4" },
  TF: { title: "Decisions", left: "T", right: "F", leftLabel: "Thinking", rightLabel: "Feeling", color: "#e08a8a" },
  JP: { title: "Structure", left: "J", right: "P", leftLabel: "Judging", rightLabel: "Perceiving", color: "#f4f1e8" },
};

export const PRIMARY = { EI: "E", SN: "S", TF: "T", JP: "J" };
export const SECONDARY = { EI: "I", SN: "N", TF: "F", JP: "P" };

export const LIKERT_OPTIONS = [
  { value: -2, label: "Strongly disagree" },
  { value: -1, label: "Disagree" },
  { value: 0, label: "Neutral" },
  { value: 1, label: "Agree" },
  { value: 2, label: "Strongly agree" },
];
