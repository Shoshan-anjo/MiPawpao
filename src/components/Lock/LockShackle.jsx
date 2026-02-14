import React from 'react';
import { motion } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import { COLORS } from '../../styles/colors';
import styles from './Lock.module.css';

export const LockShackle = () => {
  const { phase } = useLockValidation();

  return (
    <motion.div
      className={styles.lockShackle}
      variants={lockAnimations.shackleVariants}
      initial="locked"
      animate={phase === 'unlocked' ? 'unlocked' : 'bounce'}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 10,
      }}
    />
  );
};
