import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

const messagesPath = path.join(__dirname, 'messages.json');

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Les champs name, email et message sont obligatoires.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Le format de l’adresse email est invalide.' });
  }

  const newMessage = {
    id: Date.now(),
    name: String(name),
    email: String(email),
    message: String(message),
    createdAt: new Date().toISOString(),
  };

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(messagesPath, 'utf-8');
      existing = JSON.parse(raw || '[]');
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }

    existing.push(newMessage);
    await fs.writeFile(messagesPath, JSON.stringify(existing, null, 2), 'utf-8');
    return res.status(201).json({ message: 'Message reçu avec succès.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erreur interne du serveur.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const port = process.env.PORT || 5173;
app.listen(port, () => {
  console.log(`Serveur Express démarré sur le port ${port}`);
});
