import React from 'react';
import { motion } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import { InputFields } from './InputFields';
import { UnlockButton } from './UnlockButton';
import { SuccessOverlay } from './SuccessOverlay';
import { GlowEffect } from './GlowEffect';
import styles from './Lock.module.css';

export const LockBody = ({ onValidate }) => {
  const { phase } = useLockValidation();

  return (
    <motion.div
      className={styles.lockBody}
      variants={lockAnimations.lockBodyVariants}
      animate={phase === 'unlocked' ? 'unlocked' : 'locked'}
      transition={{ duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] }}
    >
      <GlowEffect phase={phase} />

      <div className={styles.inputGroupContainer}>
        <InputFields onValidate={onValidate} />
      </div>

      <SuccessOverlay />
    </motion.div>
  );
};
