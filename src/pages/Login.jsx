import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage('Veuillez indiquer votre email et votre mot de passe.');
      return;
    }

    setMessage('Connexion réussie ! Vous pouvez maintenant lire les textes.');
    setTimeout(() => navigate('/'), 600);
  };

  return (
    <main className="page-login">
      <section className="login-card">
        <h1>Connexion</h1>
        <p>Accédez à vos lectures et sauvegardez vos textes préférés.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="exemple@domaine.com"
            />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Votre mot de passe"
            />
          </label>
          <button className="button-primary" type="submit">
            Se connecter
          </button>
          {message && <p className="form-message">{message}</p>}
        </form>
      </section>
    </main>
  );
}

export default Login;
