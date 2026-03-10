import React, { useState, useEffect, useRef } from 'react';
import './Register.css';
import { supabase } from '../supabaseClient';
import logoImage from '../logo_fsjpii.jpg';

const Register = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const registerCardRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (registerCardRef.current && !registerCardRef.current.contains(e.target)) {
        setCurrentPage('home');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setCurrentPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem!');
      return;
    }

    if (!acceptTerms) {
      setError('Você precisa aceitar os termos de uso');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            nome: formData.nome,
          }
        }
      });

      if (error) throw error;
      
      alert('Cadastro realizado com sucesso! Verifique seu e-mail para confirmar.');
      setCurrentPage('login');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-container" ref={registerCardRef}>
        <button className="modal-close" onClick={() => setCurrentPage('home')}>×</button>
        
        <div className="register-left">
          <h1>Criar <span>Conta</span></h1>
          
          <div className="logo-below-title">
            <img src="https://via.placeholder.com/200x200?text=Logo" alt="Logo" />
            <p>FRATERNIDADE SÃO JOÃO PAULO II</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="input-group">
              <label>Nome completo</label>
              <input
                type="text"
                placeholder="Seu nome"
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
                required
              />
            </div>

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

            <div className="input-group">
              <label>Confirmar senha</label>
              <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <i className={`fas fa-${showConfirmPassword ? 'eye-slash' : 'eye'}`}></i>
                </button>
              </div>
            </div>

            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
              />
              <span>Li e aceito os termos de uso e política de privacidade</span>
            </label>

            <button type="submit" className={`btn-cadastrar ${loading ? 'loading' : ''}`} disabled={loading}>
              <span className="btn-text">Cadastrar</span>
              <span className="spinner"></span>
            </button>

            <button
              type="button"
              className="btn-login"
              onClick={() => setCurrentPage('login')}
            >
              Já tem conta? Faça login
            </button>
          </form>
        </div>

        <div className="register-right">
          <img src={logoImage} alt="Logo" />
          <p>JUNTE-SE A NÓS</p>
        </div>
      </div>
    </div>
  );
};

export default Register;