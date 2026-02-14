import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './LoadingScreen.module.css';

export const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 7000; // 7 segundos de carga para más anticipación
    const interval = 40;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    const navTimer = setTimeout(() => {
      navigate('/home');
    }, duration + 500);

    return () => {
      clearInterval(timer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div className={styles.loadingContainer}>
      <div className={styles.overlay} />
      
      <motion.div 
        className={styles.gifContainer}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img 
          src="https://media.giphy.com/media/qFmdpUKAFZ6rMobzzu/giphy.gif" 
          alt="Loading..." 
          className={styles.gif}
        />
      </motion.div>

      <div className={styles.loadingWrapper}>
        <motion.span 
          className={styles.loadingLabel}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Cargando tu sorpresa...
        </motion.span>
        
        <div className={styles.progressBarContainer}>
          <motion.div 
            className={styles.progressBar} 
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        
        <span className={styles.percentage}>{Math.round(progress)}%</span>
      </div>
    </div>
  );
};
