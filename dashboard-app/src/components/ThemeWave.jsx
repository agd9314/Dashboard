import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

const ThemeWave = () => {
  const { isAnimating, targetTheme, waveOrigin } = useDashboard();

  return (
    <AnimatePresence>
      {isAnimating && targetTheme && (
        <motion.div
          initial={{ clipPath: `circle(0% at ${waveOrigin.x} ${waveOrigin.y})` }}
          animate={{ clipPath: `circle(150% at ${waveOrigin.x} ${waveOrigin.y})` }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className={`fixed inset-0 z-0 pointer-events-none ${
            targetTheme === 'dark' ? 'bg-slate-900' : 'bg-white'
          }`}
        />
      )}
    </AnimatePresence>
  );
};

export default ThemeWave;
