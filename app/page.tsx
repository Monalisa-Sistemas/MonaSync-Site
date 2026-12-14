"use client";
import dynamic from "next/dynamic";
import { Component, type ReactNode, useRef, useState, useEffect } from "react";
import { useStory } from "./useStory";
const Studio = dynamic(() => import("./Studio"), { ssr: false });
class RenderBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const chapters = [
  [
    "Caixa",
    "O caminho da venda",
    "Do caixa",
    "à gestão",
    "Um café de R$ 48,90 passa pelo leitor. Role para acompanhar essa venda do PDV ao MonaSync.",
    "Explorar a jornada",
  ],
  [
    "Pagamento",
    "Cartão por aproximação",
    "Um toque",
    "no crédito",
    "O valor aparece na maquininha. O cliente aproxima o cartão e o caixa recebe a confirmação.",
    "Imprimir recibo",
  ],
  [
    "Impressão",
    "Pagamento aprovado",
    "Recibo",
    "na mão",
    "O pagamento de R$ 48,90 foi aprovado. Enquanto o recibo sai, o caixa prepara os dados da venda.",
    "Acompanhar o envio",
  ],
  [
    "Envio",
    "Dados em trânsito",
    "A venda",
    "em trânsito",
    "O caixa envia os itens e o total da compra. Se a conexão cair, a venda aguarda uma nova tentativa.",
    "Ver sincronização",
  ],
  [
    "Sincronização",
    "Confirmação de recebimento",
    "Recebida",
    "uma só vez",
    "O MonaSync registra a venda e confirma o recebimento. Se o caixa reenviar os dados, a venda continua sendo uma só.",
    "Seguir para a gestão",
  ],
  [
    "Gestão",
    "Operação conectada",
    "A venda",
    "na gestão",
    "Os mesmos R$ 48,90 do recibo chegam à gestão. A equipe pode conferir a venda pelo caixa de origem.",
    "Rever a jornada",
  ],
];
function Arrow({ angle = 0 }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      style={{ transform: "rotate(" + angle + "deg)" }}
      aria-hidden="true"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
export default function Page() {
  const { chapter, go, progress, draw, reduced, setReduced } = useStory();
  const [webGL, setWebGL] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const probe = document.createElement("canvas").getContext("webgl2");
    setWebGL(!!probe);
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);
  function showPoster() {
    draw.current = () => {};
    setWebGL(false);
    setReady(false);
  }
  useEffect(() => {
    const openResource = () => {
      if (["#versoes", "#integracoes", "#recursos"].includes(location.hash)) {
        location.replace("./recursos.html" + location.hash);
      }
    };
    openResource();
    window.addEventListener("hashchange", openResource);
    return () => window.removeEventListener("hashchange", openResource);
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const [, tag, line1, line2, copy, cta] = chapters[chapter];
  return (
    <div id="story">
      <main className={chapter === 3 || chapter === 4 ? "dark" : ""}>
        <div className="stage" aria-hidden="true">
          {!ready && (
            <picture>
              <source media="(max-aspect-ratio:114/100)" srcSet={"./shotm" + chapter + ".webp"} />
              <img alt="" src={"./shot" + chapter + ".webp"} />
            </picture>
          )}
          {webGL && (
            <RenderBoundary onFailure={showPoster}>
              <Studio
                onFailure={showPoster}
                progress={progress}
                draw={draw}
                onReady={() => setReady(true)}
              />
            </RenderBoundary>
          )}
        </div>
        <header>
          <button className="logo" onClick={() => go(0)}>
            <span />
            MonaSync
          </button>
          <nav aria-label="Capítulos">
            {chapters.map(([name], i) => (
              <button
                key={name}
                aria-label={name}
                data-order={"0" + (i + 1)}
                aria-current={chapter === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                <span>{name}</span>
              </button>
            ))}
          </nav>
          <div className="tools">
            <button className="about" aria-label="Sobre o MonaSync" title="Sobre o MonaSync"
              onClick={() => dialog.current?.showModal()}>i</button>
            <a className="download" href="./baixar.html" aria-label="Baixar para Windows">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
              </svg>
              <span>Baixar<span className="platform"> para Windows</span></span>
            </a>
          </div>
        </header>
        <article aria-live="polite" data-step={chapter}>
          <div className="tag">
            <i />
            {tag}
          </div>
          <h1>
            {line1}
            <br />
            {line2}
            <em>.</em>
          </h1>
          <p>{copy}</p>
          <button className="cta" onClick={() => go((chapter + 1) % 6)}>
            {cta}
            <Arrow angle={chapter === 5 ? -90 : 90} />
          </button>
        </article>
        <footer>
          <div className="count">
            0{chapter + 1}
            <div className="track">
              <div />
            </div>
            <span>06</span>
          </div>
          <button className="motion" aria-pressed={reduced} onClick={() => setReduced(!reduced)}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={reduced ? "M2 12h20" : "M2 11v2m4-5v8m4-13v18m4-14v10m4-8v6m4-4v2"} />
            </svg>
            {reduced ? "Ativar movimento" : "Reduzir movimento"}
          </button>
        </footer>
        <dialog data-lenis-prevent ref={dialog} aria-labelledby="about-title">
          <button className="close" aria-label="Fechar" onClick={() => dialog.current?.close()}>
            ×
          </button>
          <div className="tag">
            <i />
            Monalisa Sistemas
          </div>
          <h2 id="about-title">Sobre o MonaSync</h2>
          <p>
            O MonaSync integra os caixas da loja ao sistema de gestão. Ele recebe vendas do Monalisa PDV,
            confirma o registro e acompanha o envio ao sistema de destino.
          </p>
          <p>Esta demonstração usa dados fictícios e uma tela de gestão ilustrativa.</p>
          <p className="resources">
            <a href="./recursos.html#recursos">Recursos</a>
            <a href="./recursos.html#integracoes">Integrações</a>
            <a href="./recursos.html#versoes">Notas de versão</a>
          </p>
          <button className="cta" onClick={() => dialog.current?.close()}>
            Voltar à jornada <Arrow />
          </button>
        </dialog>
      </main>
    </div>
  );
}
