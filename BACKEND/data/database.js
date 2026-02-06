const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./neocrm.db", (err) => {
  if (err) {
    console.error("❌ Erreur SQLite", err.message);
  } else {
    console.log("✅ SQLite connecté");
  }
});

module.exports = db;