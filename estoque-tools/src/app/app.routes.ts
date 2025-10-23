import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { ProdRegComponent } from './prod-reg/prod-reg.component';
import { StockMgmtComponent } from './stock-mgmt/stock-mgmt.component';
import { UserRegComponent } from './user-reg/user-reg';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProdRegComponent },
  { path: 'stock', component: StockMgmtComponent },
  { path: 'register', component: UserRegComponent }
];
