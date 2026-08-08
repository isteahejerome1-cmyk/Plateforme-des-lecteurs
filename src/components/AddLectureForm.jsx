import React, { useState } from 'react';

function AddLectureForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState('Fiction');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const newLecture = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      summary: summary.trim(),
      category: category || 'Autre',
      content: content
        .split(/\n{1,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    };

    onAdd(newLecture);
    setTitle('');
    setAuthor('');
    setSummary('');
    setCategory('Fiction');
    setContent('');
    if (onClose) onClose();
  };

  return (
    <form className="add-lecture-form" onSubmit={handleSubmit}>
      <h3>Ajouter un livre</h3>
      <label>
        Titre
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Auteur
        <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
      </label>
      <label>
        Résumé
        <input value={summary} onChange={(e) => setSummary(e.target.value)} />
      </label>
      <label>
        Catégorie
        <input value={category} onChange={(e) => setCategory(e.target.value)} />
      </label>
      <label>
        Contenu (sépare les paragraphes par des sauts de ligne)
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={6} />
      </label>
      <div className="form-actions">
        <button type="submit" className="button-primary">Ajouter</button>
        {onClose && (
          <button type="button" className="button-secondary" onClick={onClose}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default AddLectureForm;
