class Contact {
  constructor(id, nom, prenom, email, telephone, entreprise, statut, utilisateurId) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.telephone = telephone;
    this.entreprise = entreprise;
    this.statut = statut;
    this.utilisateurId = utilisateurId;
  }
}

module.exports = Contact;