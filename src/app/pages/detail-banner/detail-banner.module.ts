import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular/lazy';

import { DetailBannerPage } from './detail-banner.page';

const routes: Routes = [
  {
    path: '',
    component: DetailBannerPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [DetailBannerPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DetailBannerPageModule {}
