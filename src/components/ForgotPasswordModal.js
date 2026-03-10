import React, { useState } from 'react';
import Modal from './Modal';
import { supabase } from '../supabaseClient';

const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [resetEmail, setResetEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!resetEmail) {
      setError('Por favor, insira seu e-mail.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: window.location.origin,
      });

      if (error) throw error;
      
      setMessage('E-mail de recuperação enviado! Verifique sua caixa de entrada.');
      setTimeout(() => {
        onClose();
        setResetEmail('');
        setMessage('');
      }, 3000);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h3>Recuperar Senha</h3>
      <p>Digite seu e-mail para receber instruções de recuperação de senha.</p>
      
      <label>E-mail</label>
      <input
        type="email"
        placeholder="seu@email.com"
        value={resetEmail}
        onChange={(e) => setResetEmail(e.target.value)}
      />

      {error && <div className="error-message">{error}</div>}
      {message && <div className="success-message">{message}</div>}

      <div className="modal-actions">
        <button className="btn secondary" onClick={onClose} disabled={loading}>
          Cancelar
        </button>
        <button 
          className="btn primary" 
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </div>
    </Modal>
  );
};

export default ForgotPasswordModal;