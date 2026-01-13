import { Component } from '@angular/core';

@Component({
  selector: 'app-crear-anuncio-bici',
  imports: [],
  templateUrl: './crear-anuncio-bici.html',
  styleUrl: './crear-anuncio-bici.css',
})
export class CrearAnuncioBici {
  tallas: string[] = Array.from({length:20},( _,pos)=>(pos + 42).toString()).concat(['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL','XXXL']);
}
