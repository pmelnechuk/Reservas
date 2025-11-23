import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { CloseIcon, SpinnerIcon } from './icons/Icons';

type AuthView = 'login' | 'register' | 'verify' | 'forgotPassword';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: AuthView;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialView = 'login' }) => {
  const [view, setView] = useState<AuthView>(initialView);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, register, user, resetPassword, logout, setRegisteringFlag, clearRegisteringFlag } = useAuth();

  React.useEffect(() => {
    // This effect handles the case where an already logged-in but unverified user opens the modal
    if (isOpen && user && !user.isVerified) {
      setView('verify');
    } else if (user && user.isVerified) {
      // If user becomes verified while modal is open, close it
      onClose();
    }
  }, [user, isOpen, onClose]);
  
  React.useEffect(() => {
    if (isOpen) {
        setView(initialView);
        setError('');
        setMessage('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setName('');
        setPhone('');
    }
  }, [isOpen, initialView]);

  if (!isOpen) return null;
  
  const translateAuthError = (error: Error | null): string => {
      if (!error) return '';
      const message = error.message.toLowerCase();
      if (message.includes('user already registered')) {
          return 'Este correo electrónico ya está registrado. Intenta iniciar sesión.';
      }
      if (message.includes('invalid login credentials')) {
          return 'Credenciales inválidas. Por favor, verifica tu email y contraseña.';
      }
      if (message.includes('email not confirmed')) {
          return 'Debes confirmar tu correo electrónico para poder iniciar sesión. Revisa tu bandeja de entrada.';
      }
      if (message.includes('password should be at least 6 characters')) {
          return 'La contraseña debe tener al menos 6 caracteres.';
      }
      return 'Ocurrió un error inesperado. Por favor, inténtalo de nuevo.';
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');
    const { error } = await login(email, password);
    if (error) {
      setError(translateAuthError(error));
    } else {
      onClose();
    }
    setIsLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
        setError('Las contraseñas no coinciden.');
        return;
    }
    
    // Validation: starts with +, followed by exactly 12 digits, no spaces.
    const phoneRegex = /^\+\d{12}$/;
    if (!phoneRegex.test(phone)) {
        setError('Formato de teléfono inválido. Debe empezar con + seguido de exactamente 12 dígitos sin espacios (ej: +543764123456).');
        return;
    }

    setIsLoading(true);
    setError('');
    setMessage('');
    
    setRegisteringFlag(); // Set flag to prevent auth state flicker
    try {
        const { error } = await register(email, password, name, phone);
        if (error) {
          setError(translateAuthError(error));
        } else {
            await logout(); // Sign out immediately after registration
            setMessage('¡Registro exitoso! Revisa tu correo para verificar la cuenta y luego podrás iniciar sesión.');
            setView('login'); // Switch to login view to show the message
            setPassword('');
            setConfirmPassword('');
        }
    } finally {
        clearRegisteringFlag(); // Always clear the flag
        setIsLoading(false);
    }
  };
  
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');
    const { error } = await resetPassword(email);
    if (error) {
        setError(error.message || 'No se pudo enviar el enlace.');
    } else {
        setMessage('Se ha enviado un enlace de recuperación a tu correo.');
    }
    setIsLoading(false);
  }
  
  const renderContent = () => {
    switch (view) {
      case 'verify':
        return (
          <div>
            <h3 className="text-xl font-bold text-brand-green mb-4">Verifica tu correo</h3>
            <p className="text-gray-600 mb-6">Te hemos enviado un enlace de verificación a <strong>{user?.email}</strong>. Por favor, revisa tu bandeja de entrada y spam para completar tu registro.</p>
            <button
                onClick={onClose}
                className="w-full bg-brand-turquoise text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                Entendido
            </button>
          </div>
        );
      case 'forgotPassword':
         return (
          <div>
            <h3 className="text-xl font-bold text-brand-green mb-4">Recuperar Contraseña</h3>
            <p className="text-gray-600 mb-6">Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña.</p>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            {message && <p className="text-green-600 text-sm mb-4">{message}</p>}
            <form onSubmit={handlePasswordReset}>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <button type="submit" disabled={isLoading} className="w-full bg-brand-turquoise text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors flex items-center justify-center">
                {isLoading ? <SpinnerIcon className="w-5 h-5" /> : 'Enviar enlace'}
              </button>
            </form>
             <button onClick={() => setView('login')} className="text-sm text-brand-turquoise mt-4 text-center w-full">Volver a inicio de sesión</button>
          </div>
        );
      case 'register':
        return (
          <div>
            <h3 className="text-xl font-bold text-brand-green mb-4">Crear Cuenta</h3>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <form onSubmit={handleRegister}>
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Nombre completo" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="Número de teléfono (+543764123456)" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Contraseña" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder="Confirmar Contraseña" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <button type="submit" disabled={isLoading} className="w-full bg-brand-turquoise text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors flex justify-center items-center">
                {isLoading ? <SpinnerIcon className="w-5 h-5" /> : 'Registrarme'}
              </button>
            </form>
            <p className="text-sm text-center mt-4">¿Ya tienes cuenta? <button onClick={() => setView('login')} className="text-brand-turquoise font-semibold">Inicia sesión</button></p>
          </div>
        );
      case 'login':
      default:
        return (
          <div>
            <h3 className="text-xl font-bold text-brand-green mb-4">Iniciar Sesión</h3>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            {message && <p className="text-green-600 text-sm mb-4">{message}</p>}
            <form onSubmit={handleLogin}>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Contraseña" className="w-full p-2 border border-gray-300 rounded-md mb-4 bg-white text-brand-dark" required />
              <button type="submit" disabled={isLoading} className="w-full bg-brand-turquoise text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors flex justify-center items-center">
                 {isLoading ? <SpinnerIcon className="w-5 h-5" /> : 'Ingresar'}
              </button>
            </form>
            <div className="flex justify-between items-center mt-4 text-sm">
                <p>¿No tienes cuenta? <button onClick={() => setView('register')} className="text-brand-turquoise font-semibold">Regístrate</button></p>
                <button onClick={() => setView('forgotPassword')} className="text-gray-500 hover:text-brand-turquoise">Olvidé mi contraseña</button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-white rounded-lg shadow-2xl p-8 m-4 w-full max-w-md relative transform transition-all duration-300 scale-100">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          <CloseIcon className="w-6 h-6" />
        </button>
        {renderContent()}
      </div>
    </div>
  );
};