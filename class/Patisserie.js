class Patisserie extends Produit {
  auBeurre;
  constructor(nom, prixRevient, prixVente, auBeurre = false) {
    super(nom, prixRevient, prixVente);
    console.log(
      `${this.nom} est précisément une pâtisserie${
        auBeurre === true ? " au beurre" : ""
      }`
    );
  }
}
