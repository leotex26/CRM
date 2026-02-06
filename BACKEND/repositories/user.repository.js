const db = require("../data/database");

exports.create = (user) =>
  new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO users (nom, prenom, email, motDePasse, role)
       VALUES (?, ?, ?, ?, ?)`,
      [user.nom, user.prenom, user.email, user.motDePasse, user.role],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, ...user });
      }
    );
  });

exports.findById = (id) =>
  new Promise((resolve, reject) => {
    db.get(`SELECT id, nom, prenom, email, role FROM users WHERE id = ?`, [id], (err, row) =>
      err ? reject(err) : resolve(row)
    );
  });

exports.findByEmail = (email) =>
  new Promise((resolve, reject) => {
    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, row) =>
      err ? reject(err) : resolve(row)
    );
  });

exports.findAll = () =>
  new Promise((resolve, reject) => {
    db.all(`SELECT id, nom, prenom, email, role FROM users`, [], (err, rows) =>
      err ? reject(err) : resolve(rows)
    );
  });

exports.update = (id, user) =>
  new Promise((resolve, reject) => {
    db.run(
      `UPDATE users
       SET nom = ?, prenom = ?, email = ?, motDePasse = COALESCE(?, motDePasse), role = ?
       WHERE id = ?`,
      [user.nom, user.prenom, user.email, user.motDePasse, user.role, id],
      function (err) {
        if (err) reject(err);
        else resolve({ id, ...user });
      }
    );
  });

exports.delete = (id) =>
  new Promise((resolve, reject) => {
    db.run(`DELETE FROM users WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
