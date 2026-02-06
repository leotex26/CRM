// repositories/interaction.repository.js
const db = require("../data/database");

/**
 * Crée une interaction
 */
exports.create = (interaction) =>
  new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO interactions (date, type, notes, statutSuivi, contactId, utilisateurId)
       VALUES (?, ?, ?, ?, ?, ?)`,
      Object.values(interaction),
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...interaction });
      }
    );
  });

/**
 * Récupère toutes les interactions
 */
exports.findAll = () =>
  new Promise((resolve, reject) => {
    db.all(`SELECT * FROM interactions`, [], (err, rows) =>
      err ? reject(err) : resolve(rows)
    );
  });

/**
 * Récupère une interaction par ID
 */
exports.findById = (id) =>
  new Promise((resolve, reject) => {
    db.get(`SELECT * FROM interactions WHERE id = ?`, [id], (err, row) =>
      err ? reject(err) : resolve(row)
    );
  });

/**
 * Récupère toutes les interactions d’un contact
 */
exports.findByContact = (contactId) =>
  new Promise((resolve, reject) => {
    db.all(`SELECT * FROM interactions WHERE contactId = ?`, [contactId], (err, rows) =>
      err ? reject(err) : resolve(rows)
    );
  });

/**
 * Met à jour une interaction
 */
exports.update = (id, data) =>
  new Promise((resolve, reject) => {
    db.run(
      `UPDATE interactions
       SET date = ?, type = ?, notes = ?, statutSuivi = ?, contactId = ?
       WHERE id = ?`,
      [data.date, data.type, data.notes, data.statutSuivi, data.contactId, id],
      function (err) {
        if (err) reject(err);
        else resolve({ id, ...data });
      }
    );
  });

/**
 * Supprime une interaction
 */
exports.delete = (id) =>
  new Promise((resolve, reject) => {
    db.run(`DELETE FROM interactions WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
