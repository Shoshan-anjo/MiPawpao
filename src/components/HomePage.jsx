import React from 'react';
import { motion } from 'framer-motion';
import { lockAnimations } from '../animations/lockAnimations';
import { COLORS } from '../styles/colors';
import styles from './HomePage.module.css';
import GifBackground from './GifBackground';

export const HomePage = () => {
  return (
    <div className={styles.wrapper}>
      <GifBackground />
      {/* Background Image Overlay */}
      <div className={styles.bgOverlay} />

      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className={styles.emojiHead}>🌹</span>
        
        <h1>Para Ti</h1>
        <p className={styles.subtitle}>Con todo mi amor</p>

        <div className={styles.divider} />

        <p className={styles.message}>
          He creado este pequeño espacio para recordarte cuánto te amo. 
          Cada rincón de este diseño, desde la suavidad de los colores hasta la luz que lo envuelve, 
          está inspirado en la paz y la alegría que me das cada día.
          <br /><br />
          Gracias por ser mi motivo para sonreír.
        </p>

        <div className={styles.buttonGroup}>
          <motion.button
            className={styles.btnPrimary}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => alert('¡Te amo! 💜')}
          >
            💌 Leer más
          </motion.button>
          
          <motion.button
            className={styles.btnSecondary}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              // Lluvia de pétalos minimalista
              for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                  const p = document.createElement('div');
                  p.innerHTML = '🌸';
                  p.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}vw;
                    top: -20px;
                    font-size: 1.2rem;
                    pointer-events: none;
                    animation: fall ${Math.random() * 2 + 3}s linear forwards;
                    z-index: 100;
                  `;
                  document.body.appendChild(p);
                  setTimeout(() => p.remove(), 5000);
                }, i * 200);
              }
            }}
          >
            🌸 Lluvia de Rosas
          </motion.button>
        </div>

        <footer className={styles.footer}>
          Tuyo por siempre ❤️
        </footer>
      </motion.div>

      <style>{`
        @keyframes fall {
          to { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
