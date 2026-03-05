class Utilisateur {

constructor(nom, id) {

if (this.constructor === Utilisateur) {
throw new Error("Utilisateur est une classe abstraite");
}

this.nom = nom;
this.id = id;

}

getType() {
throw new Error("La méthode getType() doit être implémentée");
}

notifier(message) {
console.log(`Notification pour ${this.nom} : ${message}`);
}

}

module.exports = Utilisateur;