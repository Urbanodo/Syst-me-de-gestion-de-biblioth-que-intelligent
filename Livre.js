class Livre {

constructor(titre, auteur, isbn) {

this.titre = titre;
this.auteur = auteur;
this.isbn = isbn;
this.empruntePar = null;

}

}

module.exports = Livre;