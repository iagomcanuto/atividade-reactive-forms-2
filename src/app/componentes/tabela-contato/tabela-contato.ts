import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-tabela-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tabela-contato.html'
})
export class TabelaContato {
  // O Input recebe a lista do pai
  @Input() contatos: any[] = [];
  
  // Os Outputs avisam o pai sobre as ações
  @Output() onExcluir = new EventEmitter<number>();
  @Output() onSalvarEdicao = new EventEmitter<{ index: number, contato: any }>();

  formEdicao: FormGroup;
  indexEdicao: number | null = null;

  constructor(private fb: FormBuilder) {
    this.formEdicao = this.fb.group({
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  solicitarExclusao(index: number): void {
    if (confirm('Tem certeza que deseja excluir este contato?')) {
      this.onExcluir.emit(index);
    }
  }

  habilitarEdicao(index: number, contato: any): void {
    this.indexEdicao = index;
    this.formEdicao.setValue({
      nome: contato.nome,
      telefone: contato.telefone,
      email: contato.email
    });
  }

  confirmarEdicao(): void {
    if (this.formEdicao.valid && this.indexEdicao !== null) {
      this.onSalvarEdicao.emit({
        index: this.indexEdicao,
        contato: this.formEdicao.value
      });
      this.indexEdicao = null;
    }
  }

  cancelarEdicao(): void {
    this.indexEdicao = null;
  }
}