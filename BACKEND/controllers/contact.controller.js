// controllers/contact.controller.js
const service = require("../services/contact.service");

/**
 * Crée un nouveau contact pour l'utilisateur connecté
 */
exports.create = async (req, res) => {
  try {
    const contact = await service.create(req.body, req.user.id);
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère tous les contacts
 */
exports.getAll = async (req, res) => {
  try {
    const contacts = await service.getAll();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Récupère un contact par son ID
 */
exports.getOne = async (req, res) => {
  try {
    const contact = await service.getById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact non trouvé" });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Met à jour un contact existant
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
 * Supprime un contact
 */
exports.delete = async (req, res) => {
  try {
    await service.delete(req.params.id);
    res.json({ message: "Contact supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
