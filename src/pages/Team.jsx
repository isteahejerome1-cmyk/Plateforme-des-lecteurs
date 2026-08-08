import React, { useEffect, useState } from 'react';
import MemberCard from '../components/MemberCard.jsx';
import { members } from '../data/members.js';
import { fetchMemberGithubProfiles } from '../services/github.js';

function Team() {
  const [team, setTeam] = useState(members);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadGithub() {
      try {
        const enriched = await fetchMemberGithubProfiles(members);
        setTeam(enriched);
      } catch (err) {
        setError('Impossible de récupérer les informations GitHub pour le moment.');
      } finally {
        setLoading(false);
      }
    }

    loadGithub();
  }, []);

  return (
    <main className="page-team">
      <section className="team-hero">
        <h1>Notre équipe</h1>
        <p>Découvrez les membres du projet, leurs compétences et leurs contributions GitHub.</p>
      </section>

      {loading && <p>Chargement des données GitHub...</p>}
      {error && <p className="form-message">{error}</p>}

      <section className="members-section">
        <div className="member-grid">
          {team.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Team;
