const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/appdb";

// Middleware pour parser le JSON des requêtes POST
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connecté à MongoDB :", MONGO_URI))
  .catch((err) =>
    console.error("Erreur de connexion à MongoDB :", err.message),
  );

// Schéma et modèle Mongoose
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Item = mongoose.model("Item", itemSchema);

// Routes de base
app.get("/", (req, res) => {
  res.send("Bienvenue sur mon API Node.js / Express !");
});

app.get("/api/status", (req, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

// Récupérer tous les items depuis MongoDB
app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ajouter un item en base
app.post("/api/items", async (req, res) => {
  try {
    const newItem = new Item({ name: req.body.name });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
