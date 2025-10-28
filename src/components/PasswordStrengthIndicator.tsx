import {
  getPasswordStrength,
  getPasswordStrengthColor,
  getPasswordStrengthText,
} from '../utils/passwordValidation';

interface PasswordStrengthIndicatorProps {
  password: string;
  showRequirements?: boolean;
}

export default function PasswordStrengthIndicator({
  password,
  showRequirements = true,
}: PasswordStrengthIndicatorProps) {
  const strength = getPasswordStrength(password);
  const strengthColor = getPasswordStrengthColor(strength);
  const strengthText = getPasswordStrengthText(strength);

  if (!password) return null;

  return (
    <div className='mt-2 space-y-2'>
      {/* Barra de fortaleza */}
      <div className='flex items-center space-x-2'>
        <div className='flex-1 bg-gray-200 rounded-full h-2'>
          <div
            className={`h-2 rounded-full transition-all duration-300 ${strengthColor}`}
            style={{ width: `${strength}%` }}
          ></div>
        </div>
        <span
          className={`text-xs font-medium ${
            strength < 25
              ? 'text-red-600'
              : strength < 50
              ? 'text-orange-600'
              : strength < 75
              ? 'text-yellow-600'
              : 'text-green-600'
          }`}
        >
          {strengthText}
        </span>
      </div>

      {/* Lista de requisitos */}
      {showRequirements && (
        <div className='space-y-1'>
          <div
            className={`flex items-center space-x-2 text-xs ${
              password.length >= 8 ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                password.length >= 8 ? 'bg-green-500' : 'bg-gray-300'
              }`}
            ></div>
            <span>Al menos 8 caracteres</span>
          </div>

          <div
            className={`flex items-center space-x-2 text-xs ${
              /[A-Z]/.test(password) ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                /[A-Z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'
              }`}
            ></div>
            <span>Una letra mayúscula</span>
          </div>

          <div
            className={`flex items-center space-x-2 text-xs ${
              /[a-z]/.test(password) ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                /[a-z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'
              }`}
            ></div>
            <span>Una letra minúscula</span>
          </div>

          <div
            className={`flex items-center space-x-2 text-xs ${
              /\d/.test(password) ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                /\d/.test(password) ? 'bg-green-500' : 'bg-gray-300'
              }`}
            ></div>
            <span>Un número</span>
          </div>

          <div
            className={`flex items-center space-x-2 text-xs ${
              /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
                ? 'text-green-600'
                : 'text-gray-500'
            }`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
                  ? 'bg-green-500'
                  : 'bg-gray-300'
              }`}
            ></div>
            <span>Un carácter especial</span>
          </div>
        </div>
      )}
    </div>
  );
}
