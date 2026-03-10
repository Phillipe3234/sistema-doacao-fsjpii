import React, { useEffect } from 'react';
import './Home.css';

const Home = ({ setCurrentPage }) => {
  return (
    <div className="home">
      <div className="home-content">
        <div className="text-section">
          <h1>Sistema de Doação</h1>
          <h2>Fraternidade São João Paulo II</h2>
          <p className="description">
            Esse site é voltado para doações para a Fraternidade São João Paulo II.
            Fazendo parte desse sistema você automaticamente irá ajudar na evangelização da juventude,
            sustentando os casos religiosos, casas de acolhidos, construção da civilização do amor,
            formação de novos sacerdotes e catequização infantil.
          </p>
          <div className="home-buttons">
            <button className="btn-home" onClick={() => setCurrentPage('login')}>
              Login
            </button>
            <button className="btn-home" onClick={() => setCurrentPage('register')}>
              Cadastrar-se
            </button>
          </div>
        </div>
        <div className="image-section">
          <div className="image-placeholder">
            <i className="fas fa-hand-holding-heart"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;