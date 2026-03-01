import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main>
      <div class="container my-5">
        <!-- Mission Section -->
        <section class="mb-5">
          <h1 class="mb-4">Sobre o Nexus AI</h1>
          <p class="lead">
            Nascemos em 2021 com a convicção de que ferramentas sofisticadas de análise financeira deveriam estar
            acessíveis a qualquer instituição, não apenas aos grandes bancos.
          </p>
          <p>
            Hoje somos a plataforma de IA mais adotada por fintechs, gestoras independentes e family offices no Brasil
            — processando mais de R$42 bilhões em ativos sob gestão automatizada.
          </p>
          <div class="mt-4">
            <span class="badge bg-primary me-2">Machine Learning</span>
            <span class="badge bg-primary me-2">Open Finance</span>
            <span class="badge bg-primary me-2">B3</span>
            <span class="badge bg-primary">Mercado Financeiro</span>
          </div>
        </section>

        <!-- Timeline Section -->
        <section class="mb-5">
          <h2 class="mb-4">Trajetória</h2>
          <table class="table table-striped table-bordered">
            <thead>
              <tr>
                <th style="width: 15%;">Ano</th>
                <th style="width: 25%;">Marco</th>
                <th>Descrição</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>2021</strong></td>
                <td>Fundação e Seed Round</td>
                <td>Fundado por ex-executivos de Impulso Finance e Finwise Bank com R$12M de seed. Primeiros modelos de análise de crédito com ML.</td>
              </tr>
              <tr>
                <td><strong>2022</strong></td>
                <td>Produto & Primeiros Clientes</td>
                <td>Lançamento do MVP. 18 fintechs onboarded. Série A de R$65M liderada pela Kaszek.</td>
              </tr>
              <tr>
                <td><strong>2023</strong></td>
                <td>Expansão da Plataforma</td>
                <td>Integração com Open Finance. Módulo de execução automatizada. Crescimento de 340% na base de clientes.</td>
              </tr>
              <tr>
                <td><strong>2024</strong></td>
                <td>Série B e Internacionalização</td>
                <td>R$280M em Série B. Abertura de escritórios em SP, Rio e expansão para Chile e Colômbia.</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- Team Section -->
        <section>
          <h2 class="mb-4">Nosso Time</h2>
          <div class="row row-cols-1 row-cols-md-4 g-3">
            <div class="col">
              <div class="card">
                <div class="card-body">
                  <div class="mb-3">
                    <span class="badge bg-secondary" style="font-size: 1.5rem; padding: 0.5rem 0.75rem;">RM</span>
                  </div>
                  <h6 class="card-subtitle text-muted mb-2">CEO & Co-founder</h6>
                  <h5 class="card-title">Dante Dalmazio</h5>
                  <p class="card-text small">
                    Ex-CTO do Finwise Bank. PhD em Ciência da Computação pela USP. 14 anos em mercado financeiro.
                  </p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card">
                <div class="card-body">
                  <div class="mb-3">
                    <span class="badge bg-secondary" style="font-size: 1.5rem; padding: 0.5rem 0.75rem;">LC</span>
                  </div>
                  <h6 class="card-subtitle text-muted mb-2">CTO & Co-founder</h6>
                  <h5 class="card-title">Jade Aquitis</h5>
                  <p class="card-text small">
                    Ex-Research Scientist do Google Brain. Especialista em modelos financeiros e PLN.
                  </p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card">
                <div class="card-body">
                  <div class="mb-3">
                    <span class="badge bg-secondary" style="font-size: 1.5rem; padding: 0.5rem 0.75rem;">FT</span>
                  </div>
                  <h6 class="card-subtitle text-muted mb-2">CPO</h6>
                  <h5 class="card-title">Franco Rocha</h5>
                  <p class="card-text small">
                    Ex-Product Lead da Ascent Pay. Responsável por inteligência de dados para 4M de investidores.
                  </p>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card">
                <div class="card-body">
                  <div class="mb-3">
                    <span class="badge bg-secondary" style="font-size: 1.5rem; padding: 0.5rem 0.75rem;">AS</span>
                  </div>
                  <h6 class="card-subtitle text-muted mb-2">Chief Risk Officer</h6>
                  <h5 class="card-title">Olívia Borges</h5>
                  <p class="card-text small">
                    Economista pela FGV, ex-Banco Central. Especialista em regulação financeira e compliance para IA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  `,
  styles: [],
})
export class AboutComponent {}
