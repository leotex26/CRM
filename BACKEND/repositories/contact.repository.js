// repositories/contact.repository.js
const db = require("../data/database");

/**
 * Crée un nouveau contact
 * @param {Object} contact - { nom, prenom, email, telephone, entreprise, statut, utilisateurId }
 * @returns {Promise<Object>} - contact créé avec son id
 */
exports.create = (contact) =>
  new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO contacts (nom, prenom, email, telephone, entreprise, statut, utilisateurId)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      Object.values(contact),
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...contact });
      }
    );
  });

/**
 * Récupère tous les contacts
 * @returns {Promise<Array>} - liste de contacts
 */
exports.findAll = () =>
  new Promise((resolve, reject) => {
    db.all(`SELECT * FROM contacts`, [], (err, rows) =>
      err ? reject(err) : resolve(rows)
    );
  });

/**
 * Récupère un contact par son ID
 * @param {number} id
 * @returns {Promise<Object|null>} - contact ou null si inexistant
 */
exports.findById = (id) =>
  new Promise((resolve, reject) => {
    db.get(`SELECT * FROM contacts WHERE id = ?`, [id], (err, row) =>
      err ? reject(err) : resolve(row)
    );
  });

/**
 * Met à jour un contact existant
 * @param {number} id
 * @param {Object} contact - { nom, prenom, email, telephone, entreprise, statut }
 * @returns {Promise<Object>} - contact mis à jour
 */
exports.update = (id, contact) =>
  new Promise((resolve, reject) => {
    db.run(
      `UPDATE contacts
       SET nom = ?, prenom = ?, email = ?, telephone = ?, entreprise = ?, statut = ?
       WHERE id = ?`,
      [
        contact.nom,
        contact.prenom,
        contact.email,
        contact.telephone,
        contact.entreprise,
        contact.statut,
        id,
      ],
      function (err) {
        if (err) reject(err);
        else resolve({ id, ...contact });
      }
    );
  });

/**
 * Supprime un contact par son ID
 * @param {number} id
 * @returns {Promise<void>}
 */
exports.delete = (id) =>
  new Promise((resolve, reject) => {
    db.run(`DELETE FROM contacts WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });

/**
 * Récupère tous les contacts d'un utilisateur
 * @param {number} utilisateurId
 * @returns {Promise<Array>} - liste des contacts
 */
exports.findByUserId = (utilisateurId) =>
  new Promise((resolve, reject) => {
    db.all(
      `SELECT * FROM contacts WHERE utilisateurId = ?`,
      [utilisateurId],
      (err, rows) => (err ? reject(err) : resolve(rows))
    );
  });
