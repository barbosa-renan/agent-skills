import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <main>
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Fale conosco</span>
            <h1 class="section-title">Entre em contato</h1>
            <p class="section-subtitle">
              Nossa equipe de especialistas está pronta para entender os desafios da sua instituição.
            </p>
          </div>

          <div class="contact-layout">
            <!-- Info Panel -->
            <div class="contact-info">
              <div class="contact-item">
                <span class="contact-icon">✉</span>
                <div>
                  <p class="contact-item-label">E-mail</p>
                  <a class="contact-item-value" href="mailto:contato&#64;nexusai.com.br">
                    contato&#64;nexusai.com.br
                  </a>
                </div>
              </div>

              <div class="contact-item">
                <span class="contact-icon">📍</span>
                <div>
                  <p class="contact-item-label">Endereço</p>
                  <p class="contact-item-value">Av. Faria Lima, 3477 — Itaim Bibi, São Paulo</p>
                </div>
              </div>

              <div class="contact-item">
                <span class="contact-icon">🕒</span>
                <div>
                  <p class="contact-item-label">Horário de Atendimento</p>
                  <p class="contact-item-value">Segunda a sexta, 9h – 18h</p>
                </div>
              </div>

              <div class="contact-item contact-item-highlight">
                <span class="contact-icon">🚀</span>
                <div>
                  <p class="contact-item-label">Demonstração Gratuita</p>
                  <p class="contact-item-value">Teste por 30 dias, sem cartão de crédito</p>
                </div>
              </div>
            </div>

            <!-- Form Panel -->
            <div class="contact-form-panel">
              <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!isSubmitted">
                <div class="form-row">
                  <div class="form-group">
                    <label class="input-label" for="name">Nome *</label>
                    <input
                      class="input"
                      [class.error]="isFieldInvalid('name')"
                      type="text"
                      id="name"
                      formControlName="name"
                      placeholder="Seu nome completo"
                    />
                    <span class="input-error" *ngIf="isFieldInvalid('name')">O nome é obrigatório.</span>
                  </div>

                  <div class="form-group">
                    <label class="input-label" for="role">Cargo</label>
                    <input
                      class="input"
                      type="text"
                      id="role"
                      formControlName="role"
                      placeholder="Ex: CFO, Head de TI"
                    />
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label class="input-label" for="email">E-mail corporativo *</label>
                    <input
                      class="input"
                      [class.error]="isFieldInvalid('email')"
                      type="email"
                      id="email"
                      formControlName="email"
                      placeholder="voce@empresa.com.br"
                    />
                    <span class="input-error" *ngIf="isFieldInvalid('email')">
                      <ng-container *ngIf="form.get('email')?.errors?.['required']">O e-mail é obrigatório.</ng-container>
                      <ng-container *ngIf="form.get('email')?.errors?.['email']">Digite um e-mail válido.</ng-container>
                    </span>
                  </div>

                  <div class="form-group">
                    <label class="input-label" for="company">Empresa *</label>
                    <input
                      class="input"
                      [class.error]="isFieldInvalid('company')"
                      type="text"
                      id="company"
                      formControlName="company"
                      placeholder="Nome da instituição"
                    />
                    <span class="input-error" *ngIf="isFieldInvalid('company')">A empresa é obrigatória.</span>
                  </div>
                </div>

                <div class="form-group">
                  <label class="input-label" for="segment">Segmento</label>
                  <div class="select-wrapper">
                    <select class="input select" id="segment" formControlName="segment">
                      <option value="">Selecione um segmento</option>
                      <option value="banco-digital">Banco Digital</option>
                      <option value="corretora">Corretora de Valores</option>
                      <option value="gestora">Gestora de Fundos</option>
                      <option value="fintech-credito">Fintech de Crédito</option>
                      <option value="family-office">Family Office</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label class="input-label" for="message">Mensagem</label>
                  <textarea
                    class="input"
                    id="message"
                    rows="5"
                    formControlName="message"
                    placeholder="Conte-nos sobre os desafios da sua instituição..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="btn-primary btn-full"
                  [disabled]="form.invalid"
                >
                  Enviar mensagem
                </button>
              </form>

              <!-- Success State -->
              <div class="success-state" *ngIf="isSubmitted">
                <div class="success-icon">✓</div>
                <h3 class="success-title">Mensagem enviada!</h3>
                <p class="success-body">Nossa equipe entrará em contato em até 4 horas úteis.</p>
                <button class="btn-ghost" (click)="resetForm()">Enviar outra mensagem</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .contact-layout {
      display: grid;
      grid-template-columns: 5fr 7fr;
      gap: var(--space-12);
      align-items: start;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }

    .contact-item {
      display: flex;
      gap: var(--space-4);
      padding: var(--space-5) var(--space-5);
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      transition: background var(--duration-base), border-color var(--duration-base);
    }

    .contact-item:hover {
      background: var(--color-bg-surface);
      border-color: var(--color-border-subtle);
    }

    .contact-item-highlight {
      background: var(--color-brand-100);
      border-color: var(--color-border-brand);
    }

    .contact-item-highlight:hover {
      background: var(--color-brand-100);
    }

    .contact-icon {
      font-size: 20px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .contact-item-label {
      font-size: var(--text-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-muted);
      margin: 0 0 var(--space-1);
    }

    .contact-item-value {
      font-size: var(--text-base);
      color: var(--color-text-primary);
      margin: 0;
      text-decoration: none;
    }

    a.contact-item-value:hover {
      color: var(--color-brand-500);
    }

    .contact-form-panel {
      background: var(--color-bg-surface);
      border: 1px solid var(--color-border-subtle);
      border-radius: var(--radius-xl);
      padding: var(--space-8);
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-5);
    }

    .success-state {
      text-align: center;
      padding: var(--space-12) var(--space-8);
    }

    .success-icon {
      width: 56px;
      height: 56px;
      background: var(--color-brand-100);
      border: 1px solid var(--color-border-brand);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: var(--color-brand-500);
      margin: 0 auto var(--space-5);
    }

    .success-title {
      font-size: var(--text-xl);
      font-weight: 700;
      margin: 0 0 var(--space-3);
    }

    .success-body {
      color: var(--color-text-secondary);
      margin: 0 0 var(--space-8);
    }

    @media (max-width: 768px) {
      .contact-layout { grid-template-columns: 1fr; gap: var(--space-8); }
      .form-row { grid-template-columns: 1fr; }
      .contact-form-panel { padding: var(--space-6); }
    }
  `],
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
