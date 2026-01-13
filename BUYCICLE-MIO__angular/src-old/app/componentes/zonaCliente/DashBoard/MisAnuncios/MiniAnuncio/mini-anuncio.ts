import { Component, Input } from '@angular/core';
import { IAnuncio } from '../../../../../modelos/interfaces_ORM/ICliente';

@Component({
  selector: 'app-mini-anuncio',
  imports: [],
  templateUrl: './mini-anuncio.html',
  styleUrl: './mini-anuncio.css',
})
export class MiniAnuncio {
  @Input() anuncio: IAnuncio | null = null;
}
