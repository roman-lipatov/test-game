let winAudio: HTMLAudioElement | null = null;
let loseAudio: HTMLAudioElement | null = null;

function ensure(): void {
  if (typeof window === 'undefined') return;
  if (!winAudio) winAudio = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABYAAAAAAAB/////');
  if (!loseAudio) loseAudio = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABYAAAAAAAB/////');
}

export function playWin(): void {
  ensure();
  void winAudio?.play().catch(() => {});
}

export function playLose(): void {
  ensure();
  void loseAudio?.play().catch(() => {});
}


