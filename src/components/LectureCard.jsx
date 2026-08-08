import React from 'react';
import { Link } from 'react-router-dom';

function LectureCard({ lecture }) {
  return (
    <article className="lecture-card">
      <div>
        <p className="lecture-category">{lecture.category}</p>
        <h3>{lecture.title}</h3>
        <p className="lecture-author">Par {lecture.author}</p>
        <p>{lecture.summary}</p>
      </div>
      <Link className="button-secondary" to={`/lecture/${lecture.id}`}>
        Lire
      </Link>
    </article>
  );
}

export default LectureCard;
