import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { VetCareListComponent } from './vetcare-list/vetcare-list.component';
import { VetCareDetailComponent } from './vetcare-detail/vetcare-detail.component';

const routes: Routes = [
  { path: '', component: VetCareListComponent },
  { path: 'detalle/:id', component: VetCareDetailComponent },
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class VetCareRoutingModule {}
