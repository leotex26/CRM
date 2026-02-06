// services/interaction.service.js
const repo = require("../repositories/interaction.repository");

/**
 * Crée une interaction et associe l'utilisateur connecté
 */
exports.create = (data, userId) => {
  data.utilisateurId = userId;
  return repo.create(data);
};

/**
 * Récupère toutes les interactions
 */
exports.getAll = () => repo.findAll();

/**
 * Récupère une interaction par ID
 */
exports.getById = (id) => repo.findById(id);

/**
 * Récupère toutes les interactions d’un contact
 */
exports.getByContact = (contactId) => repo.findByContact(contactId);

/**
 * Met à jour une interaction
 */
exports.update = (id, data) => repo.update(id, data);

/**
 * Supprime une interaction
 */
exports.delete = (id) => repo.delete(id);
