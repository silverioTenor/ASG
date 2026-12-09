import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  { 
    path: 'login', 
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule),
    canActivate: [LoginGuard]
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule), canActivate: [AuthGuard]
  },
  { 
    path: 'details', 
    loadChildren: () => import('./pages/details/details.module').then(m => m.DetailsPageModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'details/:id', 
    loadChildren: () => import('./pages/details/details.module').then(m => m.DetailsPageModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'services', 
    loadChildren: () => import('./pages/services/services.module').then(m => m.ServicesPageModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'password', 
    loadChildren: () => import('./pages/password/password.module').then(m => m.PasswordPageModule),
    canActivate: [LoginGuard]
   },
  { 
    path: 'add-products', 
    loadChildren: () => import('./pages/add-products/add-products.module').then(m => m.AddProductsPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'add-products/:id',
    loadChildren: () => import('./pages/add-products/add-products.module').then(m => m.AddProductsPageModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'products', 
    loadChildren: () => import('./pages/products/products.module').then(m => m.ProductsPageModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'detail-banner', 
    loadChildren: () => import('./pages/detail-banner/detail-banner.module').then(m => m.DetailBannerPageModule),
    canActivate: [AuthGuard]
  },




];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
