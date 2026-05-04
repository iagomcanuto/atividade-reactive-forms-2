import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-contato.html'
})
export class FormContato {
  formAgenda: FormGroup;
  
  @Output() onInserir = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this.formAgenda = this.fb.group({
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  inserir(): void {
    if (this.formAgenda.valid) {
      // Emite o objeto preenchido para cima
      this.onInserir.emit(this.formAgenda.value);
      this.formAgenda.reset(); // Limpa a própria tela
    }
  }
}