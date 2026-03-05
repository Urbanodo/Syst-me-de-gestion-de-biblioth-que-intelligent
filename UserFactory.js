const Etudiant = require("./Etudiant");
const Enseignant = require("./Enseignant");

class UserFactory {

static createUser(type, nom, id) {

switch(type) {

case "etudiant":
return new Etudiant(nom, id);

case "enseignant":
return new Enseignant(nom, id);

default:
throw new Error("Type d'utilisateur inconnu");

}

}

}

module.exports = UserFactory;