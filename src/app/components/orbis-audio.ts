let context: AudioContext | undefined;

export async function getOrbisAudio() {
  if (typeof AudioContext === "undefined") return;
  try {
    context ??= new AudioContext();
    if (context.state !== "running") await context.resume();
    if (context.state === "running" && !document.hidden) return context;
  } catch {
    // The browser can block autoplay or suspend audio in the background.
  }
}

export function playOrbisTone(audio: AudioContext, start: number, pitch: number) {
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.type = "sine";
  tone.frequency.setValueAtTime(pitch, start);
  tone.frequency.exponentialRampToValueAtTime(pitch * 1.25, start + .075);
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(.035, start + .022);
  volume.gain.exponentialRampToValueAtTime(.001, start + .15);
  volume.gain.linearRampToValueAtTime(0, start + .18);
  tone.connect(volume).connect(audio.destination);
  tone.onended = () => { tone.disconnect(); volume.disconnect(); };
  tone.start(start);
  tone.stop(start + .18);
  return tone;
}

export async function soundOrbisAction(pitch: number) {
  const time = performance.now();
  const audio = await getOrbisAudio();
  if (audio && performance.now() - time < 250) playOrbisTone(audio, audio.currentTime, pitch);
}
