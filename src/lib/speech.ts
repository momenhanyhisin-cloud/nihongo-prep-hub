/** 浏览器日语 TTS（speechSynthesis）。合成音，非真人录音。 */

export function ttsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasJapaneseVoice(): boolean {
  if (!ttsSupported()) return false;
  return window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith('ja'));
}

function pickJapaneseVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith('ja') && v.localService) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ||
    null
  );
}

/** 逐句朗读：onLine(i) 在每句开始时回调；全部读完回调 onEnd */
export function speakLines(
  texts: string[],
  rate: number,
  onLine: (i: number) => void,
  onEnd: () => void,
): void {
  if (!ttsSupported()) {
    onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const voice = pickJapaneseVoice();
  const speakAt = (i: number) => {
    if (i >= texts.length) {
      onEnd();
      return;
    }
    onLine(i);
    const u = new SpeechSynthesisUtterance(texts[i]);
    u.lang = 'ja-JP';
    u.rate = rate;
    if (voice) u.voice = voice;
    u.onend = () => speakAt(i + 1);
    u.onerror = () => speakAt(i + 1);
    window.speechSynthesis.speak(u);
  };
  speakAt(0);
}

export function pauseSpeech(): void {
  if (ttsSupported()) window.speechSynthesis.pause();
}

export function resumeSpeech(): void {
  if (ttsSupported()) window.speechSynthesis.resume();
}

export function stopSpeech(): void {
  if (ttsSupported()) window.speechSynthesis.cancel();
}
