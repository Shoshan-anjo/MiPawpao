import React from 'react';
import { motion } from 'framer-motion';
import { GLOWS } from '../../styles/colors';

export const GlowEffect = ({ phase }) => {
  const getGlowColor = () => {
    if (phase === 'error') return GLOWS.error;
    if (phase === 'unlocked') return GLOWS.success;
    return GLOWS.intense;
  };

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        borderRadius: 'inherit',
      }}
      animate={{
        boxShadow: [
          getGlowColor(),
          `0 0 30px ${phase === 'error' ? 'rgba(251, 113, 133, 0.7)' : phase === 'unlocked' ? 'rgba(52, 211, 153, 0.8)' : 'rgba(168, 85, 247, 0.7)'}`,
          getGlowColor(),
        ],
      }}
      transition={{
        duration: phase === 'error' ? 1 : 2.5,
        ease: 'easeInOut',
        repeat: phase === 'unlocked' ? 3 : Infinity,
      }}
    />
  );
};
