import React from 'react';
import { motion } from 'framer-motion';
import styles from './DecorativeFlowers.module.css';

export const DecorativeFlowers = () => {
  const flowers = [
    { id: 1, x: '10%', bottom: '0%', color: '#d978e8', delay: 0 },
    { id: 2, x: '25%', bottom: '0%', color: '#f4b8d4', delay: 0.3 },
    { id: 3, x: '40%', bottom: '0%', color: '#d978e8', delay: 0.6 },
    { id: 4, x: '55%', bottom: '0%', color: '#f4b8d4', delay: 0.9 },
    { id: 5, x: '70%', bottom: '0%', color: '#d978e8', delay: 1.2 },
    { id: 6, x: '85%', bottom: '0%', color: '#f4b8d4', delay: 1.5 },
  ];

  const Flower = ({ color, delay }) => (
    <motion.svg
      width="80"
      height="120"
      viewBox="0 0 80 120"
      style={{ overflow: 'visible' }}
      animate={{ y: [200, 0] }}
      transition={{ duration: 3, delay, ease: 'easeOut' }}
    >
      {/* Tallo */}
      <line x1="40" y1="120" x2="40" y2="40" stroke="#2d5a2d" strokeWidth="3" />

      {/* Hojas */}
      <path
        d="M 40 90 Q 30 80 25 70"
        stroke="#3d7a3d"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 40 70 Q 55 60 60 50"
        stroke="#3d7a3d"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Pétalos exteriores */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * 72 * Math.PI) / 180;
        const x1 = 40 + 15 * Math.cos(angle);
        const y1 = 40 + 15 * Math.sin(angle);
        const x2 = 40 + 28 * Math.cos(angle);
        const y2 = 40 + 28 * Math.sin(angle);

        return (
          <ellipse
            key={`petal-${i}`}
            cx={x2}
            cy={y2}
            rx="8"
            ry="12"
            fill={color}
            opacity="0.8"
            transform={`rotate(${(i * 72) % 360} ${x2} ${y2})`}
            style={{
              filter: `drop-shadow(0 0 5px ${color})`,
            }}
          />
        );
      })}

      {/* Centro de la flor */}
      <circle cx="40" cy="40" r="8" fill="#fff9e6" />
      <circle
        cx="40"
        cy="40"
        r="6"
        fill="#ffd700"
        style={{
          filter: 'drop-shadow(0 0 3px rgba(255, 215, 0, 0.8))',
        }}
      />
    </motion.svg>
  );

  return (
    <div className={styles.decorativeFlowersContainer}>
      {flowers.map((flower) => {
        const randomDrift = (Math.random() - 0.5) * 40;
        return (
          <motion.div
            key={flower.id}
            className={styles.flowerWrapper}
            style={{
              left: flower.x,
              bottom: flower.bottom,
            }}
            animate={{
              rotate: [0, 5, -5, 0],
              opacity: [0.7, 1, 0.9, 0.8],
              x: [0, randomDrift, randomDrift * 0.5, 0],
            }}
            transition={{
              duration: 4,
              delay: flower.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Flower color={flower.color} delay={flower.delay} />
          </motion.div>
        );
      })}
    </div>
  );
};
