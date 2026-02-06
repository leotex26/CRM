class Interaction {
  constructor(id, date, type, notes, statutSuivi, contactId, utilisateurId) {
    this.id = id;
    this.date = date;
    this.type = type; // APPEL | EMAIL | REUNION
    this.notes = notes;
    this.statutSuivi = statutSuivi;
    this.contactId = contactId;
    this.utilisateurId = utilisateurId;
  }
}

module.exports = Interaction;