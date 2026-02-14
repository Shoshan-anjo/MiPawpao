import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLockValidation } from '../../hooks/useLockValidation';
import { lockAnimations } from '../../animations/lockAnimations';
import { COLORS, GRADIENTS } from '../../styles/colors';
import { InputFields } from '../Lock/InputFields';
import { ErrorMessage } from '../Lock/ErrorMessage';
import { ParticleEffect } from '../Lock/ParticleEffect';
import { SuccessOverlay } from '../Lock/SuccessOverlay';
import styles from './Chest.module.css';

export const Chest = () => {
  const { phase, validatePassword, setPhase } = useLockValidation();
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tracking
  const springX = useSpring(mouseX, { stiffness: 150, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 30 });

  // Transforms for rotation based on mouse
  const rotateX = useTransform(springY, [-200, 200], [25, 5]);
  const rotateY = useTransform(springX, [-200, 200], [-35, -5]);

  const handleMouseMove = (e) => {
    if (phase !== 'locked') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleUnlock = () => {
    validatePassword();
  };

  // Sparkles que nacen desde los bordes del Vault
  const sparkles = (phase === 'locked' || phase === 'unlocked' || phase === 'entering') ? [...Array(20)].map((_, i) => ({
    id: `sparkle-${i}`,
    delay: i * 0.2,
    x: (Math.random() - 0.5) * 320, // Ancho del Vault
    y: (Math.random() - 0.5) * 320  // Alto del Vault
  })) : [];

  const confettiItems = [...Array(12)].map((_, i) => ({
    id: `confetti-${i}`,
    delay: 0.4 + i * 0.06,
    emoji: ['💕', '✨', '💖', '🌹', '💗', '💝', '🎀', '💞', '🌸', '💘', '💍', '🧸'][i % 8]
  }));

  // Effect to handle the cinematic transition
  useEffect(() => {
    if (phase === 'unlocked') {
      const timer = setTimeout(() => {
        setPhase('entering');
      }, 2500); // Slower delay to appreciate the lid opening
      return () => clearTimeout(timer);
    }
  }, [phase, setPhase]);

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        padding: '20px',
        overflow: 'hidden',
        background: phase === 'entering' ? '#000' : 'transparent',
        transition: 'background 1.5s ease-in'
      }}
    >
      {/* Cinematic Flash Overlay */}
      <motion.div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'white',
          zIndex: 2000,
          pointerEvents: 'none',
        }}
        initial={{ opacity: 0 }}
        animate={phase === 'entering' ? { opacity: [0, 0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 1, times: [0, 0.4, 0.8, 1] }} 
      />

      <motion.div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 400,
          perspective: '1200px',
        }}
        animate={phase === 'entering' ? { 
          scale: 60,
          z: 1500,
          opacity: [1, 1, 0],
          y: 150,
          rotateX: -10,
        } : { 
          scale: 1,
          z: 0,
          opacity: 1,
          y: 0,
          rotateX: 0
        }}
        transition={{ 
          duration: 3.5, // Much slower and fluid
          ease: "easeInOut", // Smoother trajectory
        }}
      >
        {/* Vault Container */}
        <div 
          className={styles.giftVault}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={() => setIsHovered(true)}
        >
          <div className={`${styles.vaultCorner} ${styles.vTopLeft}`} />
          <div className={`${styles.vaultCorner} ${styles.vTopRight}`} />
          <div className={`${styles.vaultCorner} ${styles.vBottomLeft}`} />
          <div className={`${styles.vaultCorner} ${styles.vBottomRight}`} />

          <motion.div className={styles.giftContainer}>
            {/* Contenedor de la caja con rotación propia */}
            <motion.div
              className={styles.giftBox}
              animate={{
                rotateX: phase === 'locked' ? rotateX.get() : -30,
                rotateY: phase === 'locked' ? rotateY.get() : 15,
                y: (phase === 'unlocked' || phase === 'entering') 
                  ? [0, -40, 0] // Jump effect
                  : phase === 'locked' 
                  ? [0, -10, 0] // Floating
                  : 0,
                x: phase === 'error' ? [0, -5, 5, -5, 5, 0] : 0, 
                scale: isHovered && phase === 'locked' ? 1.05 : 1,
              }}
              style={{
                rotateX: phase === 'locked' ? rotateX : -30,
                rotateY: phase === 'locked' ? rotateY : 15,
              }}
              transition={{ 
                y: (phase === 'unlocked' || phase === 'entering')
                  ? { duration: 0.6, ease: "easeOut" }
                  : { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 0.4 },
                scale: { duration: 0.3 }
              }}
            >
              {/* Caras de la caja (Cuerpos) */}
              <div className={styles.boxFace}>
                <div className={styles.ribbonVertical} />
              </div>
              <div className={styles.boxBack} />
              <div className={styles.boxSideLeft}>
                <div className={styles.ribbonDepth} />
              </div>
              <div className={styles.boxSideRight}>
                <div className={styles.ribbonDepth} />
              </div>
              <div className={styles.boxBottom}>
                <div className={styles.ribbonVertical} />
              </div>

              {/* Tapa de la caja animate-unlocked */}
              <motion.div
                className={styles.boxLid}
                animate={(phase === 'unlocked' || phase === 'entering') ? { 
                  rotateX: -110, 
                  y: -65,
                  z: 40,
                  opacity: 0.1 
                } : { 
                  rotateX: 90, 
                  y: 0, 
                  z: 0,
                  opacity: 1 
                }}
                transition={{ duration: 2, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className={styles.ribbonVertical} />
                
                <div className={styles.lidLipFront} />
                <div className={styles.lidLipBack} />
                <div className={styles.lidLipLeft} />
                <div className={styles.lidLipRight} />
              </motion.div>

              {/* Moño superior */}
              <motion.div
                className={styles.bowCenter}
                animate={
                  (phase === 'unlocked' || phase === 'entering')
                    ? { y: -80, scale: 0, opacity: 0 } 
                    : (phase === 'locked' && isHovered) 
                    ? { scale: 1.15, opacity: 1, y: 0 } 
                    : { scale: 1, opacity: 1, y: 0 }
                }
                style={{ 
                  transform: 'translate(-50%, -50%) translateZ(67px)',
                  left: '50%',
                  top: '50%'
                }}
              >
                <div className={styles.bowLeft} />
                <div className={styles.bowRight} />
                <div className={styles.magicalHeart}>❤️</div>
                <div className={styles.magicalJewel} />
              </motion.div>

              {/* Sparkles Ambientales */}
              {sparkles.map((s) => (
                <motion.div
                  key={s.id}
                  className={styles.sparkle}
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0, 0.8, 0],
                    scale: [0.5, 1, 0.5],
                    x: s.x,
                    y: s.y
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: s.delay
                  }}
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                >
                  ✨
                </motion.div>
              ))}

              {/* Confetti Explosion */}
              {confettiItems.map((c) => (
                <motion.div
                  key={c.id}
                  className={styles.confetti}
                  style={{ left: '50%', top: '50%' }}
                  animate={(phase === 'unlocked' || phase === 'entering') ? {
                    x: (Math.random() - 0.5) * 350,
                    y: -250 - Math.random() * 150,
                    rotate: Math.random() * 720,
                    opacity: [1, 1, 0],
                    scale: [1, 1.2, 0.5]
                  } : { x: 0, y: 0, opacity: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: c.delay,
                    ease: 'easeOut',
                  }}
                >
                  {c.emoji}
                </motion.div>
              ))}
            </motion.div>

            {/* Brillo de la caja */}
            <motion.div
              className={styles.giftGlow}
              animate={
                phase === 'error'
                  ? { boxShadow: [`0 0 20px ${COLORS.error}`, `0 0 40px ${COLORS.error}`, `0 0 20px ${COLORS.error}`] }
                  : (phase === 'unlocked' || phase === 'entering')
                  ? { 
                      boxShadow: `0 0 150px rgba(255, 255, 255, 0.8)`,
                      backgroundColor: 'rgba(255, 255, 255, 0.4)' 
                    }
                  : { boxShadow: isHovered ? `0 0 70px rgba(168, 85, 247, 0.4)` : `0 0 40px rgba(168, 85, 247, 0.15)` }
              }
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Overlay de éxito */}
            {(phase === 'unlocked' || phase === 'entering') && <SuccessOverlay />}
          </motion.div>
        </div>

        {/* Sección de Contraseña */}
        <motion.div
          className={styles.inputSection}
          animate={(phase === 'unlocked' || phase === 'entering') ? { opacity: 0, scale: 0.8, y: 50 } : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.decorativeFrame} />
          <span className={`${styles.cornerIcon} ${styles.topLeft}`}>✨</span>
          <span className={`${styles.cornerIcon} ${styles.topRight}`}>💖</span>
          <span className={`${styles.cornerIcon} ${styles.bottomLeft}`}>💖</span>
          <span className={`${styles.cornerIcon} ${styles.bottomRight}`}>✨</span>
          
          <p className={styles.inputLabel}>🎁 Ingresa la fecha especial para abrir:</p>
          <InputFields onValidate={handleUnlock} />
          <ErrorMessage />
        </motion.div>

        {/* Mensaje de éxito secundario */}
        <motion.div
          className={styles.successMessage}
          animate={phase === 'unlocked' ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p>¡Tu sorpresa está lista! 🎉💜</p>
        </motion.div>

        {/* Efecto de partículas finales */}
        <ParticleEffect
          trigger={phase === 'unlocked'}
          colors={[COLORS.purpleMain, COLORS.pinkMain, COLORS.white, COLORS.pinkDark]}
        />
      </motion.div>
    </div>
  );
};
