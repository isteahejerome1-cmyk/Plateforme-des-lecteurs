import React, { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';

function Projects() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');

  const categories = useMemo(() => ['Toutes', ...new Set(projects.map((project) => project.category))], []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = [project.title, project.description, project.category]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Toutes' || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <main className="page-projects">
      <section className="projects-hero">
        <h1>Projets</h1>
        <p>Portfolio dynamique de projets techniques, filtrable par catégorie.</p>
      </section>

      <section className="filters projects-filters">
        <label>
          Rechercher
          <input
            type="search"
            placeholder="Rechercher un projet"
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

      <section className="project-list">
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>Aucun projet ne correspond à votre recherche pour le moment.</p>
          </div>
        ) : (
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Projects;
