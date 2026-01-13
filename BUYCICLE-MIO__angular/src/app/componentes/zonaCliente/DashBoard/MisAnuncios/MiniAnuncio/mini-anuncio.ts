import { Component, input } from '@angular/core';
import { IAnuncio } from '../../../../../modelos/interfaces_ORM/ICliente';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-mini-anuncio',
  imports: [ DatePipe],
  templateUrl: './mini-anuncio.html',
  styleUrl: './mini-anuncio.css',
})
export class MiniAnuncio {
  anuncio=input<IAnuncio>();
}
