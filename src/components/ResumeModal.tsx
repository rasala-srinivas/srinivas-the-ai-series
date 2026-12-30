import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';

type ResumeType = 'ml' | 'analytics';

export default function ResumeModal({
  onClose,
}: {
  onClose: () => void;
}) {
  useScrollLock(true);

  const small = useMedia('(max-width: 767px)');

  const [selectedResume, setSelectedResume] =
    useState<ResumeType>('ml');

  const resumeOptions = {
    ml: {
      label: 'Machine Learning',
      path: profile.resumePdf,
      filename: 'Rasala_Srinivas_ML_Resume.pdf',
    },
    analytics: {
      label: 'Data Analytics',
      path: profile.dataAnalystResumePdf,
      filename: 'Rasala_Srinivas_DataAnalyst_Resume.pdf',
    },
  };

  const currentResume = resumeOptions[selectedResume];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Viewer"
    >

      {/* Header */}
      <div className="gutter flex shrink-0 flex-wrap items-center justify-between gap-3 py-3 pt-[env(safe-area-inset-top)]">

        <p className="font-display text-2xl tracking-wide text-bone">
          The Full Story
        </p>

        <div className="flex items-center gap-2">

          <a
            href={currentResume.path}
            download={currentResume.filename}
            className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink"
          >
            ⤓ Download
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            data-cursor="close"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20"
          >
            ✕
          </button>

        </div>
      </div>

      {/* Resume Selection */}
      <div className="gutter flex shrink-0 flex-wrap gap-3 pb-4">

        <button
          type="button"
          onClick={() => setSelectedResume('ml')}
          className={`rounded-md px-5 py-3 text-sm font-semibold transition ${
            selectedResume === 'ml'
              ? 'bg-bone text-ink'
              : 'glass text-bone hover:bg-white/15'
          }`}
        >
          Machine Learning Resume
        </button>

        <button
          type="button"
          onClick={() => setSelectedResume('analytics')}
          className={`rounded-md px-5 py-3 text-sm font-semibold transition ${
            selectedResume === 'analytics'
              ? 'bg-bone text-ink'
              : 'glass text-bone hover:bg-white/15'
          }`}
        >
          Data Analyst Resume
        </button>

      </div>

      {/* Resume Preview */}
      <motion.div
        className="gutter min-h-0 flex-1 pb-6"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >

        {small ? (

          <div
            data-lenis-prevent
            className="h-full overflow-y-auto"
          >
            <ResumeSheet />

            <a
              href={currentResume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="glass mt-4 flex min-h-12 items-center justify-center rounded-md text-sm font-semibold text-bone"
            >
              Open {currentResume.label} PDF ↗
            </a>
          </div>

        ) : (

          <iframe
            key={selectedResume}
            title={`${currentResume.label} Resume`}
            src={`${currentResume.path}#view=FitH`}
            className="h-full w-full rounded-xl bg-white"
          />

        )}

      </motion.div>

    </motion.div>
  );
}
