import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import styles from './Lock.module.css';

export const SuccessOverlay = () => {
  const { phase } = useLockValidation();
  const navigate = useNavigate();

  useEffect(() => {
    if (phase === 'unlocked') {
      const timer = setTimeout(() => {
        navigate('/home');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [phase, navigate]);

  return (
    <motion.div
      className={styles.successOverlay}
      variants={lockAnimations.successOverlayVariants}
      initial="hidden"
      animate={phase === 'unlocked' ? 'visible' : 'hidden'}
    >
      <motion.div
        className={styles.successIcon}
        variants={lockAnimations.successIconVariants}
        initial="hidden"
        animate={phase === 'unlocked' ? 'visible' : 'hidden'}
      >
        🔓
      </motion.div>
      <div className={styles.successText}>
        ¡Bienvenido/a! 💛<br />
        Te amo ❤️
      </div>
    </motion.div>
  );
};
