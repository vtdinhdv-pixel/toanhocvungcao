// Simple sound effects using Web Audio API
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  oscillator.type = type;
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

export function playCorrectSound() {
  playTone(523, 0.15); // C5
  setTimeout(() => playTone(659, 0.15), 100); // E5
  setTimeout(() => playTone(784, 0.25), 200); // G5
}

export function playWrongSound() {
  playTone(330, 0.3, 'square'); // Low tone
  setTimeout(() => playTone(262, 0.4, 'square'), 200);
}

export function playClickSound() {
  playTone(440, 0.08); // Quick click
}

export function playAchievementSound() {
  playTone(523, 0.12);
  setTimeout(() => playTone(659, 0.12), 100);
  setTimeout(() => playTone(784, 0.12), 200);
  setTimeout(() => playTone(1047, 0.3), 300);
}
