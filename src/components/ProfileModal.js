import React, { useState } from 'react';
import Modal from './Modal';
import { supabase } from '../supabaseClient';

const ProfileModal = ({ isOpen, onClose, user, onUpdate }) => {
  const [nome, setNome] = useState(user?.user_metadata?.nome || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const { error } = await supabase.auth.updateUser({
        data: { nome }
      });

      if (error) throw error;

      setSuccess('Perfil atualizado com sucesso!');
      if (onUpdate) onUpdate({ ...user, user_metadata: { ...user.user_metadata, nome } });
      
      setTimeout(() => {
        onClose();
        setSuccess('');
      }, 2000);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h3>Editar Perfil</h3>
      
      <form onSubmit={handleSubmit}>
        <label>Nome</label>
        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label>E-mail</label>
        <input
          type="email"
          value={user?.email || ''}
          disabled
          style={{ opacity: 0.7, cursor: 'not-allowed' }}
        />
        <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '-10px', marginBottom: '15px' }}>
          O e-mail não pode ser alterado
        </small>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="modal-actions">
          <button type="button" className="btn secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button type="submit" className="btn primary" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProfileModal;