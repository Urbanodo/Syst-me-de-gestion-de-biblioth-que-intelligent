const Utilisateur = require("./Utilisateur");

class Etudiant extends Utilisateur {

getType() {
return "Etudiant";
}

}

module.exports = Etudiant;