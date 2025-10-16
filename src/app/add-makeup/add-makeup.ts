import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { makeup } from '../model/makeup.model';
import { makeupService } from '../service/makeup';
import { Categorie } from '../model/categorie.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-makeup',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-makeup.html'
})
export class AddmakeupComponent implements OnInit {

  newmakeup = new makeup();
  message! : string;
  categories! : Categorie[];
  newIdCat! : number;
  newCategorie! : Categorie;


  constructor(private makeupService: makeupService,
              private router :Router
   ) {}



  ngOnInit() {
    this.categories = this.makeupService.listeCategories();
  }


  addmakeup(){this.newCategorie = this.makeupService.consulterCategorie(this.newIdCat);
    this.newmakeup.categorie = this.newCategorie;
    this.makeupService.ajoutermakeup(this.newmakeup);
    this.router.navigate(['makeup']);

  }

}