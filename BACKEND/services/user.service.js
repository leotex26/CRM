// services/user.service.js
const bcrypt = require("bcrypt");
const userRepo = require("../repositories/user.repository");

/**
 * Crée un utilisateur et hash le mot de passe
 */
exports.createUser = async (data) => {
  data.motDePasse = await bcrypt.hash(data.motDePasse, 10);
  return userRepo.create(data);
};

/**
 * Récupère tous les utilisateurs
 */
exports.getAll = () => userRepo.findAll();

/**
 * Récupère un utilisateur par ID
 */
exports.getById = (id) => userRepo.findById(id);

/**
 * Met à jour un utilisateur
 */
exports.update = async (id, data) => {
  // Si mot de passe présent, on le hash
  if (data.motDePasse) {
    data.motDePasse = await bcrypt.hash(data.motDePasse, 10);
  }
  return userRepo.update(id, data);
};

/**
 * Supprime un utilisateur
 */
exports.delete = (id) => userRepo.delete(id);
