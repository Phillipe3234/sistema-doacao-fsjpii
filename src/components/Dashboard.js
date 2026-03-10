import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import Modal from './Modal';
import ProfileModal from './ProfileModal';
import { QRCodeCanvas } from 'qrcode.react';
import { supabase } from '../supabaseClient';

const Dashboard = ({ session, setCurrentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [donationModal, setDonationModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [profileModal, setProfileModal] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [donationValue, setDonationValue] = useState('');
  const [pixKey] = useState('11945957447'); // Chave PIX

  useEffect(() => {
    if (session?.user) {
      setUserEmail(session.user.email);
      setUserName(session.user.user_metadata?.nome || '');
    }
  }, [session]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleDonationSubmit = () => {
    if (userName && userEmail && donationValue && parseFloat(donationValue) > 0) {
      setDonationModal(false);
      setPaymentModal(true);
    } else {
      alert('Por favor, preencha todos os campos corretamente.');
    }
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText(pixKey);
    alert('Chave PIX copiada!');
  };

  // Gerar payload PIX (formato simplificado)
  const generatePixPayload = () => {
    const nome = userName?.substring(0, 25) || 'Doador';
    const valor = parseFloat(donationValue || '0').toFixed(2);
    
    // Payload PIX simplificado - em produção use uma biblioteca específica
    return `00020126360014BR.GOV.BCB.PIX0114${pixKey}5204000053039865802BR5913${nome}6008BRASILIA5408${valor}62070503***6304`;
  };

  const handleProfileUpdate = (updatedUser) => {
    setUserName(updatedUser.user_metadata?.nome || '');
  };

  return (
    <div className="dashboard">
      {/* Top Bar */}
      <div className="dashboard-topbar">
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fas fa-bars"></i>
        </button>
        <h2>Fraternidade São João Paulo II</h2>
        <button className="logout-button" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>

      {/* Menu Lateral */}
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
          <div className="menu-content" onClick={e => e.stopPropagation()}>
            <button className="menu-close" onClick={() => setMenuOpen(false)}>×</button>
            <h3>Menu</h3>
            <div className="user-info">
              <p><strong>{userName || 'Doador'}</strong></p>
              <p>{userEmail}</p>
            </div>
            <ul>
              <li onClick={() => { setMenuOpen(false); setProfileModal(true); }}>
                <i className="fas fa-user"></i> Editar Perfil
              </li>
              <li>
                <i className="fas fa-history"></i> Histórico de doações
              </li>
              <li>
                <i className="fas fa-church"></i> 
                <a href="https://pmv-tech.github.io/benfeitoria-fsjpii/feed.html" >
                  Site da benfeitoria
                </a>
              </li>
              <li className="donate-menu" onClick={() => {
                setMenuOpen(false);
                setDonationModal(true);
              }}>
                <i className="fas fa-hand-holding-heart"></i> Fazer doação
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Conteúdo Principal */}
      <div className="dashboard-content">
        <div className="welcome-card">
          <h1>Bem-vindo, {userName || 'Doador'}!</h1>
          <p>Faça parte da nossa missão de evangelização e amor ao próximo.</p>
          <button className="btn-donate-main" onClick={() => setDonationModal(true)}>
            Fazer Doação Agora
          </button>
        </div>

        <div className="stats-cards">
          <div className="stat-card">
            <i className="fas fa-heart"></i>
            <h3>+500</h3>
            <p>Vidas Transformadas</p>
          </div>
          <div className="stat-card">
            <i className="fas fa-church"></i>
            <h3>10</h3>
            <p>Casas de Acolhimento</p>
          </div>
          <div className="stat-card">
            <i className="fas fa-child"></i>
            <h3>+200</h3>
            <p>Crianças Catequizadas</p>
          </div>
        </div>
      </div>

      {/* Modal de Doação */}
      <Modal isOpen={donationModal} onClose={() => setDonationModal(false)}>
        <h2>Fazer Doação</h2>
        <input
          type="text"
          placeholder="Nome completo"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="E-mail"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Valor da doação (R$)"
          value={donationValue}
          onChange={(e) => setDonationValue(e.target.value)}
          required
          min="1"
          step="0.01"
        />
        <button className="btn-donate" onClick={handleDonationSubmit}>
          Gerar Pagamento
        </button>
      </Modal>

      {/* Modal de Pagamento */}
      <Modal isOpen={paymentModal} onClose={() => setPaymentModal(false)}>
        <h2>Pagamento via PIX</h2>
        
        <div className="qr-code-container">
          <QRCodeCanvas 
            value={generatePixPayload()}
            size={200}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
            includeMargin={true}
          />
        </div>

        <div className="pix-info">
          <h3>Chave PIX (Copiar e Colar)</h3>
          <div className="pix-key-box">
            <span>{pixKey}</span>
            <button className="copy-button" onClick={copyPixKey}>
              Copiar
            </button>
          </div>
          
          <div className="pix-instructions">
            <p><i className="fas fa-info-circle"></i> Abra o app do seu banco, escaneie o QR Code ou copie a chave PIX</p>
            <p><strong>Beneficiário:</strong> Fraternidade São João Paulo II</p>
            {donationValue && <p><strong>Valor:</strong> R$ {parseFloat(donationValue).toFixed(2)}</p>}
          </div>
        </div>

        <button className="btn-close-modal" onClick={() => setPaymentModal(false)}>
          Concluído
        </button>
      </Modal>

      {/* Modal de Perfil */}
      <ProfileModal 
        isOpen={profileModal}
        onClose={() => setProfileModal(false)}
        user={session?.user}
        onUpdate={handleProfileUpdate}
      />
    </div>
  );
};

export default Dashboard;