import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import styles from './Lock.module.css';

export const SuccessOverlay = () => {
  const { phase, setPhase } = useLockValidation();
  const navigate = useNavigate();

  useEffect(() => {
    if (phase === 'entering') {
      const timer = setTimeout(() => {
        navigate('/loading');
      }, 4000); // Dar tiempo al zoom lento (3.5s) y al flash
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
        ¡Bienvenida! 💛<br />
        Te amo ❤️
      </div>
    </motion.div>
  );
};
