import { Component, computed, inject, signal, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StorageGlobal } from '../../../../servicios/storage-global';
import { IAnuncio } from '../../../../modelos/interfaces_ORM/ICliente';
import { DatePipe, NgStyle } from '@angular/common';

@Component({
  selector: 'app-detalles-anuncio',
  imports: [ DatePipe, NgStyle],
  templateUrl: './detalles-anuncio.html',
  styleUrl: './detalles-anuncio.css',
})
export class DetallesAnuncio {

  activatedRoute=inject(ActivatedRoute);
  storageGlobal=inject(StorageGlobal);

  datosCliente=this.storageGlobal.GetDatosCliente();
  anuncio:Signal<IAnuncio|undefined>=null!; //aqui cargaremos el anuncio a mostrar
  posActualImagen=signal(0);
  posImagenSeleccionada=signal(0);

  constructor() {
    const idAnuncio=this.activatedRoute.snapshot.paramMap.get('id');
    //en idAnuncio tengo el id del anuncio pasado por la ruta, se concatena: marca-modelo-talla-anioModelo-fechaCompra
    const [marca,modelo,talla,anioModelo,fecha]=idAnuncio!.split('-')
    this.anuncio=computed<IAnuncio|undefined>(
                              () => this.datosCliente()!
                                        .misAnuncios
                                        .find( 
                                          (anuncio:IAnuncio) => { return anuncio.marca===marca && anuncio.modelo===modelo && anuncio.talla===talla && anuncio.anioModelo.toString()===anioModelo && anuncio.fechaCompra===parseInt(fecha);} 
                                        ) 
                          );
  }

  SeleccionarImagen(arg0: number) {
    this.posImagenSeleccionada.set(arg0);}

  AvanzarImagen() {
    // this.posActualImagen.update( (posAntigua:number) => {
    //   if(this.anuncio() && this.anuncio()!.imagenes.length>0){
    //     return (posAntigua + 1) % this.anuncio()!.imagenes.length;
    //   } else {
    //     return 0;
    //   }
    // });
    this.posActualImagen.update( 
      (posAntigua:number) => {
        const nuevaPos=posAntigua + 1;
        if(nuevaPos >= this.anuncio()!.imagenes.length){
          return 0;
        } else {
          return nuevaPos;
        }
    });

  }

  RetrocederImagen() {
    // this.posActualImagen.update( (posAntigua:number) => {
    //   if(this.anuncio() && this.anuncio()!.imagenes.length>0){
    //     return (posAntigua - 1 + this.anuncio()!.imagenes.length) % this.anuncio()!.imagenes.length;
    //   } else {
    //     return 0;
    //   }
    // });
    this.posActualImagen.update( 
      (posAntigua:number) => {
        const nuevaPos=posAntigua - 1;
        if(nuevaPos < 0){
          return 0; //this.anuncio()!.imagenes.length - 1; <--- si queremos que vuelva a la ultima imagen
        } else {
          return nuevaPos;
        }
    });
  }
}
