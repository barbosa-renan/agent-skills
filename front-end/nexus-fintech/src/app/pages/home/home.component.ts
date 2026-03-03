import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <main>
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="container">
          <span class="section-tag">Plataforma de IA Financeira</span>
          <h1 class="hero-title">
            Decisões financeiras<br>
            movidas por <span class="brand-accent">inteligência</span>
          </h1>
          <p class="hero-subtitle">
            O Nexus AI analisa mercados, gerencia riscos e automatiza operações
            com modelos de machine learning de última geração — em tempo real.
          </p>
          <div class="hero-actions">
            <a class="btn-primary btn-lg" routerLink="/contact">Agendar demo</a>
            <button class="btn-ghost btn-lg">Conheça a plataforma</button>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="section section-sm">
        <div class="container">
          <div class="grid grid-3">
            <div class="stat-card">
              <p class="stat-label">Ativos gerenciados</p>
              <p class="stat-value">R$42B+</p>
              <p class="stat-description">em ativos sob gestão automatizada</p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Disponibilidade</p>
              <p class="stat-value">99,97%</p>
              <p class="stat-description">uptime garantido por SLA</p>
            </div>
            <div class="stat-card">
              <p class="stat-label">Performance</p>
              <p class="stat-value">2,1ms</p>
              <p class="stat-description">latência média de execução</p>
            </div>
          </div>
        </div>
      </section>

      <hr class="section-divider">

      <!-- Features Section -->
      <section class="section">
        <div class="container">
          <div class="section-header centered">
            <span class="section-tag">Funcionalidades</span>
            <h2 class="section-title">Tudo que você precisa para operar com inteligência</h2>
            <p class="section-subtitle">
              Uma plataforma completa para instituições financeiras que buscam vantagem competitiva real.
            </p>
          </div>

          <div class="grid grid-3">
            <div class="card-feature">
              <div class="card-feature-icon">📈</div>
              <h3 class="card-feature-title">Análise Preditiva</h3>
              <p class="card-feature-text">
                Modelos treinados em 15 anos de dados históricos do mercado brasileiro preveem movimentos de ativos com alta precisão.
              </p>
            </div>

            <div class="card-feature">
              <div class="card-feature-icon">🛡️</div>
              <h3 class="card-feature-title">Gestão de Riscos</h3>
              <p class="card-feature-text">
                Algoritmos de detecção de anomalias identificam exposições e fraudes antes que se tornem problemas críticos.
              </p>
            </div>

            <div class="card-feature">
              <div class="card-feature-icon">⚡</div>
              <h3 class="card-feature-title">Execução Automatizada</h3>
              <p class="card-feature-text">
                Ordens executadas automaticamente com base em estratégias personalizadas, integrando B3, Tesouro e FIIs.
              </p>
            </div>

            <div class="card-feature">
              <div class="card-feature-icon">💬</div>
              <h3 class="card-feature-title">Assistente Financeiro</h3>
              <p class="card-feature-text">
                Chat inteligente que responde consultas complexas sobre portfólio, regulação e mercado em linguagem natural.
              </p>
            </div>

            <div class="card-feature">
              <div class="card-feature-icon">🔗</div>
              <h3 class="card-feature-title">Open Finance Ready</h3>
              <p class="card-feature-text">
                Conecta-se nativamente ao ecossistema Open Finance do Banco Central para visão 360° das finanças do cliente.
              </p>
            </div>

            <div class="card-feature">
              <div class="card-feature-icon">📊</div>
              <h3 class="card-feature-title">Relatórios em Tempo Real</h3>
              <p class="card-feature-text">
                Dashboards customizáveis com dados ao vivo, benchmarks e simulações de cenários para tomada de decisão ágil.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .hero-section {
      position: relative;
      padding: 96px 0 80px;
      overflow: hidden;
    }

    .hero-glow {
      position: absolute;
      top: -120px;
      left: 50%;
      transform: translateX(-50%);
      width: 600px;
      height: 600px;
      background: radial-gradient(ellipse at center, rgba(0,200,150,0.12) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero-title {
      font-size: clamp(32px, 6vw, 56px);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.02em;
      margin: 0 0 var(--space-6);
      max-width: 720px;
    }

    .hero-subtitle {
      font-size: var(--text-lg);
      color: var(--color-text-secondary);
      max-width: 580px;
      margin: 0 0 var(--space-10);
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: var(--space-4);
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .hero-section { padding: 64px 0 48px; }
      .hero-actions { flex-direction: column; }
      .hero-actions button { width: 100%; justify-content: center; }
    }
  `],
})
export class HomeComponent {}
