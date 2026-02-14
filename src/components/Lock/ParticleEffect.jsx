import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { COLORS } from '../../styles/colors';

const heart = confetti.shapeFromText({
  text: '♥',
  scalar: 1.5,
});

export const ParticleEffect = ({ trigger }) => {
  useEffect(() => {
    if (trigger) {
      const common = {
        particleCount: 80,
        spread: 360,
        startVelocity: 30,
        scalar: 1,
        decay: 0.92,
        gravity: 1,
        origin: { y: 0.6 },
        colors: [COLORS.purpleMain, COLORS.pinkMain, COLORS.white, COLORS.pinkDark],
        shapes: [heart],
      };

      confetti({
        ...common,
        particleCount: 50,
        spread: 20,
        angle: 60,
        gravity: 0.8,
      });

      confetti({
        ...common,
        particleCount: 50,
        spread: 20,
        angle: 120,
        gravity: 0.8,
      });

      confetti({
        ...common,
        particleCount: 50,
        spread: 360,
        scalar: 1.2,
        gravity: 0.5,
        angle: 90,
      });
    }
  }, [trigger]);

  return null;
};
