import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from './hooks';

/**
 * Stop-motion paper cutout of Anushka that stands on the desktop.
 * On unlock it flicks through its poses, throws its arms up as a rainbow draws in,
 * and settles on a shrug. After that, hovering a folder (or the notes on the right)
 * makes her point at it, with a pencil arrow from her fingertip to the thing.
 */

type Frame = 'shrug' | 'shrug-2' | 'arms-up' | 'point-up' | 'point-right' | 'point-left' | 'point-down';

const FRAMES: Frame[] = ['shrug', 'shrug-2', 'arms-up', 'point-up', 'point-right', 'point-left', 'point-down'];
const src = (f: Frame) => `${import.meta.env.BASE_URL}img/cutout/${f}.webp`;

// Fingertip positions in the source art's 1024 x 1536 frame.
const TIPS: Partial<Record<Frame, [number, number]>> = {
  'point-up': [340, 19],
  'point-right': [965, 303],
  'point-left': [82, 334],
  'point-down': [232, 852],
};

// The order she asked for: 2, 3, 4, 5, 6, 7, then 1 to finish.
const INTRO: { f: Frame; ms: number }[] = [
  { f: 'point-up', ms: 380 },
  { f: 'point-right', ms: 380 },
  { f: 'point-left', ms: 380 },
  { f: 'point-down', ms: 380 },
  { f: 'shrug-2', ms: 380 },
  { f: 'arms-up', ms: 1300 },
  { f: 'shrug', ms: 0 },
];

const RAINBOW = ['#E8552F', '#F6A04D', '#F6D774', '#8FD0B8', '#9FB6EE', '#C3B4F0'];

const jitter = (amp: number) => ({
  r: (Math.random() * 2 - 1) * amp,
  x: (Math.random() * 2 - 1) * amp * 1.5,
  y: (Math.random() * 2 - 1) * amp,
});

interface Arrow { from: [number, number]; to: [number, number] }

export const PaperMe: React.FC<{ unlocked: boolean }> = ({ unlocked }) => {
  const reduced = usePrefersReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<Frame>(reduced ? 'shrug' : 'point-up');
  const [wobble, setWobble] = useState({ r: 0, x: 0, y: 0 });
  const [introDone, setIntroDone] = useState(reduced);
  const [rainbow, setRainbow] = useState(reduced);
  const [arrow, setArrow] = useState<Arrow | null>(null);
  const leaveTimer = useRef<number>();

  // Preload every pose so the flicks never show a blank frame.
  useEffect(() => { FRAMES.forEach((f) => { const i = new Image(); i.src = src(f); }); }, []);

  // Intro sequence, one hard cut per pose (stop-motion, no tweening between poses).
  useEffect(() => {
    if (!unlocked || reduced) return;
    let cancelled = false;
    const timers: number[] = [];
    let t = 1300; // wait for the lock screen to clear and the folders to pop in
    INTRO.forEach(({ f, ms }, i) => {
      timers.push(window.setTimeout(() => {
        if (cancelled) return;
        setFrame(f);
        setWobble(jitter(2.2));
        if (f === 'arms-up') setRainbow(true);
        if (i === INTRO.length - 1) setIntroDone(true);
      }, t));
      t += ms;
    });
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [unlocked, reduced]);

  // Idle "boil": the cutout shifts a hair every so often, like it's being re-placed by hand.
  useEffect(() => {
    if (!introDone || reduced) return;
    const id = window.setInterval(() => setWobble(jitter(0.7)), 650);
    return () => clearInterval(id);
  }, [introDone, reduced]);

  const pointAt = useCallback((el: Element) => {
    if (!box.current) return;
    const me = box.current.getBoundingClientRect();
    // For a folder, aim at the folder drawing itself rather than the whole icon and label.
    const t = (el.matches('[data-icon]') ? el.querySelector('svg') ?? el : el).getBoundingClientRect();
    const sx = me.left + me.width * 0.5, sy = me.top + me.height * 0.24; // roughly her shoulders
    const tx = t.left + t.width / 2, ty = t.top + t.height / 2;
    const dx = tx - sx, dy = ty - sy;
    let f: Frame;
    if (dy < -Math.abs(dx) * 0.8) f = 'point-up';
    else if (dx > 0) f = 'point-right';
    else if (dy > Math.abs(dx) * 0.45) f = 'point-down';
    else f = 'point-left';
    const [fx, fy] = TIPS[f]!;
    const from: [number, number] = [me.left + (fx / 1024) * me.width, me.top + (fy / 1536) * me.height];
    // Aim at the middle of the target but stop a little short, so the arrowhead sits beside it.
    const dist = Math.hypot(tx - from[0], ty - from[1]);
    const back = Math.min(Math.max(t.width, t.height) * 0.6, dist * 0.3);
    const to: [number, number] = [tx - ((tx - from[0]) / dist) * back, ty - ((ty - from[1]) / dist) * back];
    window.clearTimeout(leaveTimer.current);
    setFrame(f);
    setWobble(jitter(1.2));
    setArrow({ from, to });
  }, []);

  // Hover anywhere on a folder, the greeting card or a note: she points at it.
  useEffect(() => {
    if (!introDone) return;
    const targets = '[data-icon], [data-greet], [data-note]';
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(targets);
      if (el) pointAt(el);
    };
    const out = (e: PointerEvent) => {
      const from = (e.target as Element | null)?.closest?.(targets);
      const to = (e.relatedTarget as Element | null)?.closest?.(targets);
      if (from && from !== to) {
        window.clearTimeout(leaveTimer.current);
        leaveTimer.current = window.setTimeout(() => { setFrame('shrug'); setArrow(null); }, 380);
      }
    };
    const focus = (e: FocusEvent) => {
      const el = (e.target as Element | null)?.closest?.(targets);
      if (el) pointAt(el);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    document.addEventListener('focusin', focus);
    return () => {
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('focusin', focus);
    };
  }, [introDone, pointAt]);

  if (!unlocked) return null;

  const path = arrow
    ? (() => {
        const [x1, y1] = arrow.from, [x2, y2] = arrow.to;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.min(80, Math.hypot(x2 - x1, y2 - y1) * 0.18);
        return { d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, head: [x2, y2, Math.atan2(y2 - my, x2 - mx)] as const };
      })()
    : null;

  return (
    <>
      {/* Pencil arrow from her fingertip to whatever she's pointing at */}
      <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-[11] hidden h-full w-full md:block">
        <AnimatePresence>
          {path && (
            <motion.g key={path.d} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              <motion.path
                d={path.d}
                fill="none"
                stroke="#1F2430"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeDasharray="2 7"
                initial={{ pathLength: reduced ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
              <path
                d="M-11 -6 L0 0 L-11 6"
                fill="none"
                stroke="#1F2430"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                transform={`translate(${path.head[0]} ${path.head[1]}) rotate(${(path.head[2] * 180) / Math.PI})`}
              />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      <div
        ref={box}
        className="pointer-events-none absolute bottom-[3.4rem] left-[52%] z-[9] hidden -translate-x-1/2 md:block lg:left-[47%]"
        style={{ height: 'min(64vh, 600px)', aspectRatio: '2 / 3' }}
      >
        {/* Paper rainbow, drawn in when she throws her arms up */}
        <svg viewBox="0 0 400 230" aria-hidden="true" className="absolute left-1/2 top-[4%] w-[260%] -translate-x-1/2 overflow-visible">
          {RAINBOW.map((c, i) => (
            <motion.path
              key={c}
              d={`M${30 + i * 16} 220 A${170 - i * 16} ${170 - i * 16} 0 0 1 ${370 - i * 16} 220`}
              fill="none"
              stroke={c}
              strokeWidth={13}
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(1.5px 2.5px 0 rgba(31,36,48,0.22))' }}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={rainbow ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : i * 0.07, ease: [0.3, 0.7, 0.2, 1] }}
            />
          ))}
        </svg>

        <img
          src={src(frame)}
          alt="Paper cutout of Anushka"
          draggable={false}
          className="relative h-full w-full select-none object-contain"
          style={{
            transform: `translate(${wobble.x}px, ${wobble.y}px) rotate(${wobble.r}deg)`,
            transformOrigin: '50% 95%',
            filter: 'drop-shadow(4px 7px 0 rgba(31,36,48,0.22))',
          }}
        />
      </div>
    </>
  );
};
