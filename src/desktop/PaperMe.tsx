import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from './hooks';

/**
 * Stop-motion paper cutout of Anushka that stands on the desktop.
 * On unlock it flicks through its poses, throws its arms up as a rainbow draws in,
 * and settles on a shrug. After that, hovering a folder (or the notes on the right)
 * makes her point at it, with a pencil arrow from her fingertip to the thing.
 * Clicking a folder plays the "hand me the messy ones" bit: the file flies into her hands,
 * she crumples it, throws it at the visitor, and the paper unfolds into the window.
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

// Whoever is on screen registers here; the desktop calls catchAndOpen on every folder click.
type Catcher = (el: Element, go: () => void) => boolean;
let catcher: Catcher | null = null;
export function catchAndOpen(el: Element | null, go: () => void) {
  if (el && catcher && catcher(el, go)) return;
  go();
}

// The sheet of paper, then three stages of being scrunched into a ball (viewBox 0 0 64 64).
const SHAPES = [
  '12,6 52,6 52,58 12,58',
  '14,10 36,6 50,12 54,34 48,56 26,54 10,50 12,28',
  '18,16 34,10 48,18 52,34 44,50 28,52 14,44 12,28',
  '22,20 34,16 44,22 46,34 40,44 28,46 20,40 18,30',
];
const CREASES = [
  '',
  'M16 20 L40 30 L50 18 M22 48 L34 34 L46 46',
  'M20 22 L34 30 L46 22 M18 40 L32 36 L42 48 M34 30 L32 36',
  'M24 26 L34 30 L42 26 M22 36 L32 34 L38 42 M34 30 L32 34',
];
const FLAT = 'polygon(0% 0%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%, 0% 50%)';
const BALL = 'polygon(40% 38%, 52% 33%, 61% 39%, 63% 50%, 58% 61%, 48% 65%, 38% 60%, 36% 49%)';

type Toss =
  | { stage: 'fly' | 'crumple' | 'windup' | 'throw'; x: number; y: number; level: number; scale: number; rot: number; color: string; ms: number }
  | { stage: 'unfold'; color: string };

export const PaperMe: React.FC<{ unlocked: boolean }> = ({ unlocked }) => {
  const reduced = usePrefersReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<Frame>(reduced ? 'shrug' : 'point-up');
  const [wobble, setWobble] = useState({ r: 0, x: 0, y: 0 });
  const [introDone, setIntroDone] = useState(reduced);
  const [rainbow, setRainbow] = useState(reduced);
  const [arrow, setArrow] = useState<Arrow | null>(null);
  const leaveTimer = useRef<number>();
  const [toss, setToss] = useState<Toss | null>(null);
  const busy = useRef(false);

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

  // Catch, crumple, wind up, throw at the visitor, unfold into the window. About 1.8s, hard cuts on her.
  useEffect(() => {
    if (!introDone || reduced) return;
    catcher = (el, go) => {
      const me = box.current?.getBoundingClientRect();
      if (busy.current || !me || me.width === 0) return false; // hidden on phones: just open
      busy.current = true;
      window.clearTimeout(leaveTimer.current);
      setArrow(null);
      const t = (el.querySelector('svg') ?? el).getBoundingClientRect();
      const color = el.querySelector('svg path')?.getAttribute('fill') ?? '#F6D774';
      const hands = { x: me.left + me.width * 0.5, y: me.top + me.height * 0.44 };
      const [ux, uy] = TIPS['point-up']!;
      const up = { x: me.left + (ux / 1024) * me.width, y: me.top + (uy / 1536) * me.height };
      const mid = { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
      const steps: [number, () => void][] = [
        [0, () => { setFrame('arms-up'); setWobble(jitter(1.5)); setToss({ stage: 'fly', x: t.left + t.width / 2, y: t.top + t.height / 2, level: 0, scale: 0.9, rot: -8, color, ms: 0 }); }],
        [30, () => setToss({ stage: 'fly', x: hands.x, y: hands.y, level: 0, scale: 1, rot: 14, color, ms: 0.42 })],
        [460, () => { setFrame('shrug'); setWobble(jitter(2)); }],
        [560, () => { setFrame('shrug-2'); setWobble(jitter(2.4)); setToss({ stage: 'crumple', x: hands.x, y: hands.y, level: 1, scale: 0.95, rot: -10, color, ms: 0 }); }],
        [680, () => { setFrame('shrug'); setWobble(jitter(2.4)); setToss({ stage: 'crumple', x: hands.x, y: hands.y, level: 2, scale: 0.85, rot: 12, color, ms: 0 }); }],
        [800, () => { setFrame('shrug-2'); setWobble(jitter(2.4)); setToss({ stage: 'crumple', x: hands.x, y: hands.y, level: 3, scale: 0.8, rot: -4, color, ms: 0 }); }],
        [960, () => { setFrame('point-up'); setWobble(jitter(2.8)); setToss({ stage: 'windup', x: up.x, y: up.y, level: 3, scale: 0.8, rot: 30, color, ms: 0.16 }); }],
        [1180, () => { setFrame('point-down'); setWobble(jitter(3)); setToss({ stage: 'throw', x: mid.x, y: mid.y, level: 3, scale: 7, rot: 400, color, ms: 0.36 }); }],
        [1540, () => { go(); setToss({ stage: 'unfold', color }); }],
        [2050, () => { setToss(null); setFrame('shrug'); setWobble(jitter(1)); busy.current = false; }],
      ];
      steps.forEach(([ms, fn]) => window.setTimeout(fn, ms));
      return true;
    };
    return () => { catcher = null; };
  }, [introDone, reduced]);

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
      {/* The file she catches, crumples and throws */}
      {toss && toss.stage !== 'unfold' && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-16 w-16 md:block"
          initial={false}
          animate={{ x: toss.x - 32, y: toss.y - 32, scale: toss.scale, rotate: toss.rot }}
          transition={{ duration: toss.ms, ease: toss.stage === 'throw' ? [0.5, 0, 0.9, 0.6] : [0.3, 0.7, 0.3, 1] }}
        >
          <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible" style={{ filter: 'drop-shadow(2px 3px 0 rgba(31,36,48,0.25))' }}>
            <g filter="url(#pencil)">
              <polygon points={SHAPES[toss.level]} fill="#FFFBF4" stroke="#1F2430" strokeWidth={2} strokeLinejoin="round" />
              {toss.level === 0 ? (
                <>
                  <rect x="12" y="6" width="40" height="12" fill={toss.color} stroke="#1F2430" strokeWidth={2} />
                  <path d="M18 28 H46 M18 36 H42 M18 44 H38" stroke="#1F2430" strokeWidth={1.6} opacity={0.45} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <polygon points={SHAPES[toss.level]} fill={toss.color} opacity={0.35} transform="translate(4 4) scale(0.88)" />
                  <polygon points={SHAPES[toss.level]} fill="url(#hatch)" />
                  <path d={CREASES[toss.level]} fill="none" stroke="#1F2430" strokeWidth={1.4} strokeLinejoin="round" opacity={0.6} />
                </>
              )}
            </g>
          </svg>
        </motion.div>
      )}

      {/* The ball hits the screen and opens out flat, creases and all, as the window appears under it */}
      <AnimatePresence>
        {toss?.stage === 'unfold' && (
          <motion.div
            key="unfold"
            aria-hidden="true"
            className="pencil-shade pointer-events-none fixed inset-[6%] z-[70] hidden border-2 border-[#1F2430] bg-[#FFFBF4] md:block"
            initial={{ clipPath: BALL, opacity: 1, rotate: -6 }}
            animate={{ clipPath: FLAT, opacity: [1, 1, 0], rotate: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], opacity: { duration: 0.5, times: [0, 0.6, 1] } }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <path d="M0 30 L38 48 L100 22 M12 100 L38 48 L64 100 M38 48 L55 0 M38 48 L100 70" fill="none" stroke="#1F2430" strokeWidth={0.35} opacity={0.35} vectorEffect="non-scaling-stroke" />
              <rect x="0" y="0" width="100" height="7" fill={toss.color} opacity={0.7} />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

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
          <g filter="url(#pencil)">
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
          </g>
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
