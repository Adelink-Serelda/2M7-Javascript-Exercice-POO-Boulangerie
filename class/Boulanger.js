class Boulanger {
  prenom;
  fabrications;
  constructor(prenom) {
    this.prenom = prenom;
    this.fabrications = [];
    console.log(`${this.prenom} est un boulanger`);
  }
  fabriquer(produit, quantite) {
    this.fabrications.push(new Fabrication(produit, quantite));
    console.log(`${this.prenom} fabrique ${quantite} ${produit.nom}`);
  }
  bilan() {
    //console.log(`Fabrications de ${this.prenom}: `);
    let bilanIndiv = "";
    let bilanTotal;
    let sommes = [];
    let total = 0;
    for (const fabrication of this.fabrications) {
      sommes.push(fabrication.quantite * fabrication.produit.prixRevient);
      bilanIndiv += `${fabrication.quantite} ${
        fabrication.produit.nom
      } * ${fabrication.produit.prixRevient.toFixed(2)} = ${(
        fabrication.quantite * fabrication.produit.prixRevient
      ).toFixed(2)}\n`;
    }
    for (const somme of sommes) {
      total += somme;
    }
    bilanTotal = bilanIndiv.trim() + `\n` + `Total = ` + total.toFixed(2);
    return bilanTotal;
  }
  sommesFabrication() {
    let total = 0;
    for (const fabrication of this.fabrications) {
      total += fabrication.quantite * fabrication.produit.prixRevient;
    }
    return total;
  }
}
