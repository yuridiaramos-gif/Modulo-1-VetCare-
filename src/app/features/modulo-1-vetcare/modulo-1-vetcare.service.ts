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
export class Modulo1VetCareService {
  private servicios: ServicioVetCare[] = [
    {
      id: 1,
      nombre: 'Consulta General',
      especie: 'Perros y gatos',
      precio: 350,
      descripcion: 'Revisión física completa, temperatura, auscultación y plan preventivo.',
    },
    {
      id: 2,
      nombre: 'Esquema de Vacunación',
      especie: 'Cachorros y adultos',
      precio: 480,
      descripcion: 'Aplicación de refuerzos vigentes con registro en cartilla.',
    },
    {
      id: 3,
      nombre: 'Curación y Cuidado Tópico',
      especie: 'Mascotas',
      precio: 290,
      descripcion: 'Limpieza de zona afectada, vendaje ligero y seguimiento de recuperación.',
    },
  ];

  obtenerServicios(): ServicioVetCare[] {
    return this.servicios;
  }

  obtenerServicioPorId(id: number): ServicioVetCare | undefined {
    return this.servicios.find((s) => s.id === id);
  }
}
