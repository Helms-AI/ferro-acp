const STEP = 520;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const upright = matchMedia('(max-width: 900px)');

/** Feeds the tape out of the printer, one message at a time. Without motion, or without a script, the whole tape is there. */
export function startTape(): void {
  const tape = document.querySelector<HTMLElement>('.tape');
  const button = document.querySelector<HTMLButtonElement>('[data-print]');
  const roll = tape?.querySelector('ol');
  if (!tape || !button || !roll) return;
  const frames = [...roll.querySelectorAll('li')];
  let timer = 0;
  let shown = frames.length;

  const show = (count: number): void => {
    shown = count;
    frames.forEach((frame, n) => frame.toggleAttribute('data-blank', n >= count));
    if (upright.matches) { roll.style.transform = ''; return; }
    // The end of the newest message sits at the rollers.
    const last = frames[count - 1];
    const end = last ? last.offsetLeft + last.offsetWidth : 0;
    roll.style.transform = `translateX(${Math.max(0, tape.clientWidth - end)}px)`;
    tape.scrollTo({ left: Math.max(0, end - tape.clientWidth), behavior: calm.matches || count === 0 ? 'instant' : 'smooth' });
  };
  const stop = (): void => {
    clearInterval(timer);
    timer = 0;
    button.textContent = 'Print it again';
  };
  const print = (): void => {
    if (calm.matches) { show(frames.length); return; }
    let count = 0;
    show(0);
    button.textContent = 'Stop';
    timer = window.setInterval(() => {
      show(++count);
      if (count === frames.length) stop();
    }, STEP);
  };
  button.addEventListener('click', () => {
    if (timer) { stop(); show(frames.length); } else print();
  });
  // A visitor who takes the tape in hand keeps it.
  for (const event of ['wheel', 'pointerdown', 'keydown'] as const) {
    tape.addEventListener(event, () => { if (timer) { stop(); shown = frames.length; frames.forEach(frame => frame.removeAttribute('data-blank')); } }, { passive: true });
  }
  new ResizeObserver(() => show(shown)).observe(tape);
  print();
}
