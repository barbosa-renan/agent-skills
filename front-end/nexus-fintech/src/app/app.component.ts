import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <router-outlet></router-outlet>
    <footer class="bg-dark text-white text-center py-3 mt-5">
      <div class="container">
        <p class="mb-0">© 2025 Nexus AI Tecnologia Financeira Ltda. Todos os direitos reservados.</p>
        <p class="mb-0"><small>CNPJ 45.678.901/0001-23 · Autorizado pelo Banco Central</small></p>
      </div>
    </footer>
  `,
  styles: [],
})
export class AppComponent {
  title = 'nexus-ai';
}
