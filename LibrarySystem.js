const TransactionEmprunt = require("./TransactionEmprunt");

class LibrarySystem {

constructor() {

if (LibrarySystem.instance) {
return LibrarySystem.instance;
}

this.utilisateurs = [];
this.livres = [];
this.transactions = [];

LibrarySystem.instance = this;

}

static getInstance() {

if (!LibrarySystem.instance) {
LibrarySystem.instance = new LibrarySystem();
}

return LibrarySystem.instance;

}

ajouterUtilisateur(utilisateur) {
this.utilisateurs.push(utilisateur);
}

ajouterLivre(livre) {
this.livres.push(livre);
}

afficherLivres() {

console.log("Liste des livres dans la bibliothèque :");

this.livres.forEach(livre => {

const statut = livre.empruntePar
? `emprunté par ${livre.empruntePar.nom}`
: "disponible";

console.log(`${livre.titre} - ${statut}`);

});

}

emprunterLivre(utilisateur, livre) {

if (!this.livres.includes(livre)) {
console.log("Ce livre n'existe pas dans la bibliothèque");
return;
}

if (livre.empruntePar) {
console.log("Livre déjà emprunté");
return;
}

livre.empruntePar = utilisateur;

const transaction = new TransactionEmprunt(utilisateur, livre);

this.transactions.push(transaction);

console.log(`${utilisateur.nom} a emprunté ${livre.titre}`);

}

rendreLivre(livre) {

const transaction = this.transactions.find(
t => t.livre === livre && !t.rendu
);

if (!transaction) {
console.log("Transaction introuvable");
return;
}

transaction.rendreLivre();

console.log(`${livre.titre} a été rendu`);

}

consulterLivresEmpruntes() {

const emprunts = this.transactions.filter(
t => !t.rendu
);

console.log("Livres actuellement empruntés :");

if (emprunts.length === 0) {
console.log("Aucun livre emprunté");
return;
}

emprunts.forEach(t => {
console.log(`${t.livre.titre} emprunté par ${t.utilisateur.nom}`);
});

}

}

module.exports = LibrarySystem;