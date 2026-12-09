import React from "react";
import { createRoot } from "react-dom/client";
import { MessageCircle, ShieldCheck, Target, Activity, Stethoscope, Crosshair, ChevronRight, Award, BadgeCheck, MapPin } from "lucide-react";
import "./style.css";
import "./joelho.css";

const CLINIC_PHONE = "5562998180208"; // WhatsApp do Consultório Dr. Vitor: (62) 99818-0208
const CMO_PHONE = "5562998298727";    // WhatsApp de agendamento do Hospital CMO: (62) 99829-8727

// WhatsApp do consultório com mensagem pré-preenchida. A origem só aparece quando o link traz utm_source.
function whatsappUrl() {
  let origem = "";
  try {
    // Tolerante a pontuação colada no link (ex.: "bio." ou "instagram,") e a maiúsculas.
    const src = (new URLSearchParams(window.location.search).get("utm_source") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const nomes = { instagram: "Instagram", meta: "Instagram", facebook: "Instagram", google: "Google", bio: "link da bio", whatsapp: "WhatsApp" };
    if (src) origem = ` (origem: ${nomes[src] || src})`;
  } catch (e) {}
  const msg = `Olá! Gostaria de agendar uma avaliação do joelho com o Dr. Vitor no consultório.${origem}`;
  return `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(msg)}`;
}

const faq = [
  {
    q: "A infiltração dói?",
    a: "Você pode sentir uma picada ou pressão durante a aplicação. O desconforto varia de pessoa para pessoa. Antes do procedimento, explico o que esperar e avalio se é preciso usar anestesia local.",
  },
  {
    q: "Quando a infiltração é indicada?",
    a: "A decisão depende da causa da dor, do exame e do que já foi tentado. Nem toda dor no joelho precisa de infiltração.",
  },
  {
    q: "Como funciona o acompanhamento?",
    a: "Combinamos o que você quer alcançar. Ao longo do cuidado, avaliamos o que mudou e revemos os próximos passos conforme sua evolução.",
  },
  {
    q: "Quantas sessões são necessárias?",
    a: "Não há um número fixo. A frequência depende do tratamento indicado e de como você evolui.",
  },
  {
    q: "Preciso de encaminhamento? Atende convênio?",
    a: "No Consultório Dr. Vitor, a consulta é particular e não precisa de encaminhamento. Para informações sobre convênios no Hospital CMO, fale com o próprio hospital pelo contato abaixo.",
  },
  {
    q: "Atende só joelho?",
    a: "O joelho é meu foco, mas também avalio outras queixas ortopédicas. Se sua queixa for em outra região, fale pelo WhatsApp para confirmar o atendimento.",
  },
  {
    q: "Preciso levar exames?",
    a: "Se já tiver exames ou relatórios, pode levá-los. Você não precisa fazer exames antes de marcar a consulta.",
  },
  {
    q: "Tem ultrassom no consultório?",
    a: "Sim. O ultrassom pode complementar a avaliação quando indicado, mas não esclarece todas as causas da dor.",
  },
];

function App() {
  const wa = whatsappUrl();

  return (
    <div className="page lp">
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <img src="/logo-header.png" alt="Logo Dr. Vitor Negreiro Leão" className="logo-header" />
            <div className="brand-text">
              <strong>Dr. Vitor Negreiro Leão</strong>
              <span>Médico ortopedista • Joelho</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="badge">Atendimento em Posse-GO</div>
              <h1>Dor no joelho? Vamos entender o que pode estar por trás.</h1>
              <p>Quando a dor começa a mudar o jeito como você anda, sobe escadas ou faz o que gosta, vale conversar sobre isso. Na consulta, vamos olhar para o joelho e para o que mais pode estar contribuindo para a dor.</p>

              <div className="actions">
                {/* Leva aos locais de atendimento, onde o paciente escolhe entre o consultório e o Hospital CMO */}
                <a href="#atendimento" className="btn btn-primary">
                  <MessageCircle size={18} /> Quero agendar uma consulta
                </a>
                <a href="#como-funciona" className="btn lp-hero-secondary">Conheça o atendimento</a>
              </div>

              <div className="hero-trust">
                <span><ShieldCheck size={16} /> CRM-GO 22572</span>
                <span><ShieldCheck size={16} /> RQE 16089</span>
                <span><ShieldCheck size={16} /> Fellowship em Joelho • FIFA Medical Centre</span>
              </div>
            </div>

            <div className="hero-photo-card">
              <img src="/dr-vitor.jpg" alt="Dr. Vitor Negreiro Leão, ortopedista" className="hero-photo" />
              <div className="hero-photo-caption">
                <strong>Dr. Vitor Negreiro Leão</strong>
                <span>Médico ortopedista • Joelho</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">Para quem é</p>
            <h2>Você pode se beneficiar de uma avaliação se…</h2>
            <div className="signals">
              <div className="card signal"><Activity /><p>Dor no joelho que persiste há semanas</p></div>
              <div className="card signal"><Stethoscope /><p>Inchaço, travamento ou sensação de falseio no joelho</p></div>
              <div className="card signal"><Target /><p>Dor que limita caminhar, agachar ou treinar</p></div>
              <div className="card signal"><Crosshair /><p>Insegurança para voltar a caminhar ou praticar esporte</p></div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section dark-section lp-experience">
          <div className="container">
            <p className="section-kicker gold">O acompanhamento</p>
            <h2>Cuidar da dor é um processo</h2>
            <p className="lp-followup">Não existe roteiro pronto. Cada plano nasce da avaliação e é construído com você, no seu ritmo. Meu compromisso é caminhar ao seu lado em cada etapa, rumo a um objetivo que faça sentido para a sua vida.</p>
            <div className="actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={18} /> Quero agendar uma consulta
              </a>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="precisao-titulo">
          <div className="container">
            <p className="section-kicker">Precisão</p>
            <h2 id="precisao-titulo">Por que usar ultrassom para guiar a aplicação?</h2>
            <div className="why-grid">
              <article className="card proc-card why-card"><Activity /><h3>Visualização em tempo real</h3><p>A imagem ajuda a acompanhar a agulha e a identificar a estrutura durante a aplicação.</p></article>
              <article className="card proc-card why-card"><Crosshair /><h3>Mais precisão na aplicação</h3><p>O ultrassom ajuda a orientar o trajeto e a profundidade da agulha até a região avaliada.</p></article>
              <article className="card proc-card why-card"><Stethoscope /><h3>No consultório</h3><p>Quando o procedimento pode ser feito no consultório, não é preciso internar. A necessidade de anestesia local é avaliada caso a caso.</p></article>
            </div>
          </div>
        </section>

        <section className="section lp-procedures" aria-labelledby="procedimentos-titulo">
          <div className="container">
            <p className="section-kicker">Procedimentos</p>
            <h2 id="procedimentos-titulo">O que pode ser realizado, conforme indicação</h2>
            <p className="dor-intro">A indicação de um procedimento é feita depois da avaliação. Antes de decidir, conversamos sobre benefícios, riscos e alternativas.</p>
            <div className="proc-grid">
              <article className="card proc-card"><h3>Infiltração com corticoide</h3><p>Aplicação de um anti-inflamatório na articulação ou em estruturas próximas, como bursas e regiões ao redor de tendões, conforme a avaliação.</p></article>
              <article className="card proc-card"><h3>Viscossuplementação (ácido hialurônico)</h3><p>Aplicação de ácido hialurônico dentro da articulação, que pode ser considerada em casos selecionados de artrose do joelho.</p></article>
              <article className="card proc-card"><h3>Plasma rico em plaquetas (PRP)</h3><p>Preparado a partir do próprio sangue do paciente. Pode ser considerado como complemento ao tratamento da artrose do joelho em casos selecionados.</p></article>
              <article className="card proc-card"><h3>Bloqueios, hidrodissecção e agulhamento</h3><p>São técnicas diferentes. A escolha depende da estrutura envolvida e do tipo de dor, que pode ter origem nervosa, tendínea ou muscular.</p></article>
              <article className="card proc-card"><h3>Terapia por ondas de choque</h3><p>Tratamento sem agulhas que usa ondas acústicas e pode ser indicado em algumas condições dos tendões.</p></article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">Quem vai te atender</p>
            <h2>Dr. Vitor Negreiro Leão</h2>
            <div className="lp-doctor">
              <div>
                <p>Médico ortopedista com foco em joelho, com formação em cirurgia do joelho e em ultrassonografia musculoesquelética.</p>
                <ul>
                  <li>Fellowship em Cirurgia do Joelho — Hospital HOME, Brasília-DF (FIFA Medical Centre of Excellence)</li>
                  <li>Pós-graduação em Ultrassonografia Musculoesquelética — CETRUS, São Paulo</li>
                  <li>Membro da SBOT e da SBCJ • CRM-GO 22572 • RQE 16089</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="seals-section">
          <div className="container">
            <p className="seals-title">Formação e titulação</p>
            <div className="seals">
              <div className="seal"><Award /><strong>Fellowship em Cirurgia do Joelho</strong><span>Hospital HOME — FIFA Medical Centre of Excellence</span></div>
              <div className="seal"><BadgeCheck /><strong>TEOT 18877</strong><span>Título de Especialista em Ortopedia</span></div>
              <div className="seal"><ShieldCheck /><strong>RQE 16089</strong><span>Registro de Qualificação de Especialista</span></div>
              <div className="seal"><Stethoscope /><strong>SBOT e SBCJ</strong><span>Membro das sociedades</span></div>
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="container">
            <p className="section-kicker">Dúvidas frequentes</p>
            <h2>Perguntas comuns antes de agendar</h2>
            <div className="faq-list">
              {faq.map((item, i) => (
                <details className="faq-item" key={i}>
                  <summary>{item.q}<ChevronRight size={18} /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="atendimento" className="section lp-attendance">
          <div className="container">
            <p className="section-kicker">Locais de atendimento</p>
            <h2>Onde atendo em Posse-GO</h2>
            <div className="lp-locations">
              <article className="card lp-location lp-location-featured">
                <p className="section-kicker">Consultório particular</p>
                <h3>Consultório Dr. Vitor</h3>
                <p><strong>Local:</strong> Nara Brito Estética Avançada.</p>
                <p><strong>Terças à tarde.</strong> Rua 19 de Julho, Qd 26, Lt 10, Casa 02, s/n, Setor Augusto José Valente. CEP 73900-000, Posse-GO.</p>
                <a href="https://maps.google.com/?q=-14.089316,-46.363125" target="_blank" rel="noopener noreferrer" className="lp-map-link" aria-label="Como chegar ao Consultório Dr. Vitor pelo Google Maps">
                  <MapPin size={17} /> Como chegar
                </a>
                <p>WhatsApp de agendamento do consultório: (62) 99818-0208</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <MessageCircle size={18} /> Agendar no consultório
                </a>
              </article>
              <article className="card lp-location lp-location-secondary">
                <p className="section-kicker">Local de atendimento</p>
                <h3>Hospital CMO</h3>
                <p>Avenida Nazário Ribeiro, Quadra 23, Lote 05, Setor Augusto José Valente. CEP 73900-034, Posse-GO.</p>
                <a href="https://maps.app.goo.gl/6dgRpvPSE5ho4Rr98" target="_blank" rel="noopener noreferrer" className="lp-map-link" aria-label="Como chegar ao Hospital CMO pelo Google Maps">
                  <MapPin size={17} /> Como chegar
                </a>
                <p>WhatsApp de agendamento: (62) 99829-8727</p>
                <a href={`https://wa.me/${CMO_PHONE}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <MessageCircle size={16} /> Agendar pelo WhatsApp do CMO
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-site-link">
          Quer conhecer todo o trabalho?{" "}
          <a href="https://drvitornleao.com.br/" target="_blank" rel="noopener noreferrer">Visite o site completo</a>
        </div>
        <div>Dr. Vitor Negreiro Leão • CRM-GO 22572 • RQE 16089</div>
        <div>Posse-GO</div>
        <div>© {new Date().getFullYear()} — Todos os direitos reservados</div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
