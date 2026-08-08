import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import LectureDetail from './pages/LectureDetail.jsx';
import Login from './pages/Login.jsx';
import Profile from './pages/Profile.jsx';
import Team from './pages/Team.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <div className="brand">
          <h1>Plateforme de lecture</h1>
          <p>Lire en ligne, découvrir des histoires et enregistrer vos textes préférés.</p>
        </div>
        <nav>
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/equipe">Équipe</NavLink>
          <NavLink to="/projets">Projets</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Connexion</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipe" element={<Team />} />
        <Route path="/projets" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/lecture/:id" element={<LectureDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <ThemeToggle />
    </BrowserRouter>
  );
}

export default App;
