// services/contact.service.js
const repo = require("../repositories/contact.repository");

/**
 * Crée un contact et associe l'utilisateur connecté
 */
exports.create = (data, userId) => {
  data.utilisateurId = userId;
  return repo.create(data);
};

/**
 * Récupère tous les contacts
 */
exports.getAll = () => repo.findAll();

/**
 * Récupère un contact par ID
 */
exports.getById = (id) => repo.findById(id);

/**
 * Met à jour un contact
 */
exports.update = (id, data) => repo.update(id, data);

/**
 * Supprime un contact
 */
exports.delete = (id) => repo.delete(id);

/**
 * Récupère tous les contacts d'un utilisateur
 */
exports.getByUserId = (userId) => repo.findByUserId(userId);
