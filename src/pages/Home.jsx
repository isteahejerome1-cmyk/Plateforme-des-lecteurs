import React, { useMemo, useState, useEffect } from 'react';
import LectureCard from '../components/LectureCard.jsx';
import { lectures as initialLectures } from '../data/lectures.js';
import AddLectureForm from '../components/AddLectureForm.jsx';

function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [lecturesList, setLecturesList] = useState(() => {
    try {
      const raw = localStorage.getItem('lectures');
      return raw ? JSON.parse(raw) : initialLectures;
    } catch (e) {
      return initialLectures;
    }
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('lectures', JSON.stringify(lecturesList));
    } catch (e) {
      // ignore storage errors
    }
  }, [lecturesList]);

  const categories = useMemo(() => ['Toutes', ...new Set(lecturesList.map((l) => l.category))], [lecturesList]);

  const filteredLectures = useMemo(() => {
    return lecturesList.filter((lecture) => {
      const matchesSearch = [lecture.title, lecture.author, lecture.summary]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Toutes' || lecture.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory, lecturesList]);

  const handleAdd = (newLecture) => {
    setLecturesList((prev) => [newLecture, ...prev]);
  };

  return (
    <main className="page-home">
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Bienvenue sur votre bibliothèque en ligne</h2>
            <p className="lead">Choisissez un texte, lisez en ligne et sauvegardez vos lectures préférées.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#lectures">Découvrir les lectures</a>
              <a className="button-secondary" href="/equipe">Notre équipe</a>
              <a className="button-secondary" href="/projets">Projets</a>
              <button className="button-primary" type="button" onClick={() => setShowForm((s) => !s)}>
                {showForm ? 'Fermer' : 'Ajouter un livre'}
              </button>
            </div>
          </div>
          <div className="hero-illustration">
            <img src="/biblitheque.png" alt="Photo bibliothèque" />
          </div>
        </div>
      </section>

      {showForm && (
        <section className="add-section">
          <AddLectureForm onAdd={handleAdd} onClose={() => setShowForm(false)} />
        </section>
      )}

      <section className="filters" id="lectures">
        <label>
          Rechercher
          <input
            type="search"
            placeholder="Chercher un titre, un auteur ou un thème"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label>
          Catégorie
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="lecture-list">
        {filteredLectures.length === 0 ? (
          <div className="empty-state">
            <p>Aucun texte ne correspond à votre recherche. Essayez un autre mot-clé ou une autre catégorie.</p>
          </div>
        ) : (
          filteredLectures.map((lecture) => <LectureCard key={lecture.id} lecture={lecture} />)
        )}
      </section>
    </main>
  );
}

export default Home;
