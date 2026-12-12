import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function WordReveal({
  text,
  className = '',
  highlightWord = '',
  highlightClassName = 'font-serif-italic font-normal text-[#C4B5FD]',
  delay = 0,
  stagger = 0.045,
  inView = false,
}) {
  const words = String(text || '').split(/\s+/).filter(Boolean);

  const containerProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.1 },
      }
    : {
        initial: 'hidden',
        animate: 'visible',
      };

  return (
    <motion.span
      {...containerProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '').toLowerCase();
        const isHighlight = highlightWord && clean === highlightWord.toLowerCase();
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <motion.span
              variants={{
                hidden: { y: '108%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className={`inline-block ${isHighlight ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}

export function TypewriterCycle({ phrases = [], className = '' }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(phrases[0]);
      return;
    }

    const current = phrases[phraseIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 48);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 28);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex, phrases]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayed}</span>
      <span className="ml-0.5 inline-block w-[2px] h-[1.1em] bg-[#7C3AED] animate-pulse" aria-hidden="true" />
    </span>
  );
}
