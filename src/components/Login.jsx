import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import loginImg from '../assets/loginimage.png.jpg';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from './Icons';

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
    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simuler une requête API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Appeler la fonction de connexion du contexte d'authentification
      login({ email }, 'dummy-token');
      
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
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-3 sm:p-4">
      <div className="w-full max-w-4xl bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
        {/* Left image section - plus large */}
        <div className="lg:w-1/2 xl:w-3/5 relative h-48 sm:h-64 md:h-80 lg:h-auto">
          <img
            src={loginImg}
            alt="Keops Travel Illustration"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right form section - plus étroite */}
        <div className="lg:w-1/2 xl:w-2/5 flex items-center justify-center p-4 sm:p-6 md:p-8 text-gray-800">
          <div className="w-full max-w-xs sm:max-w-sm mx-auto">
            <div className="mb-4 sm:mb-6">
              <div className="text-2xl font-bold">
                <span className="text-blue-600">KEOPS</span>
                <span className="text-gray-800">TRAVEL</span>
              </div>
            </div>

            <div className="mb-6 sm:mb-8">
              <h1 className="text-base sm:text-lg font-semibold text-gray-800">
                Connectez-vous à votre compte
                <span className="block text-xs text-gray-500 mt-1 font-normal">Content de te revoir ! Veuillez entrer vos coordonnées</span>
              </h1>
            </div>

            <form
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              {/* Email */}
              <div className="mb-1">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <MailIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-blue-100 bg-blue-50 text-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-1">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <LockIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2 text-sm rounded-lg border border-blue-100 bg-blue-50 text-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? (
                        <EyeOffIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      ) : (
                        <EyeIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="text-right mt-2">
                  <button type="button" className="text-sm text-blue-600 hover:underline">Mot de passe oublié</button>
                </div>
              </div>

              {error && (
                <div className="text-red-500 text-sm text-center mt-2">
                  {error}
                </div>
              )}
              <div className="pt-3">
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className={`w-full sm:w-auto px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg mx-auto block ${
                    isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:bg-blue-700'
                  }`}
                >
                  {isLoading ? 'Connexion...' : 'Connexion'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
