import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // Obrigatório para habilitar as rotas
  templateUrl: './app.html' // ou app.component.html
})
export class App {
  title = 'agenda-contatos';
}