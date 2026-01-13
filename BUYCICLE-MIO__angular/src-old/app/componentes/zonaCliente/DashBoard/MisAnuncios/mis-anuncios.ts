import { Component, computed, inject, signal } from '@angular/core';
import { StorageGlobal } from '../../../../servicios/storage-global';
import { RouterLink } from '@angular/router';
import ICliente, { IAnuncio } from '../../../../modelos/interfaces_ORM/ICliente';
import { MiniAnuncio } from "./MiniAnuncio/mini-anuncio";

@Component({
  selector: 'app-mis-anuncios',
  imports: [RouterLink, MiniAnuncio],
  templateUrl: './mis-anuncios.html',
  styleUrl: './mis-anuncios.css',
})
export class MisAnuncios {
  
private storage = inject(StorageGlobal);

  // Estado de la pestaña actual
  estadoActivo = signal('Todos');

  // Computed para anuncios filtrados según estadoActivo
  anunciosFiltrados = computed(() => {
    const cliente = this.storage.GetDatosCliente()();
    if (!cliente || !cliente.misAnuncios) return [];
    const anuncios = cliente.misAnuncios;
    const estado = this.estadoActivo();
    if (estado === 'Todos') return anuncios;
    return anuncios.filter(a => {
      if (estado === 'Borradores') return a.estadoAnuncio === 'Borrador';
      if (estado === 'En revisión') return a.estadoAnuncio === 'En revision';
      return a.estadoAnuncio === estado;
    });
  });

  // Para comprobar si hay anuncios
  hayAnuncios = computed(() => this.anunciosFiltrados().length > 0);

  cambiarEstado(estado: string) {
    this.estadoActivo.set(estado);
  }

  // Devuelve un anuncio concreto según índice
  getAnuncio(index: number): IAnuncio | null {
    const anuncios = this.anunciosFiltrados();
    return anuncios[index] || null;
  }
}
