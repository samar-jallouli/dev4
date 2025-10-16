import { Injectable } from '@angular/core';
import { makeup } from '../model/makeup.model';
import { Categorie } from '../model/categorie.model';

@Injectable({
  providedIn: 'root',
})
export class makeupService {
  vetements:makeup[]; //un tableau de makeup
  makeup!:makeup;
  categories: Categorie[];

  constructor() {
    this.categories = [
      { idCat: 1, nomCat: 'Robe' },
      { idCat: 2, nomCat: 'Veste' },
    ];

    this.vetements = [
      {
        idvetement: 1,
        nomvetement: 'Robe',
        prixvetement: '160Dt',
        dateCreation: new Date('01/06/2025'),
        categorie: { idCat: 1, nomCat: 'Robe' },
      },
      {
        idvetement: 2,
        nomvetement: 'Veste',
        prixvetement: '120Dt',
        dateCreation: new Date('12/17/2024'),
        categorie: { idCat: 2, nomCat: 'Veste' },
      },
      {
        idvetement: 3,
        nomvetement: 'Jupe',
        prixvetement: '90Dt',
        dateCreation: new Date('02/20/2020'),
        categorie: { idCat: 1, nomCat: 'Robe' },
      },
    ];
  }

  listevetements(): makeup[] {
    return this.vetements;
  }

  ajoutervetement(vete: makeup) {
    this.vetements.push(vete);
  }

  supprimervetement(vete: makeup) {
    //supprimer le makeup vete du tableau vetements
    const index = this.vetements.indexOf(vete, 0);
    if (index > -1) {
      this.vetements.splice(index, 1);
    }
    //ou Bien
    /*  this.vetements.forEach((cur, index) => {
          if(vete.idvetement === cur.idvetement) {
                this.vetements.splice(index, 1);
             }
       }); */
  }

  consultervetement(id: number): makeup {
    this.makeup = this.vetements.find((p) => p.idvetement == id)!;
    return this.makeup;
  }

  triervetements() {
    this.vetements = this.vetements.sort((n1, n2) => {
      if (n1.idvetement! > n2.idvetement!) {
        return 1;
      }
      if (n1.idvetement! < n2.idvetement!) {
        return -1;
      }
      return 0;
    });
  }

  updatevetement(v:makeup) {
    // console.log(p);
    this.supprimervetement(v);
    this.ajoutervetement(v);
    this.triervetements();
  }


  listeCategories():Categorie[] {
    return this.categories;
  }

consulterCategorie(id:number): Categorie{
        return this.categories.find(cat => cat.idCat  == id)!;
         }


}