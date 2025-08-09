// export const canTTS = () => typeof window !== "undefined" && "speechSynthesis" in window;
// export const canSTT = () =>
//   typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window);

// export function speak(text, lang = "si-LK") {
//   if (!canTTS()) return alert("Text-to-speech not supported");
//   const utt = new SpeechSynthesisUtterance(text);
//   utt.lang = lang;
//   window.speechSynthesis.speak(utt);
// }

// export function createRecognizer(lang = "si-LK", onResult = () => {}) {
//   const Rec = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
//   if (!Rec) return null;
//   const rec = new Rec();
//   rec.lang = lang; rec.interimResults = false; rec.maxAlternatives = 1;
//   rec.onresult = (e) => onResult(e.results?.[0]?.[0]?.transcript || "");
//   return rec;
// }


// src/lib/speech.js
let voices = [];
const loadVoices = () => new Promise((resolve)=> {
  const synth = window.speechSynthesis;
  if (!synth) return resolve([]);
  const done = () => { voices = synth.getVoices() || []; resolve(voices); };
  const v = synth.getVoices(); if (v && v.length) return done();
  synth.onvoiceschanged = done; setTimeout(done, 800);
});

export const canTTS = () => typeof window !== "undefined" && "speechSynthesis" in window;
export const canSTT = () => typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window);

function pickVoice(lang = "si-LK") {
  if (!voices.length) return null;
  return voices.find(v => (v.lang||"").toLowerCase() === lang.toLowerCase())
      || voices.find(v => (v.lang||"").toLowerCase().startsWith("si"))
      || voices[0] || null;
}

export async function speak(text, lang = "si-LK") {
  if (!canTTS()) { alert("Text-to-speech not supported"); return; }
  await loadVoices();
  const voice = pickVoice(lang);
  const utt = new SpeechSynthesisUtterance(String(text));
  if (voice) { utt.voice = voice; utt.lang = voice.lang; } else { utt.lang = lang; }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utt);
}

export async function speakSmart(p) {
  await loadVoices();
  const hasSi = voices.some(v => (v.lang||"").toLowerCase().startsWith("si"));
  const text = hasSi ? (p?.si || p?.translit_lat || p?.en)
                     : (p?.translit_lat || p?.en || p?.si);
  if (!text) return alert("No sentence text found.");
  speak(text, hasSi ? "si-LK" : "en-US");
}

export function createRecognizer(lang = "si-LK", onResult = () => {}) {
  const Rec = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!Rec) return null;
  const rec = new Rec();
  rec.lang = lang; rec.interimResults = false; rec.maxAlternatives = 1;
  rec.onresult = (e) => onResult(e.results?.[0]?.[0]?.transcript || "");
  return rec;
}
