import React, { useState } from 'react';
import { sendContactMessage } from '../services/contact.js';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Tous les champs sont requis.' });
      return;
    }

    setSubmitting(true);
    try {
      await sendContactMessage(formData);
      setStatus({ type: 'success', message: 'Message envoyé avec succès. Nous vous contacterons bientôt.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Une erreur est survenue lors de l’envoi.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-contact">
      <section className="contact-card">
        <h1>Contact</h1>
        <p>Envoyez-nous un message, il sera sauvegardé sur le serveur et traité par l’équipe.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nom
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Votre nom"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="exemple@domaine.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Votre message"
            />
          </label>

          <button className="button-primary" type="submit" disabled={submitting}>
            {submitting ? 'Envoi...' : 'Envoyer le message'}
          </button>

          {status && <p className={`form-message ${status.type}`}>{status.message}</p>}
        </form>
      </section>
    </main>
  );
}

export default Contact;
