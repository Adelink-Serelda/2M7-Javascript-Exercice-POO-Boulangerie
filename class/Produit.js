class Produit {
  nom;
  prixRevient;
  prixVente;
  constructor(nom, prixRevient, prixVente) {
    this.nom = nom;
    this.prixRevient = prixRevient;
    this.prixVente = prixVente;
    console.log(
      `${this.nom} est un produit (${this.prixRevient.toFixed(
        2
      )}/${this.prixVente.toFixed(2)})`
    );
  }
}
