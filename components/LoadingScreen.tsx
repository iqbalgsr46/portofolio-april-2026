'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from '@/components/ui/CountUp';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    // Lock scroll when loading
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  const handleEnd = () => {
    // Wait for 0.7s after reaching 100 before starting fade-out
    setTimeout(() => {
      setHasEnded(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 800); // Duration of fade-out
    }, 700);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#05050A]"
        >
          <div className="relative">
            <CountUp
              from={0}
              to={100}
              duration={2.5}
              onEnd={handleEnd}
              className="text-8xl md:text-9xl font-black tracking-tighter select-none"
              style={{
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)',
                color: 'transparent',
              }}
            />
            {/* Percentage Indicator */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              className="absolute -right-12 top-0 text-2xl font-bold text-white/50"
            >
              %
            </motion.span>
          </div>

          {/* Optional: Progress Bar at the bottom */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.5, ease: 'linear' }}
            style={{ originX: 0 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
