import React from 'react';
import './App.css'; // Pour les styles spécifiques à l'application (e-todo)

// 1. On importe tous les composants enfants depuis notre dossier "components" cr c'est ici qu'on va les organise
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import HomePage from './components/Homepage/Homepage.jsx';

function App() {
  return (
    <div className="MyApp">
      <HomePage/>
    </div>
  );
}

export default App;