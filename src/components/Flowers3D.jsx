import React from 'react';
import { motion } from 'framer-motion';
import styles from './Flowers3D.module.css';

export const Flowers3D = () => {
  const flowers3D = [
    { emoji: '🌹', x: '8%', y: '10%', size: 'large' },
    { emoji: '💐', x: '85%', y: '12%', size: 'xlarge' },
    { emoji: '🌸', x: '12%', y: '75%', size: 'large' },
    { emoji: '💮', x: '88%', y: '65%', size: 'large' },
    { emoji: '🌼', x: '5%', y: '42%', size: 'xlarge' },
    { emoji: '🌺', x: '92%', y: '82%', size: 'large' },
    { emoji: '💗', x: '15%', y: '25%', size: 'xlarge' },
    { emoji: '💕', x: '78%', y: '38%', size: 'large' },
  ];

  return (
    <div className={styles.flowers3DContainer}>
      {flowers3D.map((flower, index) => {
        const randomOffsetX = (Math.random() - 0.5) * 50;
        const randomOffsetY = (Math.random() - 0.5) * 80;
        const randomDuration = 4 + Math.random() * 3;

        return (
          <motion.div
            key={index}
            className={`${styles.flower3D} ${styles[flower.size]}`}
            style={{
              left: flower.x,
              top: flower.y,
            }}
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
              rotateZ: [0, 360],
              x: [0, randomOffsetX, randomOffsetX * 0.5, 0],
              y: [0, randomOffsetY, randomOffsetY * 0.5, 0],
            }}
            transition={{
              rotateX: { duration: 3 + index * 0.1, repeat: Infinity, ease: 'linear' },
              rotateY: { duration: 3.5 + index * 0.12, repeat: Infinity, ease: 'linear' },
              rotateZ: { duration: 4 + index * 0.1, repeat: Infinity, ease: 'linear' },
              x: { duration: randomDuration, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: randomDuration + 1, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <div className={styles.flower3DInner}>
              {flower.emoji}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

