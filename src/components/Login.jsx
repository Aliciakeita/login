import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import loginImg from '../assets/login-bg.jpg';
import logo from '../assets/keops travel.png';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from './Icons';
// Styles gérés en ligne

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation simple
    if (!email.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simuler une requête API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Appeler la fonction de connexion du contexte d'authentification
      login({ email }, 'dummy-token');
      
      // Vider les champs après la connexion
      setEmail('');
      setPassword('');
      // Rediriger après connexion réussie
      navigate('/dashboard');
    } catch (err) {
      setError('Échec de la connexion. Veuillez vérifier vos identifiants.');
      console.error('Erreur de connexion:', err);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row h-auto md:h-[600px] min-h-[500px]">
        {/* Left image section - Visible sur tous les écrans */}
        <div className="w-full md:w-[55%] lg:w-[60%] relative">
          <img
            src={loginImg}
            alt="Keops Travel Illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right form section - Pleine largeur sur mobile, réduite sur md+ */}
        <div className="w-full md:w-[45%] lg:w-[40%] flex-shrink-0 flex flex-col justify-center p-4 sm:p-6 md:p-8 text-gray-800">
          <div className="w-full max-w-[280px] mx-auto px-2 sm:px-0">
            <div className="text-center mb-4">
              <div className="flex justify-center">
                <img 
                  src={logo} 
                  alt="Keops Travel Logo" 
                  className="h-20 w-auto"
                />
              </div>
            </div>

            <div className="mb-6 sm:mb-8">
              <h1 className="text-base font-semibold text-gray-700">
                Connectez-vous à votre compte
                <span className="inline-block text-[10px] text-gray-400 font-normal mt-1">Content de te revoir ! Veuillez entrer vos coordonnées</span>
              </h1>
            </div>

            <form
              className="space-y-5"
              onSubmit={handleSubmit}
            >
              {/* Email */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-gray-700">Email</label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MailIcon className="h-3.5 w-3.5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '0.4rem 0.75rem 0.4rem 2rem',
                      fontSize: '0.75rem',
                      lineHeight: '1rem',
                      color: '#111827',
                      backgroundColor: '#ffffff',
                      border: '1px solid #d1d5db',
                      borderRadius: '0.375rem',
                      outline: 'none',
                      height: '2rem'
                    }}
                    required
                    onInvalid={(e) => e.target.setCustomValidity('')}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-gray-700">Mot de passe</label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockIcon className="h-3.5 w-3.5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '0.4rem 2rem 0.4rem 2rem',
                      fontSize: '0.75rem',
                      lineHeight: '1rem',
                      color: '#111827',
                      backgroundColor: '#ffffff',
                      border: '1px solid #d1d5db',
                      borderRadius: '0.375rem',
                      outline: 'none',
                      height: '2rem'
                    }}
                    required
                    onInvalid={(e) => e.target.setCustomValidity('')}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOffIcon className="h-3.5 w-3.5 text-gray-400" />
                    ) : (
                      <EyeIcon className="h-3.5 w-3.5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-red-500 text-sm text-center mt-2">
                  {error}
                </div>
              )}
              <div className="pt-2">
                <div className="flex items-center justify-end mb-4">
                  <button type="button" className="text-xs text-gray-500 hover:text-gray-700">Mot de passe oublié ?</button>
                </div>
                <div className="flex justify-center">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className={`w-3/4 py-2 text-xs font-normal text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none ${
                      isLoading ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isLoading ? 'Connexion...' : 'Connexion'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
