// Paleta de colores "Minimalist Romantic"
export const COLORS = {
  // Morados Pastel (Protagonistas)
  purpleLight: '#f3e8ff',
  purpleMain: '#d8b4fe',
  purpleDark: '#a855f7',
  
  // Rosas Pastel (Acentos)
  pinkLight: '#fdf2f8',
  pinkMain: '#fbcfe8',
  pinkDark: '#f472b6',

  // Semántica y Base
  white: '#ffffff',
  text: '#1e1b4b', // Indigo muy oscuro para legibilidad premium
  textLight: '#4c1d95',
  glass: 'rgba(255, 255, 255, 0.4)',
  glassBorder: 'rgba(255, 255, 255, 0.5)',
  
  error: '#fb7185',
  success: '#34d399',

  // Aliases para compatibilidad simplificada
  purple: '#d8b4fe',
  darkPurple: '#a855f7',
  rose: '#f472b6',
  coral: '#fbcfe8',
  softPink: '#fdf2f8',
};

export const GRADIENTS = {
  background: 'linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 100%)',
  glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.2))',
  button: 'linear-gradient(135deg, #a855f7, #f472b6)',
  lockBody: 'linear-gradient(135deg, #d8b4fe, #fbcfe8)',
};

export const GLOWS = {
  purple: '0 0 20px rgba(168, 85, 247, 0.4)',
  pink: '0 0 20px rgba(244, 114, 182, 0.4)',
  intense: '0 0 30px rgba(168, 85, 247, 0.6)',
  error: '0 0 15px rgba(251, 113, 133, 0.7)',
  success: '0 0 20px rgba(52, 211, 153, 0.8)',
};

export const SHADOWS = {
  glass: '0 8px 32px 0 rgba(168, 85, 247, 0.1)',
  premium: '0 20px 50px rgba(0, 0, 0, 0.1)',
};
