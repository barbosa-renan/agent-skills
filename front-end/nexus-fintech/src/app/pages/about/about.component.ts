import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main>
      <!-- Mission Section -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Nossa história</span>
            <h1 class="section-title">Sobre o Nexus<span class="brand-accent">AI</span></h1>
          </div>

          <div class="about-mission">
            <p class="mission-lead">
              Nascemos em 2021 com a convicção de que ferramentas sofisticadas de análise financeira
              deveriam estar acessíveis a qualquer instituição, não apenas aos grandes bancos.
            </p>
            <p class="mission-body">
              Hoje somos a plataforma de IA mais adotada por fintechs, gestoras independentes e
              family offices no Brasil — processando mais de R$42 bilhões em ativos sob gestão automatizada.
            </p>
            <div class="tag-group">
              <span class="tag">Machine Learning</span>
              <span class="tag">Open Finance</span>
              <span class="tag">B3</span>
              <span class="tag">Mercado Financeiro</span>
            </div>
          </div>
        </div>
      </section>

      <hr class="section-divider">

      <!-- Timeline Section -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Trajetória</span>
            <h2 class="section-title">De startup a líder de mercado</h2>
          </div>

          <div class="timeline">
            <div class="timeline-card">
              <p class="timeline-year">2021</p>
              <div>
                <p class="timeline-milestone">Fundação e Seed Round</p>
                <p class="timeline-desc">
                  Fundado por ex-executivos de Impulso Finance e Finwise Bank com R$12M de seed.
                  Primeiros modelos de análise de crédito com ML.
                </p>
              </div>
            </div>

            <div class="timeline-card">
              <p class="timeline-year">2022</p>
              <div>
                <p class="timeline-milestone">Produto & Primeiros Clientes</p>
                <p class="timeline-desc">
                  Lançamento do MVP. 18 fintechs onboarded. Série A de R$65M liderada pela Kaszek.
                </p>
              </div>
            </div>

            <div class="timeline-card">
              <p class="timeline-year">2023</p>
              <div>
                <p class="timeline-milestone">Expansão da Plataforma</p>
                <p class="timeline-desc">
                  Integração com Open Finance. Módulo de execução automatizada.
                  Crescimento de 340% na base de clientes.
                </p>
              </div>
            </div>

            <div class="timeline-card">
              <p class="timeline-year">2024</p>
              <div>
                <p class="timeline-milestone">Série B e Internacionalização</p>
                <p class="timeline-desc">
                  R$280M em Série B. Abertura de escritórios em SP, Rio e expansão para Chile e Colômbia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr class="section-divider">

      <!-- Team Section -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Time</span>
            <h2 class="section-title">Quem constrói o Nexus AI</h2>
          </div>

          <div class="grid grid-4">
            <div class="team-card">
              <div class="team-avatar">DD</div>
              <p class="team-role">CEO & Co-founder</p>
              <h3 class="team-name">Dante Dalmazio</h3>
              <p class="team-bio">Ex-CTO do Finwise Bank. PhD em Ciência da Computação pela USP. 14 anos em mercado financeiro.</p>
            </div>

            <div class="team-card">
              <div class="team-avatar">JA</div>
              <p class="team-role">CTO & Co-founder</p>
              <h3 class="team-name">Jade Aquitis</h3>
              <p class="team-bio">Ex-Research Scientist do Google Brain. Especialista em modelos financeiros e PLN.</p>
            </div>

            <div class="team-card">
              <div class="team-avatar">FR</div>
              <p class="team-role">CPO</p>
              <h3 class="team-name">Franco Rocha</h3>
              <p class="team-bio">Ex-Product Lead da Ascent Pay. Responsável por inteligência de dados para 4M de investidores.</p>
            </div>

            <div class="team-card">
              <div class="team-avatar">OB</div>
              <p class="team-role">Chief Risk Officer</p>
              <h3 class="team-name">Olívia Borges</h3>
              <p class="team-bio">Economista pela FGV, ex-Banco Central. Especialista em regulação financeira e compliance para IA.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .about-mission {
      max-width: 720px;
    }

    .mission-lead {
      font-size: var(--text-lg);
      color: var(--color-text-primary);
      line-height: 1.6;
      margin: 0 0 var(--space-5);
      font-weight: 500;
    }

    .mission-body {
      font-size: var(--text-md);
      color: var(--color-text-secondary);
      line-height: 1.7;
      margin: 0 0 var(--space-8);
    }

    .tag-group {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
    }

    .timeline {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  `],
})
export class AboutComponent {}
