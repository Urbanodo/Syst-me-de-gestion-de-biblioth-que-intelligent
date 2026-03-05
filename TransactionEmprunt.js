class TransactionEmprunt {

constructor(utilisateur, livre) {

this.utilisateur = utilisateur;
this.livre = livre;

this.dateEmprunt = new Date();

this.dateRetour = new Date();
this.dateRetour.setDate(this.dateEmprunt.getDate() + 14);

this.rendu = false;

}

rendreLivre() {

this.rendu = true;
this.livre.empruntePar = null;

}

}

module.exports = TransactionEmprunt;