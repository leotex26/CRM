// controllers/user.controller.js
const service = require("../services/user.service");

/**
 * Crée un utilisateur (hash du mot de passe inclus)
 */
exports.create = async (req, res) => {
  try {
    const user = await service.createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * Récupère tous les utilisateurs
 */
exports.getAll = async (req, res) => {
  try {
    const users = await service.getAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère un utilisateur par ID
 */
exports.getById = async (req, res) => {
  try {
    const user = await service.getById(req.params.id);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Met à jour un utilisateur
 */
exports.update = async (req, res) => {
  try {
    const updated = await service.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Supprime un utilisateur
 */
exports.delete = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
