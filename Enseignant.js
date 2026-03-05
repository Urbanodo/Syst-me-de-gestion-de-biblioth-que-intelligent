const Utilisateur = require("./Utilisateur");

class Enseignant extends Utilisateur {

getType() {
return "Enseignant";
}

}

module.exports = Enseignant;