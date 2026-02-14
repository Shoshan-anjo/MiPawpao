import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import styles from './Lock.module.css';

export const ErrorMessage = () => {
  const { error, clearError } = useLockValidation();

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          className={styles.errorMessage}
          variants={lockAnimations.errorMessageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {error}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
