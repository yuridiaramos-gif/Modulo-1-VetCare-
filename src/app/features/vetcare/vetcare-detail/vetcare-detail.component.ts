import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServicioVetCare, VetCareService } from '../vetcare.service';

@Component({
  selector: 'ns-vetcare-detail',
  templateUrl: './vetcare-detail.component.html',
})
export class VetCareDetailComponent implements OnInit {
  servicio?: ServicioVetCare;

  constructor(
    private route: ActivatedRoute,
    private vetCareService: VetCareService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.servicio = this.vetCareService.obtenerServicioPorId(id);
  }
}
