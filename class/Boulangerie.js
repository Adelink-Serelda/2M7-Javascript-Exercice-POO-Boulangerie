class Boulangerie {
  nom;
  employes;
  constructor(nom) {
    this.nom = nom;
    this.employes = [];
    console.log(`${this.nom} est une boulangerie`);
  }
  embaucher(prenom) {
    this.employes.push(prenom);
    console.log(`${this.nom} embauche ${prenom.prenom}`);
  }
  /* bilanComplet() {
    console.log(`BILAN`);
    for (let employe of this.employes) {
      console.log(
        `${employe instanceof Boulanger ? "Fabrications" : "Ventes"} de ${
          employe.prenom
        }: `
      );
      console.log(`${employe.bilan()}`);
    }
  }

  bilanComplet() {
    console.log(`BILAN`);
    let bilanComplet = "";
    for (let employe of this.employes) {
      bilanComplet += employe.bilan();
    }
    console.log(bilanComplet.trim());
  }
}*/
  bilanComplet() {
    console.log(`BILAN`);
    let totalFabrication = 0;
    let totalVente = 0;
    for (let employe of this.employes) {
      const role = employe instanceof Boulanger ? "Fabrications" : "Ventes";
      console.log(`${role} de ${employe.prenom}:`);
      console.log(employe.bilan());
      if (role === "Fabrications") {
        const somme = Number(employe.sommesFabrication());
        totalFabrication += somme;
      } else {
        const somme = Number(employe.sommesVente());
        totalVente += somme;
      }
    }
    console.log(
      `Totaux : \n Fabrications = ${totalFabrication.toFixed(
        2
      )}\n Ventes = ${totalVente.toFixed(2)}\n Résultat = ${(
        totalVente - totalFabrication
      ).toFixed(2)}`
    );
  }
}
