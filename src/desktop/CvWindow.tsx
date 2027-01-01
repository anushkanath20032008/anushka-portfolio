import React from 'react';
import { motion } from 'motion/react';
import { Download, ExternalLink } from 'lucide-react';
import { useContent } from '../lib/content';
import { Window } from './Window';
import { useIsDesktop } from './hooks';

/** Resolve a CV link stored as a site path (cv/...) or a full URL. */
export const cvHref = (url?: string) =>
  !url ? undefined : /^https?:\/\//.test(url) ? url : `${import.meta.env.BASE_URL}${url.replace(/^\//, '')}`;

/** The public CV, shown as a PDF in its own window with download and open buttons. */
export const CvWindow: React.FC = () => {
  const { content } = useContent();
  const desktop = useIsDesktop();
  const href = cvHref(content.profile.resumeUrl);

  return (
    <Window title="CV.pdf" fullScreen={!desktop}>
      <div className="flex h-full flex-col text-[#1F2430]">
        <div className="flex flex-wrap items-center gap-2 border-b-2 border-dashed border-[#1F2430]/30 px-4 py-2.5">
          <p className="mr-auto font-hand text-2xl leading-none">the one-page version ↓</p>
          {href && (
            <>
              <a
                href={href}
                download="Anushka-Nath-CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#1F2430] bg-[#E8552F] px-3 py-1.5 text-sm font-semibold text-white paper-shadow"
              >
                <Download size={14} /> Download
              </a>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#1F2430] bg-[#FFFBF4] px-3 py-1.5 text-sm font-semibold paper-shadow"
              >
                <ExternalLink size={14} /> Open in new tab
              </a>
            </>
          )}
        </div>
        {href ? (
          desktop ? (
            <iframe src={`${href}#view=FitH`} title="Anushka Nath's CV" className="min-h-0 w-full flex-1 bg-[#EFE6D4]" />
          ) : (
            // Phones handle PDFs poorly inside a page, so show a paper card that opens it.
            <a href={href} target="_blank" rel="noopener noreferrer" className="m-6 block border-2 border-[#1F2430] bg-[#FFF6E6] p-6 text-center paper-shadow hand-box">
              <p className="font-display text-4xl leading-none">CV.pdf</p>
              <p className="mt-2 text-sm text-[#1F2430]/70">Tap to open the one-page CV</p>
            </a>
          )
        ) : (
          <p className="p-6">The CV isn't uploaded yet.</p>
        )}
      </div>
    </Window>
  );
};

/** A paper document that sits on the desktop beside the folders and opens the CV. */
export const CvFileIcon: React.FC<{ size: number; tilt?: number; onOpen: () => void }> = ({ size, tilt = 0, onOpen }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    aria-label="Open CV"
    className="group flex flex-col items-center gap-1 rounded-xl p-2 outline-none focus-visible:ring-2 focus-visible:ring-[#E8552F]"
    style={{ rotate: tilt, width: size + 24 }}
    initial="rest"
    animate="rest"
    whileHover="hover"
    whileFocus="hover"
    whileTap={{ scale: 0.96 }}
  >
    <svg viewBox="0 0 96 84" width={size} height={(size * 84) / 96} aria-hidden="true" className="overflow-visible">
      <motion.g
        filter="url(#pencil)"
        stroke="#1F2430"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '48px 80px' }}
        variants={{ rest: { rotate: 0, y: 0 }, hover: { rotate: -6, y: -4 } }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
      >
        {/* sheet behind, slightly offset, so it reads as a stack of paper */}
        <path d="M30 10 H62 L74 22 V78 H30 Z" fill="#EFE6D4" transform="translate(5 3)" />
        <path d="M26 8 H58 L70 20 V76 H26 Z" fill="#FFFBF4" />
        <path d="M27 50 H69 V75 H27 Z" fill="url(#hatch)" stroke="none" opacity="0.5" />
        <path d="M58 8 V20 H70" fill="#F6E3C8" />
        <path d="M33 30 H56 M33 38 H62 M33 46 H62 M33 54 H50" fill="none" opacity="0.55" />
        <rect x="33" y="60" width="22" height="10" rx="2" fill="#E8552F" strokeWidth={1.6} />
        <text x="44" y="67.6" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FFFBF4" stroke="none" fontFamily="ui-monospace, monospace">PDF</text>
      </motion.g>
    </svg>
    <span className="font-hand text-[17px] leading-[1.05] text-[#1F2430] text-center max-w-[110px] rounded-md bg-[#FFF6E6]/85 px-1.5 py-0.5">CV.pdf</span>
  </motion.button>
);
