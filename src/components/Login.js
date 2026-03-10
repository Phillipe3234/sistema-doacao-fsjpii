import React, { useState, useRef, useEffect } from 'react';
import './Login.css';
import ForgotPasswordModal from './ForgotPasswordModal';
import { supabase } from '../supabaseClient';
import logoImage from '../logo_fsjpii.jpg';


const Login = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotModal, setForgotModal] = useState(false);
  
  const containerRef = useRef(null);
  const loginCardRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (loginCardRef.current && !loginCardRef.current.contains(e.target)) {
        setCurrentPage('home');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setCurrentPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) throw error;
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper" ref={containerRef}>
      <div className="login-container" ref={loginCardRef}>
        <button className="modal-close" onClick={() => setCurrentPage('home')}>×</button>
        
        <div className="login-left">
          <h1>Bem-<span>vindo</span></h1>
          
          <div className="logo-below-title">
            <img src="https://via.placeholder.com/200x200?text=Logo" alt="Logo" />
            <p>FRATERNIDADE SÃO JOÃO PAULO II</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="input-group">
              <label>E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="input-group">
              <label>Senha</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas fa-${showPassword ? 'eye-slash' : 'eye'}`}></i>
                </button>
              </div>
            </div>

            <button type="submit" className={`btn-entrar ${loading ? 'loading' : ''}`}>
              <span className="btn-text">Entrar</span>
              <span className="spinner"></span>
            </button>

            <button
              type="button"
              className="btn-cadastro"
              onClick={() => setCurrentPage('register')}
            >
              Não tem conta? Cadastre-se
            </button>

            <button
              type="button"
              className="btn-esqueci-senha"
              onClick={() => setForgotModal(true)}
            >
              Esqueci minha senha
            </button>
          </form>
        </div>

        <div className="login-right">
          <img src={logoImage} alt="Logo" />
          <p>FRATERNIDADE SÃO JOÃO PAULO II</p>
        </div>
      </div>

      <ForgotPasswordModal 
        isOpen={forgotModal} 
        onClose={() => setForgotModal(false)} 
      />
    </div>
  );
};

export default Login;