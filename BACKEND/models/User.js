class User {
  constructor(id, nom, prenom, email, motDePasse, role) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.motDePasse = motDePasse;
    this.role = role; // ADMIN | COMMERCIAL | MANAGER
  }
}

module.exports = User;