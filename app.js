const LibrarySystem = require("./LibrarySystem");
const UserFactory = require("./UserFactory");
const Livre = require("./Livre");
const NotificationService = require("./NotificationService");

const library = LibrarySystem.getInstance();

const user1 = UserFactory.createUser("etudiant", "Urbain", 1);
const user2 = UserFactory.createUser("enseignant", "Yaovi", 2);

library.ajouterUtilisateur(user1);
library.ajouterUtilisateur(user2);

const livre1 = new Livre("JavaScript Programming", "John Smith", "ISBN123");
const livre2 = new Livre("Clean Code", "Robert Martin", "ISBN456");

library.ajouterLivre(livre1);
library.ajouterLivre(livre2);

console.log("\n--- Liste des livres ---");
library.afficherLivres();

console.log("\n--- Emprunt d'un livre ---");
library.emprunterLivre(user1, livre1);

console.log("\n--- Livres après emprunt ---");
library.afficherLivres();

console.log("\n--- Consultation des livres empruntés ---");
library.consulterLivresEmpruntes();

const notificationService = new NotificationService();
notificationService.subscribe(user1);

notificationService.notifierRetards(library.transactions);