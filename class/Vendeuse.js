class Vendeuse {
  prenom;
  ventes;
  constructor(prenom) {
    this.prenom = prenom;
    this.ventes = [];
    console.log(`${this.prenom} est une vendeuse`);
  }
  vendre(produit, quantite) {
    this.ventes.push(new Vente(produit, quantite));
    console.log(`${this.prenom} vend ${quantite} ${produit.nom}`);
  }
  bilan() {
    //console.log(`Ventes de ${this.prenom}: `);
    let bilanIndiv = "";
    let bilanTotal;
    let sommes = [];
    let total = 0;
    for (const vente of this.ventes) {
      sommes.push(vente.quantite * vente.produit.prixVente);
      bilanIndiv += `${vente.quantite} ${
        vente.produit.nom
      } * ${vente.produit.prixVente.toFixed(2)} = ${(
        vente.quantite * vente.produit.prixVente
      ).toFixed(2)}\n`;
    }
    for (const somme of sommes) {
      total += somme;
    }
    bilanTotal = bilanIndiv.trim() + `\n` + `Total = ` + total.toFixed(2);
    return bilanTotal;
  }

  sommesVente() {
    let total = 0;
    for (const vente of this.ventes) {
      total += vente.quantite * vente.produit.prixVente;
    }
    return total;
  }
}
