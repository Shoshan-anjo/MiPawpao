import React from 'react';
import { motion } from 'framer-motion';
import { lockAnimations } from '../animations/lockAnimations';
import styles from './BackgroundFlowers.module.css';

export const BackgroundFlowers = () => {
  const flowers = [
    { emoji: '💗', delay: 0, duration: 6 },
    { emoji: '🌹', delay: 1, duration: 7 },
    { emoji: '💕', delay: 2, duration: 5.5 },
    { emoji: '🌸', delay: 0.5, duration: 8 },
    { emoji: '💖', delay: 1.5, duration: 6.5 },
    { emoji: '✨', delay: 3, duration: 9 },
    { emoji: '💝', delay: 0.8, duration: 7.5 },
  ];

  return (
    <>
      {flowers.map((flower, index) => {
        const randomX = (Math.random() - 0.5) * 60;
        return (
          <motion.div
            key={index}
            className={styles.flower}
            style={{
              top: ['10%', '20%', '60%', '70%', '45%', '80%', '25%'][index],
              left: ['5%', undefined, '10%', undefined, '15%', '60%', '8%'][index],
              right: [undefined, '8%', undefined, '5%', '15%', undefined, '12%'][index],
            }}
            animate={{
              y: [-100, 100, -100],
              x: [0, randomX, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            initial={{ y: 0, opacity: 0 }}
            transition={{
              delay: flower.delay,
              duration: flower.duration,
              ease: 'easeInOut',
              repeat: Infinity
            }}
          >
            {flower.emoji}
          </motion.div>
        );
      })}
    </>
  );
};
