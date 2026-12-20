import { Injectable } from '@angular/core';

export interface ServicioVetCare {
  id: number;
  nombre: string;
  especie: string;
  precio: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root',
})
export class VetCareService {
  private servicios: ServicioVetCare[] = [
    {
      id: 1,
      nombre: 'Consulta General',
      especie: 'Perros y gatos',
      precio: 350,
      descripcion: 'Revision fisica completa, temperatura y plan preventivo.',
    },
    {
      id: 2,
      nombre: 'Vacunacion',
      especie: 'Cachorros y adultos',
      precio: 480,
      descripcion: 'Aplicacion de refuerzos vigentes con registro en cartilla.',
    },
    {
      id: 3,
      nombre: 'Cuidado Topico',
      especie: 'Mascotas',
      precio: 290,
      descripcion: 'Limpieza de zona afectada, vendaje ligero y seguimiento.',
    },
  ];

  obtenerServicios(): ServicioVetCare[] {
    return this.servicios;
  }

  obtenerServicioPorId(id: number): ServicioVetCare | undefined {
    return this.servicios.find((item) => item.id === id);
  }
}
