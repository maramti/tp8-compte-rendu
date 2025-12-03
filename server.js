const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
app.use(cors());
// Connexion à la base de données MongoDB
mongoose.connect('mongodb://localhost:27017/todo')
  .then(() => console.log('Connecté à MongoDB'))
  .catch((err) => console.error('Erreur de connexion à MongoDB:', err));

app.use(express.json()); // pour analyser le corps des requêtes JSON
// Créer une route pour récupérer les tâches
app.get('/tasks', (req, res) => {
// Retourner une liste de tâches (à implémenter avec MongoDB)
res.send([]);
});
// Créer une route pour ajouter une tâche
app.post('/tasks', (req, res) => {
// Ajouter une tâche à la base de données (à implémenter)

10
res.send({ message: 'Tâche ajoutée' });
});
app.listen(5000, () => {
console.log('Serveur backend en cours d\'exécution sur le port 5000');
});



const taskSchema = new mongoose.Schema({
title: { type: String, required: true },
completed: { type: Boolean, default: false },
});
module.exports = mongoose.model('Task', taskSchema);