import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormContato } from '../../componentes/form-contato/form-contato';
import { TabelaContato } from '../../componentes/tabela-contato/tabela-contato';

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [CommonModule, FormContato, TabelaContato],
  templateUrl: './agenda.html'
})
export class Agenda {
  contatos: any[] = [];

  adicionarContato(novoContato: any): void {
    this.contatos.push(novoContato);
  }

  removerContato(index: number): void {
    this.contatos.splice(index, 1);
  }

  atualizarContato(evento: { index: number, contato: any }): void {
    this.contatos[evento.index] = evento.contato;
  }
}