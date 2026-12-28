# index.html  
<!DOCTYPE html>  
<html lang="pt-BR">  
<head>  
  <meta charset="UTF-8" />  
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />  
  <title>Study Space ENEM 2027</title>  
  <link rel="preconnect" href="https://fonts.googleapis.com" />  
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />  
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap" rel="stylesheet" />  
  <style>  
    :root {  
      --bg-cream: #fbf6f0;  
      --bg-panel: #fffdf9;  
      --bg-soft: #f5ece3;  
      --bg-rose: #f8e8e6;  
      --bg-sage: #eaf2ec;  
      --bg-sky: #e8eff7;  
      --bg-butter: #fbf2d8;  
      --ink: #382e2a;  
      --muted: #766862;  
      --line: #e9ddd2;  
      --accent: #c97b63;  
      --accent-dark: #a65d47;  
      --sage: #5f856b;  
      --sky: #55789c;  
      --gold: #9b7726;  
      --shadow: 0 8px 24px rgba(56, 46, 42, 0.05);  
      --radius: 18px;  
      --radius-sm: 12px;  
    }  
  
    * {  
      box-sizing: border-box;  
    }  
  
    body {  
      margin: 0;  
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;  
      background: linear-gradient(180deg, #fdf8f3 0%, var(--bg-cream) 100%);  
      color: var(--ink);  
      line-height: 1.55;  
      min-height: 100vh;  
    }  
  
    h1, h2, h3, .brand-title {  
      font-family: 'Playfair Display', Georgia, serif;  
      margin: 0;  
      font-weight: 700;  
      letter-spacing: -0.01em;  
    }  
  
    .app-shell {  
      max-width: 1180px;  
      margin: 0 auto;  
      padding: 24px 18px 56px;  
    }  
  
    .topbar {  
      background: var(--bg-panel);  
      border: 1px solid var(--line);  
      border-radius: 22px;  
      padding: 20px 24px;  
      box-shadow: var(--shadow);  
      display: flex;  
      flex-wrap: wrap;  
      align-items: center;  
      justify-content: space-between;  
      gap: 16px;  
      margin-bottom: 18px;  
    }  
  
    .brand-sub {  
      color: var(--muted);  
      font-size: 0.92rem;  
      margin-top: 4px;  
    }  
  
    .timer-box {  
      background: var(--bg-soft);  
      border: 1px solid var(--line);  
      border-radius: 16px;  
      padding: 12px 16px;  
      display: flex;  
      flex-wrap: wrap;  
      align-items: center;  
      gap: 10px;  
    }  
  
    .timer-display {  
      font-variant-numeric: tabular-nums;  
      font-weight: 700;  
      font-size: 1.15rem;  
      min-width: 72px;  
      text-align: center;  
    }  
  
    .nav-tabs {  
      display: flex;  
      flex-wrap: wrap;  
      gap: 8px;  
      margin-bottom: 20px;  
    }  
  
    .tab-btn {  
      border: 1px solid var(--line);  
      background: var(--bg-panel);  
      color: var(--muted);  
      padding: 10px 16px;  
      border-radius: 999px;  
      font-family: inherit;  
      font-size: 0.92rem;  
      font-weight: 600;  
      cursor: pointer;  
      transition: all 0.18s ease;  
    }  
  
    .tab-btn:hover {  
      background: var(--bg-soft);  
      color: var(--ink);  
    }  
  
    .tab-btn.active {  
      background: var(--accent);  
      color: #fff;  
      border-color: var(--accent);  
    }  
  
    .tab-panel {  
      display: none;  
    }  
  
    .tab-panel.active {  
      display: block;  
    }  
  
    .grid-2 {  
      display: grid;  
      grid-template-columns: repeat(2, minmax(0, 1fr));  
      gap: 16px;  
    }  
  
    .grid-3 {  
      display: grid;  
      grid-template-columns: repeat(3, minmax(0, 1fr));  
      gap: 16px;  
    }  
  
    .grid-4 {  
      display: grid;  
      grid-template-columns: repeat(4, minmax(0, 1fr));  
      gap: 14px;  
    }  
  
    @media (max-width: 900px) {  
      .grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }  
      .grid-3 { grid-template-columns: 1fr; }  
      .grid-2 { grid-template-columns: 1fr; }  
    }  
  
    @media (max-width: 560px) {  
      .grid-4 { grid-template-columns: 1fr; }  
    }  
  
    .card {  
      background: var(--bg-panel);  
      border: 1px solid var(--line);  
      border-radius: var(--radius);  
      padding: 20px;  
      box-shadow: var(--shadow);  
      margin-bottom: 16px;  
    }  
  
    .card-soft {  
      background: var(--bg-soft);  
      border: 1px solid var(--line);  
      border-radius: var(--radius-sm);  
      padding: 14px 16px;  
    }  
  
    .stat-num {  
      font-size: 1.65rem;  
      font-weight: 700;  
      margin-top: 6px;  
    }  
  
    .stat-label {  
      color: var(--muted);  
      font-size: 0.85rem;  
    }  
  
    .btn {  
      border: 1px solid var(--line);  
      background: var(--bg-panel);  
      color: var(--ink);  
      padding: 8px 14px;  
      border-radius: 10px;  
      font-family: inherit;  
      font-size: 0.88rem;  
      font-weight: 600;  
      cursor: pointer;  
      text-decoration: none;  
      display: inline-flex;  
      align-items: center;  
      gap: 6px;  
      transition: all 0.15s ease;  
    }  
  
    .btn:hover {  
      background: var(--bg-soft);  
    }  
  
    .btn-primary {  
      background: var(--accent);  
      border-color: var(--accent);  
      color: #fff;  
    }  
  
    .btn-primary:hover {  
      background: var(--accent-dark);  
      border-color: var(--accent-dark);  
    }  
  
    .btn-sm {  
      padding: 6px 11px;  
      font-size: 0.82rem;  
    }  
  
    input, select, textarea {  
      width: 100%;  
      border: 1px solid var(--line);  
      background: #fff;  
      color: var(--ink);  
      border-radius: 10px;  
      padding: 9px 12px;  
      font-family: inherit;  
      font-size: 0.9rem;  
    }  
  
    input[type="date"], input[type="number"] {  
      width: auto;  
    }  
  
    textarea {  
      min-height: 84px;  
      resize: vertical;  
    }  
  
    .subnav {  
      display: flex;  
      flex-wrap: wrap;  
      gap: 8px;  
      margin-bottom: 16px;  
    }  
  
    .subtab-btn {  
      border: 1px solid var(--line);  
      background: var(--bg-soft);  
      color: var(--ink);  
      padding: 8px 14px;  
      border-radius: 12px;  
      font-family: inherit;  
      font-size: 0.88rem;  
      font-weight: 600;  
      cursor: pointer;  
    }  
  
    .subtab-btn.active {  
      background: var(--ink);  
      color: #fff;  
      border-color: var(--ink);  
    }  
  
    .pill-row {  
      display: flex;  
      flex-wrap: wrap;  
      gap: 8px;  
      margin: 12px 0 16px;  
    }  
  
    .axis-btn {  
      border: 1px solid var(--line);  
      background: var(--bg-soft);  
      color: var(--ink);  
      padding: 7px 13px;  
      border-radius: 999px;  
      font-family: inherit;  
      font-size: 0.84rem;  
      font-weight: 600;  
      cursor: pointer;  
    }  
  
    .axis-btn.active {  
      background: var(--accent);  
      color: #fff;  
      border-color: var(--accent);  
    }  
  
    .badge {  
      display: inline-block;  
      padding: 3px 9px;  
      border-radius: 999px;  
      font-size: 0.76rem;  
      font-weight: 600;  
      margin-right: 6px;  
      margin-bottom: 6px;  
    }  
  
    .badge-axis { background: var(--bg-rose); color: var(--accent-dark); }  
    .badge-type { background: var(--bg-sky); color: var(--sky); }  
    .badge-nat { background: var(--bg-sage); color: var(--sage); }  
    .badge-top { background: var(--bg-butter); color: var(--gold); }  
  
    .prompt-box {  
      background: var(--bg-rose);  
      border: 1px solid #eccbc6;  
      border-radius: 14px;  
      padding: 16px;  
      color: var(--ink);  
      font-size: 0.92rem;  
    }  
  
    .week-bar {  
      border: 1px solid var(--line);  
      border-radius: 16px;  
      background: var(--bg-panel);  
      margin-bottom: 12px;  
      overflow: hidden;  
    }  
  
    .week-bar.current-week {  
      border-color: var(--accent);  
      box-shadow: 0 8px 22px rgba(201, 123, 99, 0.14);  
    }  
  
    .week-header {  
      width: 100%;  
      border: none;  
      background: var(--bg-panel);  
      padding: 16px 18px;  
      display: flex;  
      flex-wrap: wrap;  
      align-items: center;  
      justify-content: space-between;  
      gap: 10px;  
      cursor: pointer;  
      text-align: left;  
      font-family: inherit;  
      color: var(--ink);  
    }  
  
    .week-bar.current-week .week-header {  
      background: var(--bg-rose);  
    }  
  
    .week-body {  
      display: none;  
      padding: 0 18px 18px;  
      border-top: 1px solid var(--line);  
      background: #fffdfa;  
    }  
  
    .week-bar.open .week-body {  
      display: block;  
    }  
  
    .day-card {  
      border: 1px solid var(--line);  
      border-radius: 14px;  
      padding: 13px 15px;  
      background: var(--bg-panel);  
      margin-top: 12px;  
    }  
  
    .day-card.today-card {  
      border-color: var(--sage);  
      background: #f7fbf8;  
    }  
  
    .check-item {  
      display: flex;  
      align-items: flex-start;  
      gap: 10px;  
      padding: 8px 0;  
      border-bottom: 1px dashed var(--line);  
    }  
  
    .check-item:last-child {  
      border-bottom: none;  
    }  
  
    .check-item input[type="checkbox"] {  
      width: 17px;  
      height: 17px;  
      margin-top: 3px;  
      accent-color: var(--accent);  
      flex-shrink: 0;  
    }  
  
    .flashcard-box {  
      background: var(--bg-soft);  
      border: 1px solid var(--line);  
      border-radius: 16px;  
      padding: 22px;  
      text-align: center;  
      margin: 12px 0;  
    }  
  
    .muted {  
      color: var(--muted);  
      font-size: 0.88rem;  
    }  
  
    .row-flex {  
      display: flex;  
      flex-wrap: wrap;  
      align-items: center;  
      justify-content: space-between;  
      gap: 10px;  
    }  
  
    .toast {  
      position: fixed;  
      bottom: 20px;  
      right: 20px;  
      background: var(--ink);  
      color: #fff;  
      padding: 10px 16px;  
      border-radius: 12px;  
      font-size: 0.88rem;  
      opacity: 0;  
      pointer-events: none;  
      transform: translateY(8px);  
      transition: all 0.2s ease;  
      z-index: 99;  
    }  
  
    .toast.show {  
      opacity: 1;  
      transform: translateY(0);  
    }  
  </style>  
</head>  
<body>  
  <div class="app-shell">  
    <header class="topbar">  
      <div>  
        <h1 class="brand-title">Study Space ENEM 2027</h1>  
        <div class="brand-sub">Organização de estudos, cronograma semanal, redação e revisão com salvamento local</div>  
      </div>  
      <div class="timer-box">  
        <select id="timerMode" aria-label="Modo do cronômetro" style="width:auto;">  
          <option value="25">Foco 25 min</option>  
          <option value="50">Bloco 50 min</option>  
          <option value="5">Pausa 5 min</option>  
        </select>  
        <div class="timer-display" id="timerDisplay">25:00</div>  
        <button class="btn btn-primary btn-sm" id="timerToggleBtn" type="button">Iniciar</button>  
        <button class="btn btn-sm" id="timerResetBtn" type="button">Resetar</button>  
      </div>  
    </header>  
  
    <nav class="nav-tabs" aria-label="Navegação principal">  
      <button class="tab-btn active" data-tab="visao-geral" type="button">Visão Geral</button>  
      <button class="tab-btn" data-tab="cronograma" type="button">Cronograma</button>  
      <button class="tab-btn" data-tab="redacao" type="button">Redação</button>  
      <button class="tab-btn" data-tab="revisao" type="button">Revisão</button>  
      <button class="tab-btn" data-tab="canais" type="button">Canais &amp; Apoio</button>  
    </nav>  
  
    <!-- VISÃO GERAL -->  
    <section id="tab-visao-geral" class="tab-panel active">  
      <div class="grid-4">  
        <div class="card">  
          <div class="stat-label">Data de referência</div>  
          <div class="stat-num" id="overviewDate">27/12/2026</div>  
          <div class="muted" id="overviewWeekLabel">Semana 1 ativa</div>  
        </div>  
        <div class="card">  
          <div class="stat-label">Atividades concluídas</div>  
          <div class="stat-num" id="overviewTasksStat">0/0</div>  
          <div class="muted">No cronograma semanal</div>  
        </div>  
        <div class="card">  
          <div class="stat-label">Média de redação</div>  
          <div class="stat-num" id="overviewEssayAvg">—</div>  
          <div class="muted" id="overviewEssayBest">Maior nota: —</div>  
        </div>  
        <div class="card">  
          <div class="stat-label">Itens na revisão</div>  
          <div class="stat-num" id="overviewReviewStat">0 cards • 0 erros</div>  
          <div class="muted">Flashcards e caderno de erros</div>  
        </div>  
      </div>  
  
      <div class="grid-2">  
        <div class="card">  
          <div class="row-flex" style="margin-bottom:10px;">  
            <h2>Foco de hoje</h2>  
            <span class="badge badge-nat" id="todayWeekdayBadge">Domingo</span>  
          </div>  
          <div id="todayPlanList"></div>  
        </div>  
  
        <div class="card">  
          <h2>Meta e anotações rápidas</h2>  
          <label class="muted" for="weeklyGoalInput">Meta semanal principal</label>  
          <input id="weeklyGoalInput" type="text" placeholder="Ex.: Concluir tópicos da semana e escrever 1 redação..." style="margin:6px 0 12px;" />  
          <label class="muted" for="quickNotesInput">Notas rápidas do dia</label>  
          <textarea id="quickNotesInput" placeholder="Escreva lembretes, fórmulas ou pontos para revisar..."></textarea>  
          <div style="margin-top:10px;" class="row-flex">  
            <button class="btn btn-primary btn-sm" id="saveNotesBtn" type="button">Salvar anotações</button>  
            <button class="btn btn-sm" id="exportDataBtn" type="button">Baixar backup JSON</button>  
          </div>  
        </div>  
      </div>  
    </section>  
  
    <!-- CRONOGRAMA -->  
    <section id="tab-cronograma" class="tab-panel">  
      <div class="card">  
        <div class="row-flex">  
          <div>  
            <h2>Cronograma por Semana</h2>  
            <p class="muted" style="margin:4px 0 0;">A semana correspondente à data atual abre em destaque no topo e cada dia mostra as matérias programadas.</p>  
          </div>  
          <div class="row-flex">  
            <label for="refDateInput" class="muted">Data de hoje:</label>  
            <input id="refDateInput" type="date" value="2026-12-27" />  
            <button class="btn btn-sm" id="syncRealDateBtn" type="button">Usar data do aparelho</button>  
          </div>  
        </div>  
      </div>  
  
      <div id="weeksContainer"></div>  
    </section>  
  
    <!-- REDAÇÃO -->  
    <section id="tab-redacao" class="tab-panel">  
      <div class="card">  
        <h2>Estúdio de Redação</h2>  
        <p class="muted" style="margin:4px 0 12px;">Competências, videoaulas, correção com prompt permanente, repertórios por eixo temático e registro de notas.</p>  
        <div class="subnav" role="tablist">  
          <button class="subtab-btn active" data-subtab="sub-competencias" type="button">Competências ENEM</button>  
          <button class="subtab-btn" data-subtab="sub-aulas" type="button">Aulas</button>  
          <button class="subtab-btn" data-subtab="sub-correcao" type="button">Correção</button>  
          <button class="subtab-btn" data-subtab="sub-repertorios" type="button">Repertórios</button>  
          <button class="subtab-btn" data-subtab="sub-registro" type="button">Registro</button>  
        </div>  
      </div>  
  
      <!-- SUB-ABA COMPETÊNCIAS -->  
      <div id="sub-competencias" class="card subtab-panel">  
        <h3>Checklist das 5 Competências</h3>  
        <p class="muted">Marque o que você já domina e aplica com consistência nos seus textos.</p>  
        <div id="competenciesList" style="margin-top:10px;"></div>  
      </div>  
  
      <!-- SUB-ABA AULAS -->  
      <div id="sub-aulas" class="card subtab-panel" style="display:none;">  
        <h3>Videoaulas Diretas no YouTube</h3>  
        <p class="muted">Acesso direto às aulas confirmadas para estrutura, repertório, argumentação e coesão.</p>  
        <div class="grid-2" id="essayLessonsGrid" style="margin-top:12px;"></div>  
      </div>  
  
      <!-- SUB-ABA CORREÇÃO -->  
      <div id="sub-correcao" class="card subtab-panel" style="display:none;">  
        <h3>Regra de Correção Permanente para o Gemini</h3>  
        <p class="muted">Salve estas instruções como regra permanente ao pedir correção de redação para manter o critério da banca e preservar sua autoria.</p>  
        <div class="prompt-box" style="margin:12px 0;">  
          <strong style="display:block;margin-bottom:6px;">Instrução permanente</strong>  
          <p id="permanentRuleText" style="margin:0;">Sempre corrija minhas redações seguindo a matriz oficial do ENEM. Priorize explicações pedagógicas. Não elogie genericamente. Não invente erros. Diferencie erro que reduz pontuação de sugestão de aprimoramento. Sempre explique o raciocínio por trás da avaliação e preserve minha autoria ao sugerir melhorias.</p>  
        </div>  
        <button class="btn btn-primary btn-sm" id="copyRuleBtn" type="button">Copiar regra permanente</button>  
  
        <hr style="border:none;border-top:1px solid var(--line);margin:20px 0;" />  
  
        <h3>Prompt de Envio com Tema e Texto</h3>  
        <div class="grid-2" style="margin-top:10px;">  
          <div>  
            <label class="muted" for="essayThemeInput">Tema da redação</label>  
            <input id="essayThemeInput" type="text" placeholder="Ex.: Desafios para combater a invisibilidade social..." style="margin-top:4px;" />  
          </div>  
          <div>  
            <label class="muted" for="essayFocusInput">Foco desejado (opcional)</label>  
            <input id="essayFocusInput" type="text" placeholder="Ex.: Revisar C3 e projeto de texto" style="margin-top:4px;" />  
          </div>  
        </div>  
        <div style="margin-top:10px;">  
          <label class="muted" for="essayDraftInput">Seu texto (ou deixe em branco para colar/anexar depois)</label>  
          <textarea id="essayDraftInput" placeholder="Cole sua redação aqui..." style="margin-top:4px;"></textarea>  
        </div>  
        <div style="margin-top:10px;">  
          <button class="btn btn-sm" id="copyEssayPromptBtn" type="button">Copiar prompt de correção</button>  
        </div>  
      </div>  
  
      <!-- SUB-ABA REPERTÓRIOS -->  
      <div id="sub-repertorios" class="subtab-panel" style="display:none;">  
        <div class="card">  
          <div class="row-flex">  
            <div>  
              <h2>Repertórios por Eixo Temático</h2>  
              <p class="muted" style="margin:4px 0 0;">Obras, pensadores, conceitos e marcos — com destaque para referências nacionais e menos óbvias — organizados por eixo, síntese e forma de encaixe.</p>  
            </div>  
            <input id="repertoireSearchInput" type="search" placeholder="Buscar obra, autor ou eixo..." style="width:260px;max-width:100%;" />  
          </div>  
  
          <div class="pill-row" id="axisFilterRow"></div>  
        </div>  
  
        <div class="grid-2" id="repertoiresGrid"></div>  
      </div>  
  
      <!-- SUB-ABA REGISTRO -->  
      <div id="sub-registro" class="card subtab-panel" style="display:none;">  
        <h3>Registro de Notas (C1 a C5)</h3>  
        <div class="grid-4" style="margin-top:12px;">  
          <div>  
            <label class="muted" for="gradeTheme">Tema</label>  
            <input id="gradeTheme" type="text" placeholder="Ex.: Desafios ambientais..." style="width:100%;margin-top:4px;" />  
          </div>  
          <div>  
            <label class="muted" for="gradeC1">C1 (0–200)</label>  
            <input id="gradeC1" type="number" min="0" max="200" step="40" value="160" style="width:100%;margin-top:4px;" />  
          </div>  
          <div>  
            <label class="muted" for="gradeC2">C2 (0–200)</label>  
            <input id="gradeC2" type="number" min="0" max="200" step="40" value="160" style="width:100%;margin-top:4px;" />  
          </div>  
          <div>  
            <label class="muted" for="gradeC3">C3 (0–200)</label>  
            <input id="gradeC3" type="number" min="0" max="200" step="40" value="160" style="width:100%;margin-top:4px;" />  
          </div>  
        </div>  
        <div class="grid-3" style="margin-top:10px;">  
          <div>  
            <label class="muted" for="gradeC4">C4 (0–200)</label>  
            <input id="gradeC4" type="number" min="0" max="200" step="40" value="160" style="width:100%;margin-top:4px;" />  
          </div>  
          <div>  
            <label class="muted" for="gradeC5">C5 (0–200)</label>  
            <input id="gradeC5" type="number" min="0" max="200" step="40" value="160" style="width:100%;margin-top:4px;" />  
          </div>  
          <div style="display:flex;align-items:flex-end;">  
            <button class="btn btn-primary" id="addGradeBtn" type="button" style="width:100%;justify-content:center;">Salvar nota</button>  
          </div>  
        </div>  
  
        <div id="gradesHistoryList" style="margin-top:18px;"></div>  
      </div>  
    </section>  
  
    <!-- REVISÃO (FLASHCARDS + CADERNO DE ERROS) -->  
    <section id="tab-revisao" class="tab-panel">  
      <div class="grid-2">  
        <div class="card">  
          <h2>Flashcards</h2>  
          <p class="muted" style="margin:4px 0 12px;">Pratique conceitos, datas, fórmulas e definições rápidas.</p>  
  
          <div class="flashcard-box">  
            <div class="badge badge-type" id="fcTag">História do Brasil</div>  
            <div id="fcFront" style="font-size:1.05rem;font-weight:600;margin:8px 0;">Carregando card...</div>  
            <div id="fcBack" class="muted" style="display:none;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);"></div>  
            <div style="margin-top:14px;" class="row-flex">  
              <button class="btn btn-sm" id="fcPrevBtn" type="button">Anterior</button>  
              <button class="btn btn-primary btn-sm" id="fcFlipBtn" type="button">Mostrar resposta</button>  
              <button class="btn btn-sm" id="fcNextBtn" type="button">Próximo</button>  
            </div>  
          </div>  
  
          <div class="card-soft">  
            <strong style="display:block;margin-bottom:8px;">Novo flashcard</strong>  
            <input id="fcNewSubject" type="text" placeholder="Matéria / tópico (ex.: Química, Redação)" style="margin-bottom:8px;" />  
            <input id="fcNewFront" type="text" placeholder="Frente (pergunta ou conceito)" style="margin-bottom:8px;" />  
            <input id="fcNewBack" type="text" placeholder="Verso (resposta ou explicação)" style="margin-bottom:8px;" />  
            <button class="btn btn-primary btn-sm" id="addFlashcardBtn" type="button">Adicionar flashcard</button>  
          </div>  
        </div>  
  
        <div class="card">  
          <h2>Caderno de Erros</h2>  
          <p class="muted" style="margin:4px 0 12px;">Registre questões erradas e o motivo do erro para não repetir na prova.</p>  
  
          <div class="card-soft" style="margin-bottom:14px;">  
            <div class="grid-2" style="gap:8px;margin-bottom:8px;">  
              <input id="errSubject" type="text" placeholder="Matéria (ex.: Matemática)" />  
              <input id="errTopic" type="text" placeholder="Assunto (ex.: Razão e proporção)" />  
            </div>  
            <textarea id="errReason" placeholder="O que eu errei e qual é o raciocínio correto?" style="min-height:68px;margin-bottom:8px;"></textarea>  
            <button class="btn btn-primary btn-sm" id="addErrorBtn" type="button">Registrar erro</button>  
          </div>  
  
          <div id="errorsList"></div>  
        </div>  
      </div>  
    </section>  
  
    <!-- CANAIS & APOIO -->  
    <section id="tab-canais" class="tab-panel">  
      <div class="card">  
        <h2>Canais &amp; Apoio no YouTube</h2>  
        <p class="muted" style="margin:4px 0 14px;">Atalhos diretos para canais e aulas confirmadas para complementar o estudo.</p>  
        <div class="grid-2" id="channelsGrid"></div>  
      </div>  
    </section>  
  </div>  
  
  <div class="toast" id="toast"></div>  
  
  <script>  
    const STORAGE_KEY = 'study_space_enem_2027_v3';  
  
    const SCHEDULE_WEEKS = [  
      {  
        weekNumber: 1,  
        startDate: '2026-12-27',  
        title: 'Semana 1 • 27/12/2026 a 02/01/2027',  
        days: [  
          {  
            key: 'dom',  
            label: 'Domingo',  
            dateText: '27/12',  
            items: [  
              { id: 'w1-dom-1', subject: 'Planejamento & Revisão', topic: 'Organizar caderno, revisar pontos da semana e definir metas' },  
              { id: 'w1-dom-2', subject: 'Redação', topic: 'Leitura de repertórios por eixo e planejamento de estrutura' }  
            ]  
          },  
          {  
            key: 'seg',  
            label: 'Segunda-feira',  
            dateText: '28/12',  
            items: [  
              { id: 'w1-seg-1', subject: 'Matemática', topic: 'Matemática Básica: frações, porcentagem e razão/proporção' },  
              { id: 'w1-seg-2', subject: 'História do Brasil', topic: 'Formação do território, povos originários e período pré-colonial' }  
            ]  
          },  
          {  
            key: 'ter',  
            label: 'Terça-feira',  
            dateText: '29/12',  
            items: [  
              { id: 'w1-ter-1', subject: 'Biologia', topic: 'Introdução à Biologia, método científico e bioquímica celular' },  
              { id: 'w1-ter-2', subject: 'Linguagens', topic: 'Interpretação de texto, gêneros textuais e estratégias de leitura' }  
            ]  
          },  
          {  
            key: 'qua',  
            label: 'Quarta-feira',  
            dateText: '30/12',  
            items: [  
              { id: 'w1-qua-1', subject: 'Física', topic: 'Física Básica, grandezas, notação científica e cinemática inicial' },  
              { id: 'w1-qua-2', subject: 'Geografia', topic: 'Cartografia, fusos horários e orientação espacial' }  
            ]  
          },  
          {  
            key: 'qui',  
            label: 'Quinta-feira',  
            dateText: '31/12',  
            items: [  
              { id: 'w1-qui-1', subject: 'Química', topic: 'Química Básica: matéria, substâncias, misturas e separação' },  
              { id: 'w1-qui-2', subject: 'Revisão Leve', topic: 'Flashcards e registro de dúvidas da semana' }  
            ]  
          },  
          {  
            key: 'sex',  
            label: 'Sexta-feira',  
            dateText: '01/01',  
            items: [  
              { id: 'w1-sex-1', subject: 'Redação', topic: 'Construção de tese, projeto de texto e parágrafos argumentativos' },  
              { id: 'w1-sex-2', subject: 'Matemática', topic: 'Exercícios de regra de três e resolução de questões ENEM' }  
            ]  
          },  
          {  
            key: 'sab',  
            label: 'Sábado',  
            dateText: '02/01',  
            items: [  
              { id: 'w1-sab-1', subject: 'Prática & Correção', topic: 'Treino de questões mistas e revisão do Caderno de Erros' }  
            ]  
          }  
        ]  
      },  
      {  
        weekNumber: 2,  
        startDate: '2027-01-03',  
        title: 'Semana 2 • 03/01/2027 a 09/01/2027',  
        days: [  
          {  
            key: 'dom',  
            label: 'Domingo',  
            dateText: '03/01',  
            items: [  
              { id: 'w2-dom-1', subject: 'Planejamento', topic: 'Revisar erros da Semana 1 e separar temas de redação' }  
            ]  
          },  
          {  
            key: 'seg',  
            label: 'Segunda-feira',  
            dateText: '04/01',  
            items: [  
              { id: 'w2-seg-1', subject: 'Matemática', topic: 'Funções: afim e quadrática com leitura de gráficos' },  
              { id: 'w2-seg-2', subject: 'História do Brasil', topic: 'Administração colonial, economia açucareira e escravidão' }  
            ]  
          },  
          {  
            key: 'ter',  
            label: 'Terça-feira',  
            dateText: '05/01',  
            items: [  
              { id: 'w2-ter-1', subject: 'Biologia', topic: 'Citologia: membrana plasmática, transporte e organelas' },  
              { id: 'w2-ter-2', subject: 'Linguagens', topic: 'Figuras de linguagem, funções da linguagem e variação linguística' }  
            ]  
          },  
          {  
            key: 'qua',  
            label: 'Quarta-feira',  
            dateText: '06/01',  
            items: [  
              { id: 'w2-qua-1', subject: 'Física', topic: 'Movimento uniformemente variado (MUV) e lançamento vertical' },  
              { id: 'w2-qua-2', subject: 'Geografia', topic: 'Dinâmica climática, massas de ar e biomas brasileiros' }  
            ]  
          },  
          {  
            key: 'qui',  
            label: 'Quinta-feira',  
            dateText: '07/01',  
            items: [  
              { id: 'w2-qui-1', subject: 'Química', topic: 'Modelos atômicos, distribuição eletrônica e tabela periódica' }  
            ]  
          },  
          {  
            key: 'sex',  
            label: 'Sexta-feira',  
            dateText: '08/01',  
            items: [  
              { id: 'w2-sex-1', subject: 'Redação', topic: 'Produção de texto completo e revisão da Competência 4 (coesão)' }  
            ]  
          },  
          {  
            key: 'sab',  
            label: 'Sábado',  
            dateText: '09/01',  
            items: [  
              { id: 'w2-sab-1', subject: 'Simulado & Revisão', topic: 'Bloco de questões antigas e atualização de flashcards' }  
            ]  
          }  
        ]  
      },  
      {  
        weekNumber: 3,  
        startDate: '2027-01-10',  
        title: 'Semana 3 • 10/01/2027 a 16/01/2027',  
        days: [  
          {  
            key: 'dom',  
            label: 'Domingo',  
            dateText: '10/01',  
            items: [  
              { id: 'w3-dom-1', subject: 'Planejamento', topic: 'Organizar resumos e revisar repertórios de cidadania e meio ambiente' }  
            ]  
          },  
          {  
            key: 'seg',  
            label: 'Segunda-feira',  
            dateText: '11/01',  
            items: [  
              { id: 'w3-seg-1', subject: 'Matemática', topic: 'Estatística básica: média, moda, mediana e interpretação de tabelas' },  
              { id: 'w3-seg-2', subject: 'História do Brasil', topic: 'Mineração, revoltas coloniais e crise do sistema colonial' }  
            ]  
          },  
          {  
            key: 'ter',  
            label: 'Terça-feira',  
            dateText: '12/01',  
            items: [  
              { id: 'w3-ter-1', subject: 'Biologia', topic: 'Ecologia: cadeias alimentares, fluxos de energia e ciclos biogeoquímicos' },  
              { id: 'w3-ter-2', subject: 'Linguagens', topic: 'Coesão textual, conectivos e norma culta na prática' }  
            ]  
          },  
          {  
            key: 'qua',  
            label: 'Quarta-feira',  
            dateText: '13/01',  
            items: [  
              { id: 'w3-qua-1', subject: 'Física', topic: 'Leis de Newton, forças e aplicações em planos e sistemas' },  
              { id: 'w3-qua-2', subject: 'Geografia', topic: 'Urbanização brasileira, problemas urbanos e mobilidade' }  
            ]  
          },  
          {  
            key: 'qui',  
            label: 'Quinta-feira',  
            dateText: '14/01',  
            items: [  
              { id: 'w3-qui-1', subject: 'Química', topic: 'Ligações químicas, geometria molecular e interações intermoleculares' }  
            ]  
          },  
          {  
            key: 'sex',  
            label: 'Sexta-feira',  
            dateText: '15/01',  
            items: [  
              { id: 'w3-sex-1', subject: 'Redação', topic: 'Proposta de intervenção completa com os 5 elementos' }  
            ]  
          },  
          {  
            key: 'sab',  
            label: 'Sábado',  
            dateText: '16/01',  
            items: [  
              { id: 'w3-sab-1', subject: 'Revisão Ativa', topic: 'Caderno de erros e resolução comentada das questões mais difíceis' }  
            ]  
          }  
        ]  
      }  
    ];  
  
    const COMPETENCIES = [  
      { code: 'C1', title: 'Domínio da norma culta da língua escrita', desc: 'Evitar desvios gramaticais, crase, pontuação, concordância e regência, mantendo registro formal.' },  
      { code: 'C2', title: 'Compreensão do tema e uso de repertório', desc: 'Não fugir do tema, articular argumentos ao recorte e usar repertório legitimado, pertinente e produtivo.' },  
      { code: 'C3', title: 'Seleção e organização de argumentos (projeto de texto)', desc: 'Sustentar tese com relações de causa e consequência claras e coerência entre introdução, desenvolvimentos e conclusão.' },  
      { code: 'C4', title: 'Conhecimento dos mecanismos linguísticos de coesão', desc: 'Conectar parágrafos e períodos com operadores argumentativos variados e sem repetições excessivas.' },  
      { code: 'C5', title: 'Elaboração de proposta de intervenção', desc: 'Apresentar solução respeitosa aos direitos humanos com agente, ação, meio/modo, finalidade e detalhamento.' }  
    ];  
  
    const ESSAY_LESSONS = [  
      {  
        title: 'Aulão de Redação ENEM: do zero à nota 1000',  
        channel: 'Luma e ponto',  
        focus: 'Visão geral da estrutura, competências e repertório',  
        url: 'http://www.youtube.com/watch?v=sHH_CMGRrqQ'  
      },  
      {  
        title: 'Como elaborar CADA PARTE da sua redação do ENEM',  
        channel: 'Luma e ponto',  
        focus: 'Construção passo a passo de introdução, desenvolvimento e conclusão',  
        url: 'http://www.youtube.com/watch?v=g3D4sWMvydc'  
      },  
      {  
        title: 'Como Argumentar na Redação do ENEM: Competência 3 e Projeto de Texto',  
        channel: 'Todo Saber Educacional',  
        focus: 'Organização argumentativa, tese e coerência (C3)',  
        url: 'http://www.youtube.com/watch?v=okVga5fMUmM'  
      },  
      {  
        title: 'Conectivos PERFEITOS para Redação do ENEM',  
        channel: 'Luma e ponto',  
        focus: 'Coesão interparágrafos e intraparágrafos (C4)',  
        url: 'http://www.youtube.com/watch?v=HwL7Qzot2jo'  
      },  
      {  
        title: 'Operação Redação Nota 1000 com Fernanda Pessoa',  
        channel: 'FPTV | Fernanda Pessoa TV',  
        focus: 'Estratégia de escrita, repertórios e intervenção',  
        url: 'http://www.youtube.com/watch?v=9kUSvINBdgE'  
      },  
      {  
        title: 'Modelo de redação do ENEM: estrutura e argumentação',  
        channel: 'Método Questiona',  
        focus: 'Organização de parágrafos e proposta de intervenção',  
        url: 'http://www.youtube.com/watch?v=rGtUDACX2Yo'  
      }  
    ];  
  
    const REPERTOIRES = [  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Livro',  
        national: true,  
        topKit: true,  
        title: 'Quarto de Despejo',  
        author: 'Carolina Maria de Jesus',  
        summary: 'Relato autobiográfico que registra o cotidiano de fome, pobreza e exclusão vividos na favela do Canindé, em São Paulo.',  
        howToUse: 'Serve para temas sobre desigualdade social, insegurança alimentar, moradia precária e invisibilidade periférica.'  
      },  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Livro / Sociólogo',  
        national: false,  
        topKit: true,  
        title: 'Estigma',  
        author: 'Erving Goffman',  
        summary: 'Analisa como marcas ou condições sociais levam à rotulação e à marginalização de certos grupos na sociedade.',  
        howToUse: 'Funciona em temas ligados a preconceito, capacitação/deficiência, saúde mental, população em situação de rua e discriminação.'  
      },  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Romance',  
        national: true,  
        topKit: true,  
        title: 'Ponciá Vicêncio',  
        author: 'Conceição Evaristo',  
        summary: 'Acompanha a memória, o deslocamento e a busca por identidade e dignidade de uma mulher negra após deixar o campo.',  
        howToUse: 'Indicado para temas sobre racismo estrutural, memória afro-brasileira, desigualdade histórica e pertencimento.'  
      },  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Romance',  
        national: true,  
        topKit: true,  
        title: 'Torto Arado',  
        author: 'Itamar Vieira Junior',  
        summary: 'Retrata relações de trabalho, posse da terra e lutas cotidianas de famílias rurais no sertão da Bahia.',  
        howToUse: 'Ótimo para temas sobre questão agrária, trabalho análogo à escravidão, desigualdade no campo e direitos trabalhistas.'  
      },  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Sociologia',  
        national: true,  
        topKit: false,  
        title: 'A Elite do Atraso',  
        author: 'Jessé Souza',  
        summary: 'Discute como heranças históricas ligadas à escravidão e à desigualdade estrutural sustentam privilégios e exclusão no Brasil.',  
        howToUse: 'Ajuda a aprofundar análises sobre desigualdade social, acesso a direitos e obstáculos à mobilidade social.'  
      },  
      {  
        axis: 'Minorias / Grupos Vulneráveis',  
        type: 'Romance',  
        national: true,  
        topKit: false,  
        title: 'Vidas Secas',  
        author: 'Graciliano Ramos',  
        summary: 'Mostra a sobrevivência de Fabiano e sua família diante da seca e da carência de recursos básicos no sertão.',  
        howToUse: 'Aplicável a temas sobre seca, pobreza, falta de políticas públicas e exclusão social.'  
      },  
      {  
        axis: 'Educação',  
        type: 'Livro',  
        national: true,  
        topKit: true,  
        title: 'Pedagogia do Oprimido',  
        author: 'Paulo Freire',  
        summary: 'Contrapõe a educação bancária, centrada no depósito passivo de informações, a uma prática educativa dialógica e crítica.',  
        howToUse: 'Útil em temas sobre qualidade da educação, evasão escolar, formação crítica e desigualdade de ensino.'  
      },  
      {  
        axis: 'Educação',  
        type: 'Antropologia da Educação',  
        national: true,  
        topKit: false,  
        title: 'A educação que nos convém',  
        author: 'Carlos Rodrigues Brandão',  
        summary: 'Reflete sobre o diálogo entre a instituição escolar e as diferentes formas de saber construídas nas comunidades.',  
        howToUse: 'Bom repertório para temas sobre diversidade regional, educação do campo e valorização de saberes locais.'  
      },  
      {  
        axis: 'Educação',  
        type: 'Pensamento Educacional',  
        national: true,  
        topKit: false,  
        title: 'Escola pública e democracia',  
        author: 'Anísio Teixeira',  
        summary: 'Defende a escola pública gratuita e de qualidade como instrumento essencial para a igualdade de oportunidades.',  
        howToUse: 'Encaixa em temas sobre democratização do acesso escolar, investimento educacional e equidade.'  
      },  
      {  
        axis: 'Educação',  
        type: 'Ensaio / Filosofia',  
        national: false,  
        topKit: false,  
        title: 'Educação após Auschwitz',  
        author: 'Theodor Adorno',  
        summary: 'Argumenta que a educação deve promover consciência crítica e reflexão para prevenir a barbárie e a intolerância.',  
        howToUse: 'Serve para temas de violência escolar, intolerância, preconceito e formação cidadã.'  
      },  
      {  
        axis: 'Meio Ambiente',  
        type: 'Livro',  
        national: true,  
        topKit: true,  
        title: 'A Queda do Céu',  
        author: 'Davi Kopenawa e Bruce Albert',  
        summary: 'Apresenta a visão Yanomami e a crítica à devastação ambiental impulsionada pela exploração predatória e desrespeito aos povos originários.',  
        howToUse: 'Forte para temas sobre Amazônia, proteção ambiental, povos indígenas e mudanças climáticas.'  
      },  
      {  
        axis: 'Meio Ambiente',  
        type: 'Livro',  
        national: false,  
        topKit: true,  
        title: 'Primavera Silenciosa',  
        author: 'Rachel Carson',  
        summary: 'Aborda os impactos ambientais e sanitários do uso indiscriminado de pesticidas e substâncias químicas nos ecossistemas.',  
        howToUse: 'Útil em temas sobre agrotóxicos, contaminação ambiental, sustentabilidade e saúde coletiva.'  
      },  
      {  
        axis: 'Meio Ambiente',  
        type: 'Romance',  
        national: true,  
        topKit: false,  
        title: 'O Cortiço',  
        author: 'Aluísio Azevedo',  
        summary: 'Retrata moradias coletivas insalubres e adensadas no Rio de Janeiro do século XIX, evidenciando precariedade urbana.',  
        howToUse: 'Indicado para temas de urbanização desordenada, saneamento básico, moradia digna e saúde ambiental.'  
      },  
      {  
        axis: 'Tecnologia',  
        type: 'Documentário',  
        national: false,  
        topKit: true,  
        title: 'O Dilema das Redes',  
        author: 'Jeff Orlowski (Dir.)',  
        summary: 'Examina como algoritmos de recomendação e métricas de engajamento moldam comportamentos, atenção e percepções.',  
        howToUse: 'Serve para temas sobre redes sociais, saúde mental digital, desinformação e consumo de informação.'  
      },  
      {  
        axis: 'Tecnologia',  
        type: 'Documentário',  
        national: true,  
        topKit: false,  
        title: 'Democracia em Vertigem',  
        author: 'Petra Costa (Dir.)',  
        summary: 'Observa transformações políticas, tensões institucionais e o papel da comunicação e da mídia no cenário brasileiro recente.',  
        howToUse: 'Pode ser usado com cautela analítica em temas sobre polarização, espaço público e participação cidadã.'  
      },  
      {  
        axis: 'Tecnologia',  
        type: 'Conceito / Cidadania Digital',  
        national: true,  
        topKit: false,  
        title: 'Letramento e inclusão digital',  
        author: 'Estudos de acesso digital no Brasil',  
        summary: 'Distingue o simples acesso à rede da capacidade técnica, de equipamento e de leitura crítica para participar do meio digital.',  
        howToUse: 'Funciona em temas sobre exclusão digital, educação remota, serviços públicos online e desigualdade tecnológica.'  
      },  
      {  
        axis: 'Saúde',  
        type: 'Política Pública',  
        national: true,  
        topKit: true,  
        title: 'Sistema Único de Saúde (SUS)',  
        author: 'Constituição de 1988 / Lei 8.080',  
        summary: 'Sistema público estruturado pelos princípios da universalidade, integralidade e equidade para atender toda a população.',  
        howToUse: 'Excelente para temas de saúde pública, prevenção, assistência em regiões remotas e desafios de gestão.'  
      },  
      {  
        axis: 'Cultura',  
        type: 'Expressão Cultural',  
        national: true,  
        topKit: true,  
        title: 'Literatura de Cordel',  
        author: 'Tradição popular nordestina',  
        summary: 'Forma poética e impressa que narra fatos, sátiras, histórias e valores da cultura popular com ampla circulação.',  
        howToUse: 'Bom repertório para valorização da cultura regional, memória popular, leitura e diversidade cultural.'  
      },  
      {  
        axis: 'Cultura',  
        type: 'Romance',  
        national: true,  
        topKit: false,  
        title: 'O Tempo e o Vento',  
        author: 'Érico Veríssimo',  
        summary: 'Acompanha gerações de famílias no Sul do Brasil, mostrando disputas políticas, tradições e transformações históricas.',  
        howToUse: 'Útil para contextualizar processos históricos, conflitos sociais e formação cultural brasileira.'  
      },  
      {  
        axis: 'Cultura',  
        type: 'Conceito Sociológico',  
        national: false,  
        topKit: false,  
        title: 'Indústria Cultural',  
        author: 'Theodor Adorno e Max Horkheimer',  
        summary: 'Analisa a produção cultural padronizada voltada ao consumo massificado e seus efeitos sobre a diversidade estética e crítica.',  
        howToUse: 'Serve para temas de acesso à cultura, consumo, entretenimento e valorização de produções locais.'  
      }  
    ];  
  
    const CHANNELS_LIST = [  
      {  
        name: 'Método Questiona',  
        desc: 'Estratégia de redação, modelos estruturais e organização para o ENEM.',  
        url: 'http://www.youtube.com/channel/UCpRZYty4rAOjX3PN_N5NyUg'  
      },  
      {  
        name: 'FPTV | Fernanda Pessoa TV',  
        desc: 'Aulas de redação, gramática aplicada ao texto e preparação para vestibulares.',  
        url: 'http://www.youtube.com/channel/UCksYP9Z6b3OqI9GO8CML9tw'  
      },  
      {  
        name: 'Professor Boaro',  
        desc: 'Física para o ENEM com foco em conceitos e resolução de questões.',  
        url: 'http://www.youtube.com/channel/UCzshJ2mSjxhqKFBUXqP49Uw'  
      },  
      {  
        name: 'Toda Matéria',  
        desc: 'Conteúdos escolares e revisões rápidas de gramática, literatura e disciplinas.',  
        url: 'http://www.youtube.com/channel/UClLShP2yZrJjox0PFKHeBPg'  
      }  
    ];  
  
    const DEFAULT_STATE = {  
      refDate: '2026-12-27',  
      completedTasks: {},  
      openWeeks: { 1: true },  
      weeklyGoal: 'Concluir as atividades da semana em andamento e revisar repertórios nacionais.',  
      quickNotes: '',  
      competenciesDone: {},  
      grades: [],  
      flashcards: [  
        { subject: 'Redação', front: 'O que compõe os 5 elementos da proposta de intervenção (C5)?', back: 'Agente, ação, meio/modo, finalidade e detalhamento (respeitando os direitos humanos).' },  
        { subject: 'Geografia', front: 'Qual a diferença entre tempo atmosférico e clima?', back: 'Tempo é o estado momentâneo da atmosfera; clima é o padrão sucessivo observado ao longo de anos.' },  
        { subject: 'Biologia', front: 'Qual a função principal dos ribossomos?', back: 'Síntese proteica a partir das instruções do RNA mensageiro.' }  
      ],  
      errors: []  
    };  
  
    function loadState() {  
      try {  
        const raw = localStorage.getItem(STORAGE_KEY);  
        if (!raw) return structuredClone(DEFAULT_STATE);  
        return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };  
      } catch {  
        return structuredClone(DEFAULT_STATE);  
      }  
    }  
  
    let state = loadState();  
    let activeAxis = 'Todos';  
    let fcIndex = 0;  
  
    function saveState() {  
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));  
      renderOverview();  
    }  
  
    function showToast(msg) {  
      const el = document.getElementById('toast');  
      el.textContent = msg;  
      el.classList.add('show');  
      clearTimeout(showToast._t);  
      showToast._t = setTimeout(() => el.classList.remove('show'), 2200);  
    }  
  
    function formatDateBr(isoStr) {  
      const [y, m, d] = isoStr.split('-');  
      return `${d}/${m}/${y}`;  
    }  
  
    function getCurrentWeekIndex() {  
      const ref = new Date(state.refDate + 'T12:00:00');  
      let currentIdx = 0;  
      SCHEDULE_WEEKS.forEach((w, idx) => {  
        const start = new Date(w.startDate + 'T12:00:00');  
        if (ref >= start) currentIdx = idx;  
      });  
      return currentIdx;  
    }  
  
    // Navegação principal  
    document.querySelectorAll('.tab-btn').forEach(btn => {  
      btn.addEventListener('click', () => {  
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));  
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));  
        btn.classList.add('active');  
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');  
      });  
    });  
  
    // Sub-abas de Redação  
    document.querySelectorAll('.subtab-btn').forEach(btn => {  
      btn.addEventListener('click', () => {  
        document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));  
        document.querySelectorAll('.subtab-panel').forEach(p => p.style.display = 'none');  
        btn.classList.add('active');  
        document.getElementById(btn.dataset.subtab).style.display = 'block';  
      });  
    });  
  
    // Cronômetro  
    let timerSeconds = 25 * 60;  
    let timerInterval = null;  
  
    function updateTimerDisplay() {  
      const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');  
      const secs = String(timerSeconds % 60).padStart(2, '0');  
      document.getElementById('timerDisplay').textContent = `${mins}:${secs}`;  
    }  
  
    document.getElementById('timerMode').addEventListener('change', e => {  
      clearInterval(timerInterval);  
      timerInterval = null;  
      document.getElementById('timerToggleBtn').textContent = 'Iniciar';  
      timerSeconds = Number(e.target.value) * 60;  
      updateTimerDisplay();  
    });  
  
    document.getElementById('timerToggleBtn').addEventListener('click', () => {  
      const btn = document.getElementById('timerToggleBtn');  
      if (timerInterval) {  
        clearInterval(timerInterval);  
        timerInterval = null;  
        btn.textContent = 'Iniciar';  
      } else {  
        btn.textContent = 'Pausar';  
        timerInterval = setInterval(() => {  
          if (timerSeconds > 0) {  
            timerSeconds--;  
            updateTimerDisplay();  
          } else {  
            clearInterval(timerInterval);  
            timerInterval = null;  
            btn.textContent = 'Iniciar';  
            showToast('Tempo concluído!');  
          }  
        }, 1000);  
      }  
    });  
  
    document.getElementById('timerResetBtn').addEventListener('click', () => {  
      clearInterval(timerInterval);  
      timerInterval = null;  
      document.getElementById('timerToggleBtn').textContent = 'Iniciar';  
      timerSeconds = Number(document.getElementById('timerMode').value) * 60;  
      updateTimerDisplay();  
    });  
  
    // Renderização do Cronograma em semanas expansíveis  
    function renderSchedule() {  
      const container = document.getElementById('weeksContainer');  
      const currentWeekIdx = getCurrentWeekIndex();  
      const refDateObj = new Date(state.refDate + 'T12:00:00');  
      const weekdayNames = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];  
      const currentDayKey = weekdayNames[refDateObj.getDay()];  
  
      // Garante que a semana atual fique aberta por padrão se ainda não tiver sido configurada  
      const currentWeekNum = SCHEDULE_WEEKS[currentWeekIdx].weekNumber;  
      if (state.openWeeks[currentWeekNum] === undefined) {  
        state.openWeeks[currentWeekNum] = true;  
      }  
  
      container.innerHTML = SCHEDULE_WEEKS.map((week, idx) => {  
        const allItems = week.days.flatMap(d => d.items);  
        const doneCount = allItems.filter(it => !!state.completedTasks[it.id]).length;  
        const isCurrent = idx === currentWeekIdx;  
        const isOpen = !!state.openWeeks[week.weekNumber];  
  
        return `  
          <div class="week-bar ${isCurrent ? 'current-week' : ''} ${isOpen ? 'open' : ''}">  
            <button class="week-header" type="button" onclick="toggleWeek(${week.weekNumber})">  
              <div>  
                <strong>Semana ${week.weekNumber}</strong>  
                <span class="muted" style="margin-left:8px;">• ${doneCount}/${allItems.length} atividades concluídas</span>  
                ${isCurrent ? '<span class="badge badge-axis" style="margin-left:8px;">Semana atual</span>' : ''}  
              </div>  
              <span class="muted">${week.title.split('•')[1] || ''} ${isOpen ? '▲' : '▼'}</span>  
            </button>  
            <div class="week-body">  
              ${week.days.map(day => {  
                const isTodayInCurrentWeek = isCurrent && day.key === currentDayKey;  
                return `  
                  <div class="day-card ${isTodayInCurrentWeek ? 'today-card' : ''}">  
                    <div class="row-flex" style="margin-bottom:6px;">  
                      <div>  
                        <strong>${day.label}</strong>  
                        <span class="muted" style="margin-left:6px;">(${day.dateText})</span>  
                      </div>  
                      ${isTodayInCurrentWeek ? '<span class="badge badge-nat">Hoje</span>' : ''}  
                    </div>  
                    ${day.items.map(item => `  
                      <label class="check-item">  
                        <input type="checkbox" ${state.completedTasks[item.id] ? 'checked' : ''} onchange="toggleTask('${item.id}')" />  
                        <div>  
                          <div style="font-weight:600;font-size:0.9rem;">${item.subject}</div>  
                          <div class="muted">${item.topic}</div>  
                        </div>  
                      </label>  
                    `).join('')}  
                  </div>  
                `;  
              }).join('')}  
            </div>  
          </div>  
        `;  
      }).join('');  
    }  
  
    window.toggleWeek = function(weekNum) {  
      state.openWeeks[weekNum] = !state.openWeeks[weekNum];  
      saveState();  
      renderSchedule();  
    };  
  
    window.toggleTask = function(taskId) {  
      state.completedTasks[taskId] = !state.completedTasks[taskId];  
      saveState();  
      renderSchedule();  
    };  
  
    document.getElementById('refDateInput').value = state.refDate;  
    document.getElementById('refDateInput').addEventListener('change', e => {  
      if (!e.target.value) return;  
      state.refDate = e.target.value;  
      const curWeek = SCHEDULE_WEEKS[getCurrentWeekIndex()].weekNumber;  
      state.openWeeks[curWeek] = true;  
      saveState();  
      renderSchedule();  
    });  
  
    document.getElementById('syncRealDateBtn').addEventListener('click', () => {  
      const now = new Date();  
      const y = now.getFullYear();  
      const m = String(now.getMonth() + 1).padStart(2, '0');  
      const d = String(now.getDate()).padStart(2, '0');  
      state.refDate = `${y}-${m}-${d}`;  
      document.getElementById('refDateInput').value = state.refDate;  
      const curWeek = SCHEDULE_WEEKS[getCurrentWeekIndex()].weekNumber;  
      state.openWeeks[curWeek] = true;  
      saveState();  
      renderSchedule();  
      showToast(`Data atualizada para ${formatDateBr(state.refDate)}`);  
    });  
  
    // Redação: Competências  
    function renderCompetencies() {  
      const el = document.getElementById('competenciesList');  
      el.innerHTML = COMPETENCIES.map(c => `  
        <label class="check-item">  
          <input type="checkbox" ${state.competenciesDone[c.code] ? 'checked' : ''} onchange="toggleCompetency('${c.code}')" />  
          <div>  
            <div style="font-weight:600;">${c.code} — ${c.title}</div>  
            <div class="muted">${c.desc}</div>  
          </div>  
        </label>  
      `).join('');  
    }  
  
    window.toggleCompetency = function(code) {  
      state.competenciesDone[code] = !state.competenciesDone[code];  
      saveState();  
    };  
  
    // Redação: Aulas diretas no YouTube  
    function renderLessons() {  
      const grid = document.getElementById('essayLessonsGrid');  
      grid.innerHTML = ESSAY_LESSONS.map(l => `  
        <div class="card-soft">  
          <div class="badge badge-type">${l.channel}</div>  
          <div style="font-weight:700;margin:4px 0;">${l.title}</div>  
          <div class="muted" style="margin-bottom:10px;">${l.focus}</div>  
          <a class="btn btn-primary btn-sm" href="${l.url}" target="_blank" rel="noopener noreferrer">Abrir aula no YouTube</a>  
        </div>  
      `).join('');  
    }  
  
    // Redação: Correção e cópia  
    document.getElementById('copyRuleBtn').addEventListener('click', () => {  
      const text = document.getElementById('permanentRuleText').textContent.trim();  
      navigator.clipboard?.writeText(text);  
      showToast('Regra permanente copiada!');  
    });  
  
    document.getElementById('copyEssayPromptBtn').addEventListener('click', () => {  
      const theme = document.getElementById('essayThemeInput').value.trim() || '[Inserir tema da redação]';  
      const focus = document.getElementById('essayFocusInput').value.trim();  
      const draft = document.getElementById('essayDraftInput').value.trim() || '[Cole aqui o texto da redação]';  
      const prompt = [  
        'Siga a regra de correção permanente do ENEM.',  
        `Tema: ${theme}`,  
        focus ? `Foco específico: ${focus}` : null,  
        'Texto para avaliação:',  
        draft  
      ].filter(Boolean).join('\n\n');  
      navigator.clipboard?.writeText(prompt);  
      showToast('Prompt de correção copiado!');  
    });  
  
    // Redação: Repertórios por Eixo Temático  
    function renderAxisFilters() {  
      const axes = ['Todos', 'Kit Definitivo', ...new Set(REPERTOIRES.map(r => r.axis))];  
      const row = document.getElementById('axisFilterRow');  
      row.innerHTML = axes.map(ax => `  
        <button class="axis-btn ${activeAxis === ax ? 'active' : ''}" type="button" onclick="selectAxis('${ax.replace(/'/g, "\\'")}')">${ax}</button>  
      `).join('');  
    }  
  
    window.selectAxis = function(ax) {  
      activeAxis = ax;  
      renderAxisFilters();  
      renderRepertoires();  
    };  
  
    function renderRepertoires() {  
      const q = document.getElementById('repertoireSearchInput').value.trim().toLowerCase();  
      const filtered = REPERTOIRES.filter(item => {  
        const matchAxis =  
          activeAxis === 'Todos' ||  
          (activeAxis === 'Kit Definitivo' && item.topKit) ||  
          item.axis === activeAxis;  
        const matchQuery =  
          !q ||  
          item.title.toLowerCase().includes(q) ||  
          item.author.toLowerCase().includes(q) ||  
          item.axis.toLowerCase().includes(q) ||  
          item.type.toLowerCase().includes(q) ||  
          item.summary.toLowerCase().includes(q) ||  
          item.howToUse.toLowerCase().includes(q);  
        return matchAxis && matchQuery;  
      });  
  
      const grid = document.getElementById('repertoiresGrid');  
      if (!filtered.length) {  
        grid.innerHTML = '<div class="card"><p class="muted" style="margin:0;">Nenhum repertório encontrado para esse filtro.</p></div>';  
        return;  
      }  
  
      grid.innerHTML = filtered.map(item => `  
        <article class="card" style="margin-bottom:0;">  
          <div style="margin-bottom:8px;">  
            <span class="badge badge-axis">${item.axis}</span>  
            <span class="badge badge-type">${item.type}</span>  
            ${item.national ? '<span class="badge badge-nat">Nacional</span>' : ''}  
            ${item.topKit ? '<span class="badge badge-top">Kit Essencial</span>' : ''}  
          </div>  
          <h3 style="font-size:1.15rem;">${item.title} — <span style="font-weight:600;font-family:'Inter',sans-serif;font-size:0.98rem;">${item.author}</span></h3>  
          <p style="margin:10px 0 8px;font-size:0.9rem;"><strong>Síntese:</strong> ${item.summary}</p>  
          <p style="margin:0;font-size:0.9rem;color:var(--sage);"><strong>Como encaixar:</strong> <span style="color:var(--ink);">${item.howToUse}</span></p>  
        </article>  
      `).join('');  
    }  
  
    document.getElementById('repertoireSearchInput').addEventListener('input', renderRepertoires);  
  
    // Redação: Registro de Notas  
    document.getElementById('addGradeBtn').addEventListener('click', () => {  
      const theme = document.getElementById('gradeTheme').value.trim() || 'Redação sem título';  
      const c1 = Math.max(0, Math.min(200, Number(document.getElementById('gradeC1').value) || 0));  
      const c2 = Math.max(0, Math.min(200, Number(document.getElementById('gradeC2').value) || 0));  
      const c3 = Math.max(0, Math.min(200, Number(document.getElementById('gradeC3').value) || 0));  
      const c4 = Math.max(0, Math.min(200, Number(document.getElementById('gradeC4').value) || 0));  
      const c5 = Math.max(0, Math.min(200, Number(document.getElementById('gradeC5').value) || 0));  
      const total = c1 + c2 + c3 + c4 + c5;  
  
      state.grades.unshift({  
        id: Date.now(),  
        date: formatDateBr(state.refDate),  
        theme,  
        c1, c2, c3, c4, c5,  
        total  
      });  
      document.getElementById('gradeTheme').value = '';  
      saveState();  
      renderGrades();  
      showToast(`Nota ${total} registrada!`);  
    });  
  
    function renderGrades() {  
      const list = document.getElementById('gradesHistoryList');  
      if (!state.grades.length) {  
        list.innerHTML = '<p class="muted">Nenhuma redação registrada ainda.</p>';  
        return;  
      }  
      list.innerHTML = state.grades.map(g => `  
        <div class="card-soft" style="margin-bottom:10px;">  
          <div class="row-flex">  
            <div>  
              <strong>${g.theme}</strong>  
              <span class="muted" style="margin-left:8px;">(${g.date})</span>  
            </div>  
            <span class="badge badge-nat" style="font-size:0.86rem;">Total: ${g.total}</span>  
          </div>  
          <div class="muted" style="margin-top:6px;">C1: ${g.c1} • C2: ${g.c2} • C3: ${g.c3} • C4: ${g.c4} • C5: ${g.c5}</div>  
        </div>  
      `).join('');  
    }  
  
    // Revisão: Flashcards  
    function renderFlashcard() {  
      const cards = state.flashcards;  
      if (!cards.length) {  
        document.getElementById('fcFront').textContent = 'Nenhum flashcard cadastrado.';  
        document.getElementById('fcBack').style.display = 'none';  
        return;  
      }  
      if (fcIndex >= cards.length) fcIndex = 0;  
      if (fcIndex < 0) fcIndex = cards.length - 1;  
      const current = cards[fcIndex];  
      document.getElementById('fcTag').textContent = `${current.subject} (${fcIndex + 1}/${cards.length})`;  
      document.getElementById('fcFront').textContent = current.front;  
      const backEl = document.getElementById('fcBack');  
      backEl.textContent = current.back;  
      backEl.style.display = 'none';  
    }  
  
    document.getElementById('fcFlipBtn').addEventListener('click', () => {  
      const backEl = document.getElementById('fcBack');  
      if (!state.flashcards.length) return;  
      backEl.style.display = backEl.style.display === 'none' ? 'block' : 'none';  
    });  
  
    document.getElementById('fcPrevBtn').addEventListener('click', () => {  
      fcIndex--;  
      renderFlashcard();  
    });  
  
    document.getElementById('fcNextBtn').addEventListener('click', () => {  
      fcIndex++;  
      renderFlashcard();  
    });  
  
    document.getElementById('addFlashcardBtn').addEventListener('click', () => {  
      const subject = document.getElementById('fcNewSubject').value.trim() || 'Geral';  
      const front = document.getElementById('fcNewFront').value.trim();  
      const back = document.getElementById('fcNewBack').value.trim();  
      if (!front || !back) {  
        showToast('Preencha frente e verso do flashcard.');  
        return;  
      }  
      state.flashcards.push({ subject, front, back });  
      fcIndex = state.flashcards.length - 1;  
      document.getElementById('fcNewSubject').value = '';  
      document.getElementById('fcNewFront').value = '';  
      document.getElementById('fcNewBack').value = '';  
      saveState();  
      renderFlashcard();  
      showToast('Flashcard adicionado!');  
    });  
  
    // Revisão: Caderno de Erros  
    document.getElementById('addErrorBtn').addEventListener('click', () => {  
      const subject = document.getElementById('errSubject').value.trim() || 'Geral';  
      const topic = document.getElementById('errTopic').value.trim() || 'Assunto';  
      const reason = document.getElementById('errReason').value.trim();  
      if (!reason) {  
        showToast('Descreva o motivo do erro.');  
        return;  
      }  
      state.errors.unshift({ id: Date.now(), subject, topic, reason });  
      document.getElementById('errSubject').value = '';  
      document.getElementById('errTopic').value = '';  
      document.getElementById('errReason').value = '';  
      saveState();  
      renderErrors();  
      showToast('Erro salvo no caderno!');  
    });  
  
    window.deleteError = function(id) {  
      state.errors = state.errors.filter(e => e.id !== id);  
      saveState();  
      renderErrors();  
    };  
  
    function renderErrors() {  
      const el = document.getElementById('errorsList');  
      if (!state.errors.length) {  
        el.innerHTML = '<p class="muted">Nenhum erro registrado ainda.</p>';  
        return;  
      }  
      el.innerHTML = state.errors.map(err => `  
        <div class="card-soft" style="margin-bottom:10px;">  
          <div class="row-flex">  
            <div>  
              <span class="badge badge-axis">${err.subject}</span>  
              <strong>${err.topic}</strong>  
            </div>  
            <button class="btn btn-sm" type="button" onclick="deleteError(${err.id})">Remover</button>  
          </div>  
          <p style="margin:8px 0 0;font-size:0.9rem;">${err.reason}</p>  
        </div>  
      `).join('');  
    }  
  
    // Canais  
    function renderChannels() {  
      const grid = document.getElementById('channelsGrid');  
      grid.innerHTML = CHANNELS_LIST.map(ch => `  
        <div class="card-soft">  
          <div style="font-weight:700;font-size:1rem;">${ch.name}</div>  
          <p class="muted" style="margin:6px 0 12px;">${ch.desc}</p>  
          <a class="btn btn-sm" href="${ch.url}" target="_blank" rel="noopener noreferrer">Acessar canal no YouTube</a>  
        </div>  
      `).join('');  
    }  
  
    // Visão Geral e notas  
    document.getElementById('weeklyGoalInput').value = state.weeklyGoal || '';  
    document.getElementById('quickNotesInput').value = state.quickNotes || '';  
  
    document.getElementById('saveNotesBtn').addEventListener('click', () => {  
      state.weeklyGoal = document.getElementById('weeklyGoalInput').value;  
      state.quickNotes = document.getElementById('quickNotesInput').value;  
      saveState();  
      showToast('Meta e anotações salvas!');  
    });  
  
    document.getElementById('exportDataBtn').addEventListener('click', () => {  
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });  
      const url = URL.createObjectURL(blob);  
      const a = document.createElement('a');  
      a.href = url;  
      a.download = 'study-space-enem-2027-backup.json';  
      a.click();  
      URL.revokeObjectURL(url);  
    });  
  
    function renderOverview() {  
      document.getElementById('overviewDate').textContent = formatDateBr(state.refDate);  
      const curIdx = getCurrentWeekIndex();  
      const curWeek = SCHEDULE_WEEKS[curIdx];  
      document.getElementById('overviewWeekLabel').textContent = `Semana ${curWeek.weekNumber} ativa`;  
  
      const totalTasks = SCHEDULE_WEEKS.reduce((acc, w) => acc + w.days.reduce((dAcc, d) => dAcc + d.items.length, 0), 0);  
      const doneTasks = Object.values(state.completedTasks).filter(Boolean).length;  
      document.getElementById('overviewTasksStat').textContent = `${doneTasks}/${totalTasks}`;  
  
      if (state.grades.length) {  
        const avg = Math.round(state.grades.reduce((s, g) => s + g.total, 0) / state.grades.length);  
        const best = Math.max(...state.grades.map(g => g.total));  
        document.getElementById('overviewEssayAvg').textContent = String(avg);  
        document.getElementById('overviewEssayBest').textContent = `Maior nota: ${best}`;  
      } else {  
        document.getElementById('overviewEssayAvg').textContent = '—';  
        document.getElementById('overviewEssayBest').textContent = 'Maior nota: —';  
      }  
  
      document.getElementById('overviewReviewStat').textContent = `${state.flashcards.length} cards • ${state.errors.length} erros`;  
  
      const refDateObj = new Date(state.refDate + 'T12:00:00');  
      const weekdayMap = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];  
      const dayKey = weekdayMap[refDateObj.getDay()];  
      const dayObj = curWeek.days.find(d => d.key === dayKey) || curWeek.days[0];  
      document.getElementById('todayWeekdayBadge').textContent = `${dayObj.label} (${dayObj.dateText})`;  
  
      document.getElementById('todayPlanList').innerHTML = dayObj.items.map(it => `  
        <div class="check-item">  
          <input type="checkbox" ${state.completedTasks[it.id] ? 'checked' : ''} onchange="toggleTask('${it.id}');renderSchedule();" />  
          <div>  
            <div style="font-weight:600;">${it.subject}</div>  
            <div class="muted">${it.topic}</div>  
          </div>  
        </div>  
      `).join('');  
    }  
  
    // Inicialização  
    updateTimerDisplay();  
    renderSchedule();  
    renderCompetencies();  
    renderLessons();  
    renderAxisFilters();  
    renderRepertoires();  
    renderGrades();  
    renderFlashcard();  
    renderErrors();  
    renderChannels();  
    renderOverview();  
  </script>  
</body>  
</html>  
