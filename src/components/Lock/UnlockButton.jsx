import React from 'react';
import { motion } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import styles from './Lock.module.css';

export const UnlockButton = ({ onClick }) => {
  const { phase } = useLockValidation();

  return (
    <motion.button
      className={styles.btnUnlock}
      onClick={onClick}
      variants={lockAnimations.buttonVariants}
      whileHover="hover"
      whileTap="tap"
      initial="normal"
      animate="normal"
      disabled={phase === 'validating' || phase === 'unlocked'}
    >
      {phase === 'validating' ? '⏳ Validando...' : '🔓 Desbloquear'}
    </motion.button>
  );
};
