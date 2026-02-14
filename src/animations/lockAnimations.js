// Animaciones para Framer Motion

export const lockAnimations = {
  // Entrada de la página
  containerVariants: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  },

  // Contenedor principal del candado
  lockContainerVariants: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.68, -0.55, 0.265, 1.55], // cubic-bezier bounce
      },
    },
  },

  // Cuerpo del candado
  lockBodyVariants: {
    locked: {
      scaleY: 1,
      opacity: 1,
      transition: { duration: 0.3 },
    },
    unlocked: {
      scaleY: 0.95,
      opacity: 0.7,
      transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] },
    },
  },

  // Arco (shackle)
  shackleVariants: {
    locked: {
      rotateZ: 0,
      translateY: 0,
      borderColor: 'rgba(180, 100, 220, 1)',
      transition: { duration: 0.3 },
    },
    bounce: {
      translateY: [-5, 0],
      transition: {
        duration: 2,
        ease: 'easeInOut',
        repeat: Infinity,
      },
    },
    unlocked: {
      rotateZ: 45,
      translateY: -20,
      borderColor: 'transparent',
      transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] },
    },
  },

  // Inputs
  inputVariants: {
    normal: {
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.7)',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    focused: {
      scale: 1.08,
      borderColor: 'rgba(255, 255, 255, 1)',
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      boxShadow: '0 0 15px rgba(255, 255, 255, 0.5)',
    },
    error: {
      scale: 1.05,
      borderColor: 'rgba(255, 107, 107, 1)',
      backgroundColor: 'rgba(255, 107, 107, 0.1)',
      boxShadow: '0 0 15px rgba(255, 107, 107, 0.4)',
    },
  },

  // Shake animation (error)
  shakeVariants: {
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
  },

  // Botón
  buttonVariants: {
    normal: {
      scale: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    hover: {
      scale: 1.05,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      boxShadow: '0 5px 15px rgba(255, 255, 255, 0.3)',
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.98,
    },
  },

  // Overlay de éxito
  successOverlayVariants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeInOut' },
    },
  },

  // Ícono de éxito
  successIconVariants: {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: [0.68, -0.55, 0.265, 1.55],
      },
    },
  },

  // Mensaje de error
  errorMessageVariants: {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.3, ease: 'easeIn' },
    },
  },

  // Glow pulsante
  glowVariants: {
    pulse: {
      boxShadow: [
        '0 0 15px rgba(180, 100, 220, 0.4)',
        '0 0 30px rgba(180, 100, 220, 0.7)',
        '0 0 15px rgba(180, 100, 220, 0.4)',
      ],
      transition: {
        duration: 2,
        ease: 'easeInOut',
        repeat: Infinity,
      },
    },
  },

  // Flores de fondo
  flowerVariants: {
    float: {
      y: [-20, 0, -15],
      rotate: [0, 180, 360],
      transition: {
        duration: 6,
        ease: 'easeInOut',
        repeat: Infinity,
      },
    },
  },
};

export const animationTiming = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.6,
  verySlow: 1,
};
