/**
 * Web Speech API wrapper, French-flavored.
 *
 * Voice selection runs once per session and caches the chosen voice. Some
 * browsers populate `getVoices()` asynchronously, so we wait for the
 * `voiceschanged` event if the list is empty on first call.
 */

let _frenchVoice: SpeechSynthesisVoice | null | undefined; // undefined = unresolved

function resolveVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  // Prefer voices explicitly tagged fr-FR, then any voice whose lang starts with "fr"
  const exact = voices.find((v) => v.lang === "fr-FR");
  if (exact) return exact;
  const loose = voices.find((v) => v.lang.toLowerCase().startsWith("fr"));
  return loose ?? null;
}

export function getFrenchVoice(): SpeechSynthesisVoice | null {
  if (_frenchVoice !== undefined) return _frenchVoice;
  _frenchVoice = resolveVoice();
  if (_frenchVoice === null && typeof window !== "undefined") {
    window.speechSynthesis.addEventListener(
      "voiceschanged",
      () => {
        _frenchVoice = undefined;
      },
      { once: true },
    );
  }
  return _frenchVoice;
}

export function speak(text: string): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = getFrenchVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = "fr-FR";
  }
  utterance.rate = 0.95;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

export function speechAvailable(): boolean {
  return typeof window !== "undefined" && !!window.speechSynthesis;
}
