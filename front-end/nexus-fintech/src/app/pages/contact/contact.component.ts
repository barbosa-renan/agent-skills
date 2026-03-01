import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <main>
      <div class="container my-5">
        <div class="row">
          <!-- Left Column - Info -->
          <div class="col-md-5 mb-4">
            <h2>Entre em contato</h2>
            <p>Nossa equipe de especialistas está pronta para entender os desafios da sua instituição.</p>

            <ul class="list-group list-group-flush mt-4">
              <li class="list-group-item">
                <strong>📧 E-mail</strong><br />
                <a href="mailto:contato&#64;nexusai.com.br">contato&#64;nexusai.com.br</a>
              </li>
              <li class="list-group-item">
                <strong>📍 Endereço</strong><br />
                Av. Faria Lima, 3477 — Itaim Bibi, São Paulo
              </li>
              <li class="list-group-item">
                <strong>🕒 Horário de Atendimento</strong><br />
                Segunda a sexta, 9h – 18h
              </li>
              <li class="list-group-item">
                <strong>🚀 Demonstração Gratuita</strong><br />
                Teste por 30 dias, sem cartão de crédito
              </li>
            </ul>
          </div>

          <!-- Right Column - Form -->
          <div class="col-md-7">
            <!-- Form -->
            <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!isSubmitted">
              <div class="mb-3">
                <label for="name" class="form-label">Nome</label>
                <input
                  type="text"
                  class="form-control"
                  id="name"
                  formControlName="name"
                  [class.is-invalid]="isFieldInvalid('name')"
                />
                <div class="invalid-feedback" *ngIf="isFieldInvalid('name')">
                  O nome é obrigatório.
                </div>
              </div>

              <div class="mb-3">
                <label for="role" class="form-label">Cargo</label>
                <input
                  type="text"
                  class="form-control"
                  id="role"
                  formControlName="role"
                  [class.is-invalid]="isFieldInvalid('role')"
                />
              </div>

              <div class="mb-3">
                <label for="email" class="form-label">E-mail corporativo</label>
                <input
                  type="email"
                  class="form-control"
                  id="email"
                  formControlName="email"
                  [class.is-invalid]="isFieldInvalid('email')"
                />
                <div class="invalid-feedback" *ngIf="isFieldInvalid('email')">
                  <span *ngIf="form.get('email')?.errors?.['required']">O e-mail é obrigatório.</span>
                  <span *ngIf="form.get('email')?.errors?.['email']">Digite um e-mail válido.</span>
                </div>
              </div>

              <div class="mb-3">
                <label for="company" class="form-label">Empresa</label>
                <input
                  type="text"
                  class="form-control"
                  id="company"
                  formControlName="company"
                  [class.is-invalid]="isFieldInvalid('company')"
                />
                <div class="invalid-feedback" *ngIf="isFieldInvalid('company')">
                  A empresa é obrigatória.
                </div>
              </div>

              <div class="mb-3">
                <label for="segment" class="form-label">Segmento</label>
                <select
                  class="form-select"
                  id="segment"
                  formControlName="segment"
                  [class.is-invalid]="isFieldInvalid('segment')"
                >
                  <option value="">Selecione um segmento</option>
                  <option value="banco-digital">Banco Digital</option>
                  <option value="corretora">Corretora de Valores</option>
                  <option value="gestora">Gestora de Fundos</option>
                  <option value="fintech-credito">Fintech de Crédito</option>
                  <option value="family-office">Family Office</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div class="mb-3">
                <label for="message" class="form-label">Mensagem</label>
                <textarea
                  class="form-control"
                  id="message"
                  rows="5"
                  formControlName="message"
                  [class.is-invalid]="isFieldInvalid('message')"
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn btn-primary w-100"
                [disabled]="form.invalid"
              >
                Enviar mensagem
              </button>
            </form>

            <!-- Success Message -->
            <div class="alert alert-success" role="alert" *ngIf="isSubmitted">
              <h4 class="alert-heading">Mensagem enviada com sucesso!</h4>
              <p>Nossa equipe entrará em contato em até 4 horas úteis.</p>
              <button
                type="button"
                class="btn btn-outline-success"
                (click)="resetForm()"
              >
                Enviar outra mensagem
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [],
})
export class ContactComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    role: [''],
    email: ['', [Validators.required, Validators.email]],
    company: ['', Validators.required],
    segment: [''],
    message: [''],
  });

  isSubmitted = false;

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.form.valid) {
      this.isSubmitted = true;
      console.log('Form submitted:', this.form.value);
    }
  }

  resetForm() {
    this.form.reset();
    this.isSubmitted = false;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
