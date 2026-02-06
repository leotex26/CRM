// controllers/interaction.controller.js
const service = require("../services/interaction.service");

/**
 * Crée une nouvelle interaction pour l'utilisateur connecté
 */
exports.create = async (req, res) => {
  try {
    const interaction = await service.create(req.body, req.user.id);
    res.status(201).json(interaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère toutes les interactions
 */
exports.getAll = async (req, res) => {
  try {
    const interactions = await service.getAll();
    res.json(interactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère une interaction par ID
 */
exports.getById = async (req, res) => {
  try {
    const interaction = await service.getById(req.params.id);
    if (!interaction) return res.status(404).json({ message: "Interaction non trouvée" });
    res.json(interaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère toutes les interactions d’un contact
 */
exports.getByContact = async (req, res) => {
  try {
    const interactions = await service.getByContact(req.params.contactId);
    res.json(interactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Met à jour une interaction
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
 * Supprime une interaction
 */
exports.delete = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.json({ message: "Interaction supprimée" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
