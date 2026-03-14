import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { AmbientesComponent } from './features/ambientes/ambientes.component';
import { FichasComponent } from './features/fichas/fichas.component';
import { InstructoresComponent } from './features/instructores/instructores.component';
import { HorariosComponent } from './features/horarios/horarios.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'ambientes', component: AmbientesComponent },
  { path: 'fichas', component: FichasComponent },
  { path: 'instructores', component: InstructoresComponent },
  { path: 'horarios', component: HorariosComponent },
];
