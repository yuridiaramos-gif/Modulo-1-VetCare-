import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { VetCareRoutingModule } from './vetcare-routing.module';
import { VetCareListComponent } from './vetcare-list/vetcare-list.component';
import { VetCareDetailComponent } from './vetcare-detail/vetcare-detail.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    VetCareRoutingModule,
  ],
  declarations: [
    VetCareListComponent,
    VetCareDetailComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class VetCareModule {}
