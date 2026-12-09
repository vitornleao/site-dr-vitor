import React from "react";
import { createRoot } from "react-dom/client";
import { MessageCircle, ShieldCheck, Syringe, Target, HeartPulse, Waves, Activity, Stethoscope, Crosshair, ChevronRight, Award, BadgeCheck, ClipboardList, Droplet } from "lucide-react";
import "./style.css";
import "./joelho.css";

const CLINIC_PHONE = "5562998180208"; // WhatsApp do Consultório Dr. Vitor: (62) 99818-0208

// CTA único: WhatsApp com mensagem pré-preenchida e identificação da origem (utm_source).
function whatsappUrl() {
  let origem = "";
  try {
    // Tolerante a pontuação colada no link (ex.: "bio." ou "instagram,") e a maiúsculas.
    const src = (new URLSearchParams(window.location.search).get("utm_source") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const nomes = { instagram: "Instagram", meta: "Instagram", facebook: "Instagram", google: "Google", bio: "link da bio", whatsapp: "WhatsApp" };
    if (src) origem = ` (origem: ${nomes[src] || src})`;
  } catch (e) {}
  const msg = `Olá! Vim pela página de infiltração guiada e gostaria de agendar uma avaliação.${origem}`;
  return `https://wa.me/${CLINIC_PHONE}?text=${encodeURIComponent(msg)}`;
}

const faq = [
  {
    q: "A infiltração dói?",
    a: "O procedimento é realizado com anestesia local quando necessário e costuma ser bem tolerado. A orientação sobre desconforto e cuidados é individual, feita na consulta.",
  },
  {
    q: "Quando a infiltração é indicada?",
    a: "A indicação é definida após avaliação clínica e de imagem, de forma individualizada — em geral quando as medidas iniciais não foram suficientes, em quadros como artrose, tendinopatias e bursites.",
  },
  {
    q: "Como funciona o acompanhamento?",
    a: "Depois da avaliação inicial, o caso passa a ser conduzido dentro de um plano individualizado: diagnóstico por imagem, procedimentos quando indicados, retornos programados e ajuste da conduta conforme a evolução.",
  },
  {
    q: "Quantas sessões são necessárias?",
    a: "Depende do quadro e da conduta definida. O número de aplicações e a frequência dos retornos fazem parte do plano de acompanhamento, definido a partir da avaliação.",
  },
  {
    q: "Preciso de encaminhamento? Atende convênio?",
    a: "Não é preciso encaminhamento: basta agendar pelo WhatsApp. O atendimento é particular, com consultas personalizadas.",
  },
  {
    q: "Atende só joelho?",
    a: "O foco é o joelho, mas os procedimentos também são realizados em outras articulações, conforme avaliação.",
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
              <span>Ortopedia • Joelho • Dor</span>
            </div>
          </div>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary lp-header-cta">
            <MessageCircle size={16} /> Falar no WhatsApp
          </a>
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
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <MessageCircle size={18} /> Quero agendar uma consulta
                </a>
                <a href="#como-funciona" className="btn btn-outline-light">Conheça o atendimento</a>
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
                <span>Ortopedia • Joelho • Dor</span>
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

        <section className="section">
          <div className="container">
            <p className="section-kicker">Para quem é</p>
            <h2>Você pode se beneficiar de uma avaliação se…</h2>
            <div className="signals">
              <div className="card signal"><Activity /><p>Dor no joelho que persiste há semanas</p></div>
              <div className="card signal"><HeartPulse /><p>Artrose ou condropatia já diagnosticadas</p></div>
              <div className="card signal"><Stethoscope /><p>Tendinite ou bursite que não melhora</p></div>
              <div className="card signal"><Target /><p>Dor que limita caminhar, agachar ou treinar</p></div>
              <div className="card signal"><Crosshair /><p>Dor persistente em outra articulação</p></div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section dark-section">
          <div className="container">
            <p className="section-kicker gold">Como funciona</p>
            <h2>Da avaliação ao acompanhamento do seu caso.</h2>
            <div className="steps">
              <div className="step"><span className="step-n">01</span><strong>Avaliação inicial</strong><p>Consulta e exame clínico para entender a origem da sua dor.</p></div>
              <div className="step"><span className="step-n">02</span><strong>Plano de acompanhamento</strong><p>A partir da avaliação, é definido um plano individualizado para o seu caso.</p></div>
              <div className="step"><span className="step-n">03</span><strong>Diagnóstico e procedimentos</strong><p>Ultrassom e procedimentos guiados acontecem dentro do plano, quando indicados.</p></div>
              <div className="step"><span className="step-n">04</span><strong>Reavaliação e ajuste</strong><p>Retornos programados para acompanhar a evolução e ajustar a conduta.</p></div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">O acompanhamento</p>
            <h2>Cuidar da dor é um processo, não um episódio isolado.</h2>
            <p className="dor-intro">Depois da avaliação inicial, o seu caso passa a ser conduzido dentro de um plano de acompanhamento individualizado. É nele que entram o diagnóstico por imagem, os procedimentos quando indicados e os retornos — com a conduta sendo revista conforme a sua evolução.</p>
            <div className="proc-grid">
              <div className="card proc-card"><Activity /><h3>Diagnóstico por imagem</h3><p>Ultrassonografia musculoesquelética no consultório, para esclarecer a origem da dor.</p></div>
              <div className="card proc-card"><ClipboardList /><h3>Plano individualizado</h3><p>Definição da conduta de acordo com o seu caso, sua rotina e seus objetivos.</p></div>
              <div className="card proc-card"><Syringe /><h3>Procedimentos quando indicados</h3><p>Infiltrações e demais procedimentos realizados dentro do plano, com guia de imagem.</p></div>
              <div className="card proc-card"><BadgeCheck /><h3>Retornos programados</h3><p>Consultas de acompanhamento para avaliar a evolução ao longo do tratamento.</p></div>
              <div className="card proc-card"><Target /><h3>Ajuste da conduta</h3><p>O plano é revisto e ajustado conforme a resposta observada em cada retorno.</p></div>
              <div className="card proc-card"><Stethoscope /><h3>Orientação continuada</h3><p>Orientações sobre carga, atividade física e cuidados no dia a dia.</p></div>
            </div>
            <div className="actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={18} /> Agendar avaliação pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">Precisão</p>
            <h2>Por que guiado por ultrassom?</h2>
            <div className="why-grid">
              <div className="credentials why-card">
                <p className="credentials-title"><Target size={18} /> Visualização em tempo real</p>
                <p>O ultrassom mostra a agulha e a estrutura durante a aplicação.</p>
              </div>
              <div className="credentials why-card">
                <p className="credentials-title"><Syringe size={18} /> Maior precisão</p>
                <p>A medicação é direcionada ao ponto avaliado, com controle do trajeto e da profundidade.</p>
              </div>
              <div className="credentials why-card">
                <p className="credentials-title"><ShieldCheck size={18} /> No consultório</p>
                <p>Realizado no próprio consultório, com anestesia local quando necessário, sem internação.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">Procedimentos</p>
            <h2>O que pode ser realizado, conforme indicação.</h2>
            <div className="proc-grid">
              <div className="card proc-card"><Syringe /><h3>Infiltração com corticoide</h3><p>Aplicação de anti-inflamatório na articulação ou ao redor de tendões e bursas, guiada por ultrassom, quando indicada após avaliação.</p></div>
              <div className="card proc-card"><Activity /><h3>Viscossuplementação (ácido hialurônico)</h3><p>Aplicação intra-articular de ácido hialurônico, indicada em casos selecionados de artrose e condropatia.</p></div>
              <div className="card proc-card"><Droplet /><h3>Plasma rico em plaquetas (PRP)</h3><p>Concentrado obtido do sangue do próprio paciente, usado como complemento ao tratamento da artrose do joelho, quando indicado após avaliação individualizada.</p></div>
              <div className="card proc-card"><HeartPulse /><h3>Ortobiológicos — aspirado de medula óssea (BMA)</h3><p>Uso de concentrado celular obtido da própria medula óssea do paciente, em lesões articulares e tendíneas selecionadas, conforme indicação.</p></div>
              <div className="card proc-card"><Target /><h3>Bloqueios, hidrodissecção e agulhamento</h3><p>Procedimentos guiados por ultrassom para dor de origem nervosa, tendínea ou muscular, com indicação individualizada.</p></div>
              <div className="card proc-card"><Waves /><h3>Terapia por ondas de choque</h3><p>Tratamento não invasivo com ondas acústicas, indicado em tendinopatias e algumas dores crônicas.</p></div>
              <div className="card proc-card"><Syringe /><h3>Proloterapia</h3><p>Aplicação de solução que estimula a resposta de reparo em ligamentos e tendões, em casos selecionados.</p></div>
            </div>
            <div className="actions">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={18} /> Agendar avaliação pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="section-kicker">Quem vai te atender</p>
            <h2>Dr. Vitor Negreiro Leão</h2>
            <div className="lp-doctor">
              <img src="/dr-vitor.jpg" alt="Dr. Vitor Negreiro Leão" />
              <div>
                <p>Ortopedista com foco em joelho e em tratamento conservador da dor, com formação em cirurgia do joelho e em ultrassonografia musculoesquelética.</p>
                <ul>
                  <li>Fellowship em Cirurgia do Joelho — Hospital HOME, Brasília-DF (FIFA Medical Centre of Excellence)</li>
                  <li>Pós-graduação em Ultrassonografia Musculoesquelética — CETRUS, São Paulo</li>
                  <li>Membro da SBOT e da SBCJ • CRM-GO 22572 • RQE 16089</li>
                </ul>
                <div className="actions">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <MessageCircle size={18} /> Agendar avaliação pelo WhatsApp
                  </a>
                </div>
              </div>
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

        <section className="section cta-section">
          <div className="container cta-card">
            <div>
              <p className="section-kicker gold">Agendamento</p>
              <h2>Dê o primeiro passo: uma avaliação para entender a sua dor.</h2>
              <p>Atendimento particular, com plano de acompanhamento individualizado. Consultório Dr. Vitor, Posse-GO.</p>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <MessageCircle size={18} /> Agendar pelo WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-site-link">
          Quer conhecer todo o trabalho?{" "}
          <a href="https://drvitornleao.com.br/" target="_blank" rel="noopener noreferrer">Visite o site completo</a>
        </div>
        <div>Dr. Vitor Negreiro Leão • CRM-GO 22572 • CRM-DF 25086 • RQE 16089</div>
        <div>Consultório Dr. Vitor (Nara Brito Estética Avançada) — Rua 19 de Julho, Qd 26, Lt 10, Casa 02, S/N, Setor Augusto José Valente, Posse-GO, 73900-000</div>
        <div>{"LEAO & CARAZZAI SERVICOS MEDICOS LTDA • CNPJ 66.005.329/0001-53"}</div>
        <div>© {new Date().getFullYear()} — Todos os direitos reservados</div>
      </footer>

      <a href={wa} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Agende pelo WhatsApp">
        <MessageCircle size={26} />
        <span>Agende no WhatsApp</span>
      </a>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
