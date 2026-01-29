class Patissier extends Boulanger {
  constructor(prenom) {
    super(prenom);
    console.log(`${this.prenom} est aussi un pâtissier`);
  }
  fabriquer(produit, quantite) {
    this.fabrications.push(new Fabrication(produit, quantite));
    console.log(
      `${produit instanceof Patisserie ? "En pâtisserie" : "En boulangerie"}, ${
        this.prenom
      } fabrique ${quantite} ${produit.nom}`
    );
  }
}
