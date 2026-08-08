import React from 'react';

function MemberCard({ member }) {
  return (
    <article className="member-card">
      <img
        src={member.photo}
        alt={member.name}
        onError={(event) => {
          if (member.photoFallback) {
            event.currentTarget.src = member.photoFallback;
          }
        }}
      />
      <div>
        <h3>{member.name}</h3>
        <p className="member-role">{member.role}</p>
        <p>{member.bio}</p>
      </div>
    </article>
  );
}

export default MemberCard;
