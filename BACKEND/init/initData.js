const db = require("../data/database");
const userService = require("../services/user.service");

module.exports = async () => {

  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT,
        prenom TEXT,
        email TEXT,
        motDePasse TEXT,
        role TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT,
        prenom TEXT,
        email TEXT,
        telephone TEXT,
        entreprise TEXT,
        statut TEXT,
        utilisateurId INTEGER
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS interactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT,
        type TEXT,
        notes TEXT,
        statutSuivi TEXT,
        contactId INTEGER,
        utilisateurId INTEGER
      )
    `);
  });

    // ===== USERS =====

  const users = [];

  users.push(await userService.createUser({
    nom: "Admin",
    prenom: "Root",
    email: "admin@crm.com",
    motDePasse: "admin",
    role: "ADMIN"
  }));

  users.push(await userService.createUser({
    nom: "Dupont",
    prenom: "Jean",
    email: "jean@crm.com",
    motDePasse: "1234",
    role: "COMMERCIAL"
  }));

  users.push(await userService.createUser({
    nom: "Martin",
    prenom: "Claire",
    email: "claire@crm.com",
    motDePasse: "1234",
    role: "COMMERCIAL"
  }));

  users.push(await userService.createUser({
    nom: "Bernard",
    prenom: "Lucas",
    email: "lucas@crm.com",
    motDePasse: "1234",
    role: "COMMERCIAL"
  }));

  users.push(await userService.createUser({
    nom: "Petit",
    prenom: "Emma",
    email: "emma@crm.com",
    motDePasse: "1234",
    role: "COMMERCIAL"
  }));

  // ===== CONTACTS =====

  const contacts = [
    ["Durand", "Paul", "paul@client.com", "0600000001", "Total", "PROSPECT", users[1].id],
    ["Moreau", "Sophie", "sophie@client.com", "0600000002", "EDF", "CLIENT", users[2].id],
    ["Laurent", "Marc", "marc@client.com", "0600000003", "Orange", "PROSPECT", users[3].id],
    ["Simon", "Julie", "julie@client.com", "0600000004", "Airbus", "CLIENT", users[4].id],
    ["Michel", "Thomas", "thomas@client.com", "0600000005", "Renault", "PROSPECT", users[1].id]
  ];

  contacts.forEach(contact => {
    db.run(`
      INSERT INTO contacts (nom, prenom, email, telephone, entreprise, statut, utilisateurId)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, contact);
  });

  // ===== INTERACTIONS =====

  const interactions = [
    ["2026-01-10", "APPEL", "Premier contact téléphonique", "A_RELANCER", 1, users[1].id],
    ["2026-01-12", "EMAIL", "Envoi brochure commerciale", "EN_ATTENTE", 2, users[2].id],
    ["2026-01-15", "RENDEZ-VOUS", "Présentation offre", "VALIDE", 3, users[3].id],
    ["2026-01-18", "APPEL", "Relance commerciale", "A_RELANCER", 4, users[4].id],
    ["2026-01-20", "EMAIL", "Proposition tarifaire envoyée", "EN_ATTENTE", 5, users[1].id]
  ];

  interactions.forEach(interaction => {
    db.run(`
      INSERT INTO interactions (date, type, notes, statutSuivi, contactId, utilisateurId)
      VALUES (?, ?, ?, ?, ?, ?)
    `, interaction);
  });

  console.log("✔ Données de démonstration chargées");
};
