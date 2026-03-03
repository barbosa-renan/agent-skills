import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="page-content">
      <router-outlet></router-outlet>
    </div>
    <footer class="app-footer">
      <div class="container">
        <p class="footer-brand"><span>Nexus</span><span class="brand-accent">AI</span></p>
        <p class="footer-legal">© 2025 Nexus AI Tecnologia Financeira Ltda. Todos os direitos reservados.</p>
        <p class="footer-legal">CNPJ 45.678.901/0001-23 · Autorizado pelo Banco Central</p>
      </div>
    </footer>
  `,
  styles: [],
})
export class AppComponent {
  title = 'nexus-ai';
}
