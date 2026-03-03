import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="app-navbar">
      <div class="navbar-inner">
        <a class="navbar-brand" routerLink="/">
          <span>Nexus</span><span class="brand-accent">AI</span>
        </a>

        <button
          class="navbar-toggler"
          type="button"
          (click)="toggleMenu()"
          [attr.aria-expanded]="menuOpen"
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="navbar-menu" [class.open]="menuOpen">
          <ul class="navbar-links">
            <li>
              <a
                class="nav-link"
                routerLink="/"
                routerLinkActive="active"
                [routerLinkActiveOptions]="{ exact: true }"
                (click)="menuOpen = false"
              >Home</a>
            </li>
            <li>
              <a
                class="nav-link"
                routerLink="/about"
                routerLinkActive="active"
                (click)="menuOpen = false"
              >Sobre</a>
            </li>
            <li>
              <a
                class="nav-link"
                routerLink="/contact"
                routerLinkActive="active"
                (click)="menuOpen = false"
              >Contato</a>
            </li>
          </ul>
          <div class="navbar-cta">
            <button class="btn-primary btn-sm">Começar agora</button>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [],
})
export class NavbarComponent {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
