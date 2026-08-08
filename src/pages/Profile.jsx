import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { lectures } from '../data/lectures.js';
import { members } from '../data/members.js';
import MemberCard from '../components/MemberCard.jsx';

function Profile() {
  const [favoriteLectures, setFavoriteLectures] = useState([]);
  const authors = Array.from(new Set(lectures.map((lecture) => lecture.author)));

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const favorites = lectures.filter((lecture) => savedFavorites.includes(lecture.id));
    setFavoriteLectures(favorites);
  }, []);

  return (
    <main className="page-profile">
      <section className="profile-card">
        <h1>Profil utilisateur</h1>
        <p>Bienvenue sur notre plateforme de lecture en ligne.</p>
        <div className="profile-summary">
          <div>
            <strong>Ton nom</strong>
            <p>Ton nom ici</p>
          </div>
          <div>
            <strong>Auteurs des lectures</strong>
            <ul>
              {authors.map((author) => (
                <li key={author}>{author}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="members-section">
        <h2>Membres du projet</h2>
        <div className="member-grid">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      <section className="favorites-section">
        <h2>Mes favoris</h2>
        {favoriteLectures.length === 0 ? (
          <p>Vous n'avez pas encore ajouté de texte aux favoris. Choisissez un texte dans la liste et ajoutez-le.</p>
        ) : (
          <ul>
            {favoriteLectures.map((lecture) => (
              <li key={lecture.id}>
                <Link to={`/lecture/${lecture.id}`}>{lecture.title}</Link>
                <p>{lecture.author}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Profile;
