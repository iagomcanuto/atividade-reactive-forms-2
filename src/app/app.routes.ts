import { Routes } from '@angular/router';
import { Agenda } from './pages/agenda/agenda'; 

export const routes: Routes = [
  { path: '', redirectTo: 'agenda', pathMatch: 'full' },
  { path: 'agenda', component: Agenda },
  { path: '**', redirectTo: 'agenda' }
];