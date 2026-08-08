const API_BASE = import.meta.env.MODE === 'development' ? 'http://localhost:5173' : '';

export async function sendContactMessage(payload) {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Erreur serveur lors de l’envoi du message.');
  }

  return response.json();
}
