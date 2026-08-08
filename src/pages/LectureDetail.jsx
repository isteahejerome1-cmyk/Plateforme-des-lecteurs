import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { lectures } from '../data/lectures.js';

function LectureDetail() {
  const { id } = useParams();
  const lectureId = Number(id);
  const lecture = useMemo(() => lectures.find((item) => item.id === lectureId), [lectureId]);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(savedFavorites.includes(lectureId));
  }, [lectureId]);

  const toggleFavorite = () => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const nextFavorites = savedFavorites.includes(lectureId)
      ? savedFavorites.filter((currentId) => currentId !== lectureId)
      : [...savedFavorites, lectureId];

    localStorage.setItem('favorites', JSON.stringify(nextFavorites));
    setIsFavorite(!isFavorite);
  };

  if (!lecture) {
    return (
      <main className="page-detail">
        <h1>Lecture introuvable</h1>
        <p>Le texte demandé n'existe pas. Retournez à la liste pour choisir une autre lecture.</p>
        <Link className="button-secondary" to="/">
          Retour à l'accueil
        </Link>
      </main>
    );
  }

  return (
    <main className="page-detail">
      <article className="lecture-detail-card">
        <div className="lecture-meta">
          <p className="lecture-category">{lecture.category}</p>
          <h1>{lecture.title}</h1>
          <p className="lecture-author">Par {lecture.author}</p>
          <p className="lecture-summary">{lecture.summary}</p>
        </div>

        <button className="button-primary" type="button" onClick={toggleFavorite}>
          {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>

        <section className="lecture-content">
          {lecture.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>

        <Link className="button-secondary" to="/">
          Retour à la liste
        </Link>
      </article>
    </main>
  );
}

export default LectureDetail;
