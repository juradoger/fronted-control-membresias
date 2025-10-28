/**
 * Valida si una contraseña cumple con los requisitos de seguridad
 * @param password - La contraseña a validar
 * @returns Un objeto con isValid y los errores encontrados
 */
export const validatePassword = (password: string) => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Al menos 8 caracteres');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Al menos una letra mayúscula');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Al menos una letra minúscula');
  }

  if (!/\d/.test(password)) {
    errors.push('Al menos un número');
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Al menos un carácter especial');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Obtiene la fortaleza de la contraseña en porcentaje
 * @param password - La contraseña a evaluar
 * @returns Un número entre 0 y 100 representando la fortaleza
 */
export const getPasswordStrength = (password: string): number => {
  let strength = 0;

  if (password.length >= 8) strength += 25;
  if (/[A-Z]/.test(password)) strength += 25;
  if (/[a-z]/.test(password)) strength += 25;
  if (/\d/.test(password)) strength += 12.5;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 12.5;

  return Math.min(strength, 100);
};

/**
 * Obtiene el color correspondiente a la fortaleza de la contraseña
 * @param strength - La fortaleza de la contraseña (0-100)
 * @returns Una clase de Tailwind CSS para el color
 */
export const getPasswordStrengthColor = (strength: number): string => {
  if (strength < 25) return 'bg-red-500';
  if (strength < 50) return 'bg-orange-500';
  if (strength < 75) return 'bg-yellow-500';
  return 'bg-green-500';
};

/**
 * Obtiene el texto descriptivo de la fortaleza de la contraseña
 * @param strength - La fortaleza de la contraseña (0-100)
 * @returns Un texto descriptivo
 */
export const getPasswordStrengthText = (strength: number): string => {
  if (strength < 25) return 'Muy débil';
  if (strength < 50) return 'Débil';
  if (strength < 75) return 'Buena';
  return 'Fuerte';
};
