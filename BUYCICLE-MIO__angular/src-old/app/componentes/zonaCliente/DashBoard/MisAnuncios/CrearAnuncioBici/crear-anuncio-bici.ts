import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-crear-anuncio-bici',
  imports: [],
  templateUrl: './crear-anuncio-bici.html',
  styleUrl: './crear-anuncio-bici.css',
})
export class CrearAnuncioBici {
  tallas: string[] = Array.from({length:20},( _,pos)=>(pos + 42).toString()).concat(['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL','XXXL']);
  tiposBici: string[] = ["Carretera","Triatlon o contrarreloj","Gravel","Montaña","Urbana y paseo"];
  colores: string[] = ["Negro","Blanco","Gris","Rojo","Azul","Verde","Naranja","Morado"];
  tiposCambio: string[] = ["Electronico","Manual"];
  tiposFreno: string[] = ["Disco","Zapata", "Tambor"];
  tiposRuedas: string[] = ["Carbono","Aluminio", "Acero"];
  marca = '';
  modelo = '';
  talla = '';
  color = '';
  anioModelo = '';
  fechaCompra = '';
  materialCuadro = '';
  tipoCambio = '';
  grupoCambio = '';
  tipoFreno = '';
  modeloFrenos = '';
  tipoRuedas = '';
  modeloRuedas = '';
  precioOriginal = '';
  tieneFactura = false;
  condicion = '';
  detallesAdicionales = '';
  precioVenta = '';

  
  previewImagenes: string[] = [
    '/images/previsualizador_imagenes_anuncio_placeholder.png',
    '/images/previsualizador_imagenes_anuncio_placeholder.png',
    '/images/previsualizador_imagenes_anuncio_placeholder.png'
  ];


  getOptions(arr: string[]): string {
    return arr.map(v => `<option value="${v}">${v}</option>`).join('');
  }

}
