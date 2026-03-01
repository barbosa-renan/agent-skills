import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main>
      <!-- Hero Section / Jumbotron -->
      <div class="container mt-5">
        <div class="p-5 mb-4 bg-light rounded-3">
          <div class="container-fluid py-5">
            <h1 class="display-4">Decisões financeiras movidas por inteligência</h1>
            <p class="lead">
              O Nexus AI analisa mercados, gerencia riscos e automatiza operações com modelos de machine learning de última
              geração — em tempo real.
            </p>
            <div class="btn-group" role="group">
              <button type="button" class="btn btn-primary btn-lg">Agendar demo</button>
              <button type="button" class="btn btn-outline-secondary btn-lg">Conheça a plataforma</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics Section -->
      <div class="container my-5">
        <div class="row">
          <div class="col-md-4 mb-4">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">R$42B+</h5>
                <p class="card-text">em ativos gerenciados</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">99,97%</h5>
                <p class="card-text">uptime garantido</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">2,1ms</h5>
                <p class="card-text">latência média</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Grid -->
      <div class="container my-5">
        <h2 class="text-center mb-5">Funcionalidades</h2>
        <div class="row row-cols-1 row-cols-md-3 g-4">
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">📈 Análise Preditiva</h5>
                <p class="card-text">
                  Modelos treinados em 15 anos de dados históricos do mercado brasileiro preveem movimentos de ativos com
                  alta precisão.
                </p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">🛡️ Gestão de Riscos</h5>
                <p class="card-text">
                  Algoritmos de detecção de anomalias identificam exposições e fraudes antes que se tornem problemas
                  críticos.
                </p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">⚡ Execução Automatizada</h5>
                <p class="card-text">
                  Ordens executadas automaticamente com base em estratégias personalizadas, integrando B3, Tesouro e FIIs.
                </p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">💬 Assistente Financeiro</h5>
                <p class="card-text">
                  Chat inteligente que responde consultas complexas sobre portfólio, regulação e mercado em linguagem
                  natural.
                </p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">🔗 Open Finance Ready</h5>
                <p class="card-text">
                  Conecta-se nativamente ao ecossistema Open Finance do Banco Central para visão 360° das finanças do
                  cliente.
                </p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">📊 Relatórios em Tempo Real</h5>
                <p class="card-text">
                  Dashboards customizáveis com dados ao vivo, benchmarks e simulações de cenários para tomada de decisão
                  ágil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [],
})
export class HomeComponent {}
