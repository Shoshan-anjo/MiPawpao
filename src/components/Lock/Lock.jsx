import React from 'react';
import { motion } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import { LockShackle } from './LockShackle';
import { LockBody } from './LockBody';
import { ErrorMessage } from './ErrorMessage';
import { ParticleEffect } from './ParticleEffect';
import { COLORS, GRADIENTS } from '../../styles/colors';
import styles from './Lock.module.css';

export const Lock = () => {
  const { phase, validatePassword } = useLockValidation();

  const handleUnlock = () => {
    validatePassword();
  };

  return (
    <div
      style={{
        background: GRADIENTS.background,
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <motion.div
        style={{
          position: 'relative',
          width: 350,
          height: 420,
        }}
        variants={lockAnimations.containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Arco del candado */}
        <LockShackle />

        {/* Cuerpo del candado */}
        <LockBody onValidate={handleUnlock} />

        {/* Mensaje de error */}
        <ErrorMessage />

        {/* Partículas de éxito */}
        <ParticleEffect
          trigger={phase === 'unlocked'}
          colors={[COLORS.purpleMain, COLORS.pinkMain, COLORS.white]}
        />

        {/* Texto informativo */}
        <div
          style={{
            position: 'absolute',
            bottom: -90,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            color: '#4c1d95',
            fontSize: '0.95rem',
            lineHeight: '1.6',
            width: '100%',
            whiteSpace: 'nowrap',
          }}
        >
          <p>💕 Abre mi corazón con tu fecha especial</p>
          <p
            style={{
              color: '#a855f7',
              fontWeight: 'bold',
              marginTop: 10,
            }}
          >
            ✨ 05/08/2023
          </p>
        </div>
      </motion.div>
    </div>
  );
};
