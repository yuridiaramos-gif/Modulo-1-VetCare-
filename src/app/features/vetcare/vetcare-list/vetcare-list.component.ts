import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { ServicioVetCare, VetCareService } from '../vetcare.service';

@Component({
  selector: 'ns-vetcare-list',
  templateUrl: './vetcare-list.component.html',
})
export class VetCareListComponent implements OnInit {
  servicios: ServicioVetCare[] = [];
  avisoPlataforma?: string;

  constructor(private vetCareService: VetCareService) {}

  ngOnInit(): void {
    this.servicios = this.vetCareService.obtenerServicios();

    if (isAndroid) {
      this.avisoPlataforma = 'Modulo 1 VetCare - Android activo';
    }
  }
}
