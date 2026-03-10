import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import { supabase } from './supabaseClient';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Criar partículas animadas
    createParticles();
    
    // Verificar sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Ouvir mudanças na autenticação
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const createParticles = () => {
    const container = document.getElementById('logoBg');
    if (!container) return;
    
    container.innerHTML = '';
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      const type = Math.floor(Math.random() * 3);
      let colorClass = '';
      
      if (type === 0) colorClass = 'particle-wine';
      else if (type === 1) colorClass = 'particle-blue';
      else colorClass = 'particle-gold';
      
      particle.className = `logo-particle ${colorClass}`;
      const size = Math.random() * 300 + 150;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animation = `float ${Math.random() * 20 + 20}s infinite ease-in-out`;
      container.appendChild(particle);
    }
  };

  const renderPage = () => {
    if (session) {
      return <Dashboard session={session} setCurrentPage={setCurrentPage} />;
    }

    switch(currentPage) {
      case 'login':
        return <Login setCurrentPage={setCurrentPage} />;
      case 'register':
        return <Register setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      <div id="logoBg"></div>
      {renderPage()}
      <footer className="PMV">
        <a href="https://pmv-tech.github.io/Website-about-us/">PMV - Tecnologia e inovação</a>
      </footer>
    </div>
  );
}

export default App;