import { Component, computed, inject } from '@angular/core';
import { StorageGlobal } from '../../../../servicios/storage-global';
import { Router, RouterLink } from '@angular/router';
import { MiniAnuncio } from "./MiniAnuncio/mini-anuncio";
import { IAnuncio } from '../../../../modelos/interfaces_ORM/ICliente';

@Component({
  selector: 'app-mis-anuncios',
  imports: [RouterLink, MiniAnuncio],
  templateUrl: './mis-anuncios.html',
  styleUrl: './mis-anuncios.css',
})
export class MisAnuncios {
  router=inject(Router);
  storageGlobal=inject(StorageGlobal);

  datosCliente=this.storageGlobal.GetDatosCliente();
  misAnuncios=computed(()=> this.datosCliente() ? this.datosCliente()!.misAnuncios : [] );


  IrADetalles(anuncio: IAnuncio) {
    this.router.navigate(['/Productos/DetalleAnuncio', `${anuncio.marca}-${anuncio.modelo}-${anuncio.talla}-${anuncio.anioModelo}-${anuncio.fechaCompra}`]);
  }

}
