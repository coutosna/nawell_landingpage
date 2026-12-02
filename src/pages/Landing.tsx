import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AREAS, CONTATO, DEMOS, DEMO_POR_SOLUCAO, ETAPAS, SIMULACAO_POR_AREA, SOLUCOES, VIDEOS, type Linha, type Status } from "@/data/landing";
import { MobileHome } from "./MobileHome";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const INK = "#0B1220";
const BLUE = "#3B82F6";

const CSS = `
.nw-grid{background-image:linear-gradient(rgba(59,130,246,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,.07) 1px,transparent 1px);background-size:44px 44px}
.nw-glass{background:rgba(255,255,255,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(59,130,246,.16);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 10px 30px -12px rgba(11,18,32,.12)}
.nw-card{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.nw-card:hover{transform:translateY(-3px);border-color:rgba(59,130,246,.45);box-shadow:0 18px 40px -18px rgba(59,130,246,.45)}
.nw-grad{background:linear-gradient(90deg,#1E54B8,#3B82F6 45%,#22B8F0);-webkit-background-clip:text;background-clip:text;color:transparent}
.nw-btn{background:linear-gradient(135deg,#2F6FE4,#3B82F6 50%,#22B8F0);box-shadow:0 10px 28px -10px rgba(59,130,246,.7)}
.nw-btn:hover{filter:brightness(1.06)}
.nw-spin{animation:nw-spin 40s linear infinite;transform-origin:200px 200px}
.nw-spin-r{animation:nw-spin 60s linear infinite reverse;transform-origin:200px 200px}
.nw-float{animation:nw-float 6s ease-in-out infinite}
.nw-pulse{animation:nw-pulse 2.4s ease-in-out infinite}
.nw-in{animation:nw-in .35s ease-out both}
html{scroll-behavior:smooth;scroll-padding-top:72px}
.nw-tap{-webkit-tap-highlight-color:transparent;transition:transform .15s ease}
.nw-tap:active{transform:scale(.97)}
@media (max-width:767px){.nw-glass{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(255,255,255,.95)}.nw-card:hover{transform:none;box-shadow:0 10px 30px -12px rgba(11,18,32,.12)}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
.nw-row{scrollbar-width:none}.nw-row::-webkit-scrollbar{display:none}
@keyframes nw-spin{to{transform:rotate(360deg)}}
@keyframes nw-float{50%{transform:translateY(-10px)}}
@keyframes nw-pulse{50%{opacity:.35}}
@keyframes nw-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.nw-spin,.nw-spin-r,.nw-float,.nw-pulse,.nw-in{animation:none}}
`;

function Logo() {
  return (
    <svg width="32" height="28" viewBox="0 0 34 30" aria-hidden="true">
      <path d="M0 0h6l9 27-3 3z" fill={INK} />
      <path d="M34 0h-6l-9 27 3 3z" fill={INK} />
      <path d="M17 6l4 4-4 4-4-4z" fill={BLUE} />
    </svg>
  );
}

const chip = (on: boolean) =>
  `nw-tap shrink-0 snap-start whitespace-nowrap min-h-[44px] px-4 rounded-full text-sm font-medium border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
    on
      ? "text-white border-transparent nw-btn"
      : "bg-white/70 backdrop-blur text-[#0B1220] border-[#3B82F6]/20 hover:border-[#3B82F6]/60"
  }`;

const badge: Record<Status, string> = {
  "Em produção": "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
  "Pronto para adaptar": "bg-blue-50 text-blue-800 ring-1 ring-blue-200",
  Novo: "bg-slate-50 text-slate-700 ring-1 ring-slate-200",
};

const linhaClasse: Record<Linha["tipo"], string> = {
  eu: "self-end bg-gradient-to-br from-[#2F6FE4] to-[#3B82F6] text-white rounded-[14px_14px_4px_14px] max-w-[80%] px-3.5 py-2",
  bot: "self-start bg-white text-[#0B1220] rounded-[14px_14px_14px_4px] max-w-[80%] px-3.5 py-2 ring-1 ring-slate-200",
  sys: "self-center text-xs font-semibold text-[#1E54B8] bg-blue-50 rounded-full px-3 py-1",
  info: "bg-white ring-1 ring-slate-200 rounded-lg px-3 py-2",
  ok: "bg-white ring-1 ring-emerald-200 rounded-lg px-3 py-2 flex gap-2 before:content-['✓'] before:text-emerald-600 before:font-bold",
  erro: "bg-red-50 ring-1 ring-red-200 rounded-lg px-3 py-2 flex gap-2 before:content-['!'] before:text-red-600 before:font-bold",
};

function useTick(ativo: unknown, visivel = true) {
  const [tick, setTick] = useState(0);
  const reduzir = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => { setTick(0); }, [ativo]);
  useEffect(() => {
    if (reduzir || !visivel) return;
    const t = setInterval(() => setTick((n) => n + 1), 1300);
    return () => clearInterval(t);
  }, [reduzir, visivel]);
  return { tick, reduzir };
}

function Tela({ app, linhas, chave, minH = 420 }: { app: string; linhas: Linha[]; chave: string; minH?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const { tick, reduzir } = useTick(chave, visivel);
  const n = linhas.length;
  const visiveis = reduzir ? n : Math.min((tick % (n + 3)) + 1, n);
  return (
    <div ref={ref} className="nw-glass rounded-3xl p-3">
      <div className="flex items-center justify-between text-[13px] px-3 pt-1.5 pb-3">
        <span className="flex items-center gap-2 font-semibold min-w-0 truncate">
          <span className="hidden sm:flex gap-1"><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /></span>
          {app}
        </span>
        <span className="flex items-center gap-1.5 text-slate-500 shrink-0"><span className="w-2 h-2 rounded-full bg-emerald-500 nw-pulse" />ao vivo<span className="hidden sm:inline"> · simulação</span></span>
      </div>
      <div className="rounded-2xl p-3 md:p-4 flex flex-col gap-2.5 text-sm leading-snug bg-gradient-to-b from-[#F4F8FF] to-white ring-1 ring-blue-100" style={{ minHeight: minH }} aria-live="polite">
        {linhas.slice(0, visiveis).map((l, i) => (
          <div key={`${chave}-${i}`} className={`${linhaClasse[l.tipo]} nw-in`}>{l.texto}</div>
        ))}
      </div>
    </div>
  );
}

function embedUrl(url: string): { tipo: "iframe" | "video"; src: string } {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/);
  if (yt) return { tipo: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { tipo: "iframe", src: `https://player.vimeo.com/video/${vm[1]}` };
  const lo = url.match(/loom\.com\/share\/([\w-]+)/);
  if (lo) return { tipo: "iframe", src: `https://www.loom.com/embed/${lo[1]}` };
  return { tipo: "video", src: url };
}

function HeroArt() {
  const reduzir = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const C = 220;
  const nodes = [
    { t: "SPED", g: "S", x: 220, y: 44 },
    { t: "WhatsApp", g: "W", x: 384, y: 132 },
    { t: "ERP", g: "E", x: 384, y: 308 },
    { t: "NFS-e", g: "N", x: 220, y: 396 },
    { t: "Dados", g: "D", x: 56, y: 308 },
    { t: "IA", g: "IA", x: 56, y: 132 },
  ];
  const curva = (x: number, y: number) => {
    const mx = (x + C) / 2 + (y - C) * 0.18;
    const my = (y + C) / 2 - (x - C) * 0.18;
    return `M${x} ${y} Q${mx} ${my} ${C} ${C}`;
  };
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg viewBox="0 0 440 440" className="w-full" role="img" aria-label="Plataformas conectadas trocando dados com o núcleo da Nawell">
      <defs>
        <radialGradient id="hx-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3B82F6" stopOpacity=".32" />
          <stop offset=".55" stopColor="#22B8F0" stopOpacity=".08" />
          <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hx-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22B8F0" stopOpacity=".15" />
          <stop offset="1" stopColor="#2F6FE4" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="hx-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22B8F0" stopOpacity="0" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="hx-f1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7DD3FC" /><stop offset="1" stopColor="#3B82F6" /></linearGradient>
        <linearGradient id="hx-f2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE3FF" /><stop offset="1" stopColor="#60A5FA" /></linearGradient>
        <linearGradient id="hx-f3" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#1E54B8" /><stop offset="1" stopColor="#2F6FE4" /></linearGradient>
        <linearGradient id="hx-f4" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1E3A8A" /><stop offset="1" stopColor="#2563EB" /></linearGradient>
        <filter id="hx-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="hx-soft" x="-20%" y="-40%" width="140%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2F6FE4" floodOpacity=".18" /></filter>
      </defs>

      <circle cx={C} cy={C} r="200" fill="url(#hx-halo)" />

      <g className="nw-spin" style={{ transformOrigin: `${C}px ${C}px` }}>
        {ticks.map((d) => (
          <line key={d} x1={C} y1={C - 176} x2={C} y2={C - (d % 30 === 0 ? 166 : 171)} stroke="#3B82F6" strokeOpacity={d % 30 === 0 ? 0.5 : 0.2} strokeWidth="1.2" transform={`rotate(${d} ${C} ${C})`} />
        ))}
      </g>
      <g className="nw-spin-r" style={{ transformOrigin: `${C}px ${C}px` }} fill="none">
        <circle cx={C} cy={C} r="132" stroke="#3B82F6" strokeOpacity=".14" />
        <path d={`M${C + 132} ${C} A132 132 0 0 1 ${C} ${C + 132}`} stroke="url(#hx-arc)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="nw-spin" style={{ transformOrigin: `${C}px ${C}px` }} fill="none">
        <circle cx={C} cy={C} r="96" stroke="#22B8F0" strokeOpacity=".35" strokeDasharray="1 7" strokeLinecap="round" strokeWidth="2" />
        <path d={`M${C - 96} ${C} A96 96 0 0 1 ${C} ${C - 96}`} stroke="#3B82F6" strokeOpacity=".55" strokeWidth="1.5" />
      </g>

      {nodes.map((n) => (
        <path key={`l-${n.t}`} id={`hx-p-${n.g}`} d={curva(n.x, n.y)} fill="none" stroke="url(#hx-line)" strokeWidth="1.4" />
      ))}
      {!reduzir && nodes.map((n, i) => (
        <g key={`pk-${n.t}`}>
          <circle r="3.2" fill="#3B82F6">
            <animateMotion dur="2.6s" begin={`${i * 0.43}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1"><mpath href={`#hx-p-${n.g}`} /></animateMotion>
          </circle>
          <circle r="2.4" fill="#22B8F0" opacity=".9">
            <animateMotion dur="2.6s" begin={`${i * 0.43 + 1.3}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1"><mpath href={`#hx-p-${n.g}`} /></animateMotion>
          </circle>
        </g>
      ))}

      <g>
        <path d={`M${C} ${C - 74} L${C + 74} ${C} L${C} ${C + 74} L${C - 74} ${C} Z`} fill="#3B82F6" opacity=".45" filter="url(#hx-glow)">
          {!reduzir && <animate attributeName="opacity" values=".25;.55;.25" dur="3s" repeatCount="indefinite" />}
        </path>
        <path d={`M${C} ${C - 86} L${C + 86} ${C} L${C} ${C + 86} L${C - 86} ${C} Z`} fill="none" stroke="#3B82F6" strokeOpacity=".35">
          {!reduzir && <animate attributeName="stroke-opacity" values=".1;.5;.1" dur="3s" repeatCount="indefinite" />}
        </path>
        <path d={`M${C} ${C - 62} L${C} ${C} L${C - 62} ${C} Z`} fill="url(#hx-f1)" />
        <path d={`M${C} ${C - 62} L${C + 62} ${C} L${C} ${C} Z`} fill="url(#hx-f2)" />
        <path d={`M${C - 62} ${C} L${C} ${C} L${C} ${C + 62} Z`} fill="url(#hx-f3)" />
        <path d={`M${C} ${C} L${C + 62} ${C} L${C} ${C + 62} Z`} fill="url(#hx-f4)" />
        <path d={`M${C} ${C - 18} L${C + 18} ${C} L${C} ${C + 18} L${C - 18} ${C} Z`} fill="white" opacity=".9">
          {!reduzir && <animate attributeName="opacity" values=".5;1;.5" dur="1.6s" repeatCount="indefinite" />}
        </path>
      </g>

      {nodes.map((n) => {
        const w = 52 + n.t.length * 8.2;
        return (
          <g key={n.t} transform={`translate(${n.x - w / 2} ${n.y - 18})`} filter="url(#hx-soft)">
            <rect width={w} height="36" rx="12" fill="white" fillOpacity=".92" stroke="#3B82F6" strokeOpacity=".28" />
            <rect x="5" y="5" width="26" height="26" rx="8" fill="url(#hx-f1)" />
            <text x="18" y="22.5" textAnchor="middle" fontSize={n.g.length > 1 ? 10 : 12} fontWeight="800" fill="white">{n.g}</text>
            <text x="39" y="23" fontSize="13" fontWeight="600" fill="#0B1220">{n.t}</text>
            <circle cx={w - 9} cy="9" r="3" fill="#22C55E" className="nw-pulse" />
          </g>
        );
      })}
    </svg>
  );
}

function Demos() {
  const [ativo, setAtivo] = useState(0);
  const demo = DEMOS[ativo];
  const chips = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);
  const ir = (i: number) => setAtivo((i + DEMOS.length) % DEMOS.length);
  useEffect(() => {
    const el = chips.current?.children[ativo] as HTMLElement | undefined;
    const row = chips.current;
    if (el && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - 20, behavior: "smooth" });
  }, [ativo]);
  return (
    <section id="rodando" className="max-w-[1180px] mx-auto px-5 md:px-6 pt-16 md:pt-24 pb-6 md:pb-10">
      <p className="text-[#1E54B8] font-semibold text-sm mb-2">Demonstrações</p>
      <h2 className="font-display text-[30px] md:text-[44px] leading-[1.1] mb-3">Veja as soluções <span className="nw-grad">rodando</span></h2>
      <p className="text-base md:text-lg text-slate-600 mb-6 md:mb-7 max-w-2xl">Simulações das soluções em funcionamento, nas plataformas onde elas vivem.</p>
      <div ref={chips} className="nw-row flex md:flex-wrap gap-2.5 mb-6 md:mb-8 -mx-5 px-5 md:mx-0 md:px-0 overflow-x-auto md:overflow-visible snap-x scroll-px-5 md:scroll-px-0">
        {DEMOS.map((d, i) => (
          <button key={d.rotulo} className={chip(i === ativo)} onClick={() => setAtivo(i)}>
            {d.rotulo}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-6 md:gap-10 items-stretch">
        <div
          className="flex-[1_1_460px] min-w-0 order-2 md:order-1"
          onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (toque.current === null) return;
            const dx = e.changedTouches[0].clientX - toque.current;
            toque.current = null;
            if (Math.abs(dx) > 50) ir(ativo + (dx < 0 ? 1 : -1));
          }}
        >
          <Tela app={demo.app} linhas={demo.linhas} chave={`demo-${ativo}`} minH={340} />
          <div className="md:hidden flex items-center justify-between mt-3">
            <button type="button" onClick={() => ir(ativo - 1)} aria-label="Demonstração anterior" className="nw-tap w-11 h-11 grid place-items-center rounded-xl bg-white ring-1 ring-[#3B82F6]/25">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4L6 9l5 5" /></svg>
            </button>
            <div className="flex items-center gap-2" aria-hidden="true">
              {DEMOS.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all ${i === ativo ? "w-6 bg-[#3B82F6]" : "w-2 bg-blue-200"}`} />)}
            </div>
            <button type="button" onClick={() => ir(ativo + 1)} aria-label="Próxima demonstração" className="nw-tap w-11 h-11 grid place-items-center rounded-xl bg-white ring-1 ring-[#3B82F6]/25">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 4l5 5-5 5" /></svg>
            </button>
          </div>
          <p className="md:hidden text-center text-xs text-slate-500 mt-2">Deslize para ver outras demonstrações</p>
        </div>
        <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-3 md:gap-4 justify-center order-1 md:order-2">
          <span className="self-start text-xs font-semibold text-[#1E54B8] bg-blue-50 ring-1 ring-blue-200 rounded-full px-3 py-1">{demo.area}</span>
          <h3 className="font-display text-2xl md:text-3xl leading-tight">{demo.titulo}</h3>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">{demo.descricao}</p>
          <div className="nw-glass rounded-2xl p-4">
            <div className="text-xs font-semibold text-slate-500 mb-1">Resultado</div>
            <div className="font-semibold">{demo.resultado}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolucaoModal({ solucao, onClose }: { solucao: (typeof SOLUCOES)[number] | null; onClose: () => void }) {
  const s = solucao;
  const video = s ? VIDEOS[s.titulo] : undefined;
  const demoIdx = s ? DEMO_POR_SOLUCAO[s.titulo] : undefined;
  const sim = s ? (demoIdx !== undefined ? DEMOS[demoIdx] : SIMULACAO_POR_AREA[s.area]) : undefined;
  const emb = video ? embedUrl(video) : null;
  return (
    <Dialog open={!!s} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl w-full sm:w-[calc(100vw-24px)] max-h-[92dvh] overflow-y-auto bg-[#F7F9FD] border-[#3B82F6]/20 rounded-t-3xl sm:rounded-3xl p-5 md:p-7 text-[#0B1220] top-auto bottom-0 translate-y-0 sm:top-[50%] sm:bottom-auto sm:translate-y-[-50%]">
        {s && (
          <div className="flex flex-col gap-4">
            <div aria-hidden className="sm:hidden mx-auto -mt-2 mb-1 w-10 h-1.5 rounded-full bg-slate-300" />
            <div className="flex flex-wrap items-center gap-2 text-xs pr-8">
              <span className="font-semibold text-[#1E54B8] bg-blue-50 ring-1 ring-blue-200 rounded-full px-3 py-1">{AREAS[s.area]}</span>
              <span className={`${badge[s.status]} px-2 py-0.5 rounded-full font-semibold`}>{s.status}</span>
            </div>
            <DialogTitle className="font-display text-2xl md:text-3xl leading-tight">{s.titulo}</DialogTitle>
            <DialogDescription className="text-base text-slate-600 leading-relaxed">{s.descricao}</DialogDescription>
            {emb ? (
              <div className="rounded-2xl overflow-hidden ring-1 ring-blue-100 bg-black aspect-video">
                {emb.tipo === "iframe"
                  ? <iframe src={emb.src} title={`Vídeo: ${s.titulo}`} className="w-full h-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                  : <video src={emb.src} controls autoPlay muted playsInline className="w-full h-full" />}
              </div>
            ) : sim ? (
              <Tela app={sim.app} linhas={sim.linhas} chave={s.titulo} minH={320} />
            ) : null}
            {!emb && <p className="text-xs text-slate-500">Simulação ilustrativa do fluxo. Peça uma demonstração com seus próprios dados.</p>}
            <div className="grid sm:flex gap-3 pt-1">
              <a href="#contato" onClick={(e) => { onClose(); const m = document.getElementById("m-contato"); if (m && m.offsetParent) { e.preventDefault(); setTimeout(() => m.scrollIntoView({ behavior: "smooth" }), 250); } }} className="nw-btn text-white text-center px-5 py-3.5 rounded-xl font-semibold">Quero essa solução</a>
              <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="text-center px-5 py-3.5 rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">Falar no WhatsApp</a>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Catalogo() {
  const [area, setArea] = useState("all");
  const [busca, setBusca] = useState("");
  const [aberta, setAberta] = useState<(typeof SOLUCOES)[number] | null>(null);
  const [todas, setTodas] = useState(false);
  const LIMITE = 8;
  const lista = useMemo(() => {
    const t = busca.trim().toLowerCase();
    return SOLUCOES.filter((s) => (area === "all" || s.area === area) && (!t || `${s.titulo} ${s.descricao}`.toLowerCase().includes(t)));
  }, [area, busca]);
  return (
    <section id="solucoes" className="max-w-[1180px] mx-auto px-5 md:px-6 pt-14 md:pt-20 pb-6 md:pb-10">
      <p className="text-[#1E54B8] font-semibold text-sm mb-2">Catálogo</p>
      <h2 className="font-display text-[30px] md:text-[44px] leading-[1.1] mb-3"><span className="nw-grad">{SOLUCOES.length}</span> soluções para começar</h2>
      <p className="text-base md:text-lg text-slate-600 mb-6 md:mb-7 max-w-2xl">As marcadas como “Em produção” já rodam em clientes; as demais partem da mesma base.</p>
      <div className="nw-row flex md:flex-wrap gap-2.5 mb-4 -mx-5 px-5 md:mx-0 md:px-0 overflow-x-auto md:overflow-visible snap-x scroll-px-5 md:scroll-px-0">
        {[["all", "Todas"], ...Object.entries(AREAS)].map(([k, l]) => (
          <button key={k} className={chip(area === k)} onClick={() => { setArea(k); setTodas(false); }}>
            {l} <span className={area === k ? "opacity-80" : "text-slate-400"}>{k === "all" ? SOLUCOES.length : SOLUCOES.filter((x) => x.area === k).length}</span>
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="nw-busca">Buscar solução</label>
      <div className="relative w-full md:w-[420px] mb-5 md:mb-7">
      <input
        id="nw-busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar: WhatsApp, SPED, fundos…"
        className="w-full min-h-[48px] pl-4 pr-12 rounded-xl text-base nw-glass outline-none focus:ring-2 focus:ring-[#3B82F6] [&::-webkit-search-cancel-button]:hidden"
      />
      {busca && (
        <button type="button" onClick={() => setBusca("")} aria-label="Limpar busca" className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 grid place-items-center text-slate-500">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg>
        </button>
      )}
      </div>
      <div className="grid gap-3 md:gap-4 grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))]">
        {lista.map((s, i) => (
          <button key={s.titulo} type="button" onClick={() => setAberta(s)} aria-haspopup="dialog"
            className={`${!todas && i >= LIMITE ? "hidden md:flex" : "flex"} nw-tap text-left nw-glass nw-card rounded-2xl p-4 md:p-5 flex-col gap-2 md:gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6]`}>
            <div className="flex justify-between items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">{AREAS[s.area]}</span>
              <span className={`${badge[s.status]} px-2 py-0.5 rounded-full font-semibold whitespace-nowrap`}>{s.status}</span>
            </div>
            <h3 className="font-display text-lg leading-snug font-bold">{s.titulo}</h3>
            <p className="text-slate-600 text-[15px] leading-relaxed line-clamp-2 md:line-clamp-none">{s.descricao}</p>
            <span className="mt-auto pt-1 text-sm font-semibold text-[#2F6FE4] flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M6.5 5.2v5.6L11 8z" fill="currentColor" /></svg>
              {VIDEOS[s.titulo] ? "Ver vídeo" : "Ver em ação"}
            </span>
          </button>
        ))}
        {lista.length === 0 && <p className="text-slate-500 py-6">Nenhuma solução encontrada. Tente outra palavra ou a área “Todas”.</p>}
      </div>
      {!todas && lista.length > LIMITE && (
        <button type="button" onClick={() => setTodas(true)} className="md:hidden mt-4 w-full min-h-[48px] rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25 text-[#1E54B8]">
          Ver todas as {lista.length} soluções
        </button>
      )}
      <SolucaoModal solucao={aberta} onClose={() => setAberta(null)} />
    </section>
  );
}

export default function Landing() {
  const [menu, setMenu] = useState(false);
  const [barra, setBarra] = useState(false);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [menu]);
  useEffect(() => {
    let ultimo = window.scrollY;
    const contato = () => document.getElementById("contato");
    const onScroll = () => {
      const y = window.scrollY;
      const c = contato()?.getBoundingClientRect();
      const noContato = !!c && c.top < window.innerHeight && c.bottom > 0;
      const subindo = y < ultimo - 4;
      const descendo = y > ultimo + 4;
      if (y < 500 || noContato) setBarra(false);
      else if (subindo) setBarra(true);
      else if (descendo) setBarra(false);
      ultimo = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const emProducao = SOLUCOES.filter((s) => s.status === "Em produção").length;
  return (
    <div className="relative min-h-screen text-[#0B1220] overflow-x-clip" style={{ background: "#F7F9FD" }}>
      <style>{CSS}</style>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] nw-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 w-[620px] h-[620px] rounded-full bg-[#3B82F6]/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-[300px] -left-48 w-[480px] h-[480px] rounded-full bg-[#22B8F0]/12 blur-3xl" />

      <div className="md:hidden relative z-10">
        <MobileHome Tela={Tela} HeroArt={HeroArt} SolucaoModal={SolucaoModal} />
      </div>
      <div className="hidden md:block">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-[#3B82F6]/10">
        <div className="max-w-[1180px] mx-auto px-5 md:px-6 py-3 md:py-3.5 flex items-center justify-between gap-4">
          <a href="#topo" className="flex items-center gap-2.5 md:gap-3" onClick={() => setMenu(false)}>
            <Logo />
            <span className="font-display font-bold tracking-[4px] text-base md:text-lg">NAWELL</span>
          </a>
          <nav className="hidden md:flex items-center gap-5 text-[15px] font-medium">
            <a href="#rodando" className="hover:text-[#2F6FE4]">Veja rodando</a>
            <a href="#solucoes" className="hover:text-[#2F6FE4]">Soluções</a>
            <a href="#como" className="hover:text-[#2F6FE4]">Como trabalhamos</a>
            <Link to="/app" className="px-4 py-2.5 rounded-xl ring-1 ring-[#3B82F6]/25 bg-white/70 hover:ring-[#3B82F6]/60">Acessar plataforma</Link>
            <a href="#contato" className="nw-btn text-white px-4 py-2.5 rounded-xl font-semibold">Fale com a gente</a>
          </nav>
          <button
            type="button" className="md:hidden w-11 h-11 -mr-2 grid place-items-center rounded-xl text-[#0B1220]"
            aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-expanded={menu} aria-controls="nw-menu" onClick={() => setMenu((m) => !m)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menu ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h10" />}
            </svg>
          </button>
        </div>
        {menu && (
          <nav id="nw-menu" className="md:hidden border-t border-[#3B82F6]/10 bg-white px-5 pb-6 pt-2 flex flex-col text-lg font-semibold h-[calc(100dvh-60px)] overflow-y-auto">
            {[["#rodando", "Veja rodando"], ["#solucoes", "Soluções"], ["#como", "Como trabalhamos"], ["#contato", "Contato"]].map(([h, l]) => (
              <a key={h} href={h} onClick={() => setMenu(false)} className="nw-tap py-4 border-b border-slate-100 flex items-center justify-between">{l}<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"><path d="M6 3l5 5-5 5" /></svg></a>
            ))}
            <div className="grid gap-3 mt-4">
              <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="nw-btn text-white text-center py-3.5 rounded-xl text-base">Falar no WhatsApp</a>
              <Link to="/app" className="text-center py-3.5 rounded-xl ring-1 ring-[#3B82F6]/25 bg-white text-base">Acessar plataforma</Link>
            </div>
          </nav>
        )}
      </header>

      <section id="topo" className="relative max-w-[1180px] mx-auto px-5 md:px-6 pt-10 pb-10 md:pt-24 md:pb-12 flex flex-wrap gap-6 md:gap-10 items-center">
        <div className="flex-[1_1_500px] min-w-0">
          <span className="inline-flex items-center gap-2 text-[13px] md:text-sm font-semibold text-[#1E54B8] bg-white/80 ring-1 ring-blue-200 rounded-full px-3 py-1.5 mb-5 md:mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 nw-pulse" /> {emProducao} soluções já em produção
          </span>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-[64px] leading-[1.05] font-extrabold tracking-tight mb-4 md:mb-6 [overflow-wrap:anywhere]">
            Transformamos complexidade em <span className="nw-grad">clareza.</span>
          </h1>
          <p className="text-base md:text-xl leading-relaxed text-slate-600 mb-7 md:mb-9 max-w-[560px]">
            Agentes de IA, automações e integrações para o fiscal, o financeiro e o comercial: do SPED à venda pelo WhatsApp, dos dados de fundos à Reforma Tributária.
          </p>
          <div className="grid sm:flex sm:flex-wrap gap-3">
            <a href="#rodando" className="nw-tap nw-btn text-white text-center px-6 py-4 rounded-xl font-semibold">Ver soluções rodando</a>
            <a href="#solucoes" className="text-center px-6 py-4 rounded-xl font-semibold bg-white/80 ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">Catálogo completo</a>
          </div>
        </div>
        <div className="flex-[1_1_380px] min-w-0 flex justify-center -mx-2 md:mx-0"><div className="w-full max-w-[300px] sm:max-w-[360px] md:max-w-[480px]"><HeroArt /></div></div>
      </section>

      <section className="relative max-w-[1180px] mx-auto px-5 md:px-6">
        <div className="nw-glass rounded-2xl grid grid-cols-2 md:grid-cols-4 [&>*]:border-blue-100 [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b md:[&>*]:border-b-0 md:[&>*]:border-r md:[&>*:last-child]:border-r-0">
          {[
            [String(SOLUCOES.length), "soluções no catálogo"],
            [String(emProducao), "já rodando em clientes"],
            [String(Object.keys(AREAS).length), "áreas de atuação"],
            ["2–6 sem.", "para um piloto rodar"],
          ].map(([v, l]) => (
            <div key={l} className="p-4 md:p-6">
              <div className="font-display text-[28px] md:text-4xl font-extrabold nw-grad whitespace-nowrap">{v}</div>
              <div className="text-sm text-slate-600 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <Demos />
      <Catalogo />

      <section id="como" className="max-w-[1180px] mx-auto px-5 md:px-6 pt-14 md:pt-20 pb-14 md:pb-20">
        <p className="text-[#1E54B8] font-semibold text-sm mb-2">Método</p>
        <h2 className="font-display text-[30px] md:text-[44px] leading-[1.1] mb-6 md:mb-10">Como trabalhamos</h2>
        <ol className="grid gap-3 md:gap-4 grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))]">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className="nw-glass nw-card rounded-2xl p-5 md:p-6 grid grid-cols-[auto_1fr] md:block gap-x-4">
              <div className="row-span-3 font-display text-sm font-bold text-white nw-btn w-9 h-9 rounded-xl grid place-items-center md:mb-4">{i + 1}</div>
              <div className="font-bold text-lg">{e.titulo}</div>
              <div className="text-sm text-[#2F6FE4] font-medium mt-1 mb-2">{e.prazo}</div>
              <div className="text-slate-600 leading-relaxed">{e.texto}</div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contato" className="max-w-[1180px] mx-auto px-5 md:px-6 pb-14 md:pb-20">
        <div className="relative overflow-hidden rounded-3xl nw-glass p-6 md:p-14 flex flex-wrap gap-6 md:gap-8 items-center justify-between">
          <div aria-hidden className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#3B82F6]/20 blur-3xl" />
          <div className="relative flex-[1_1_420px] min-w-0">
            <h2 className="font-display text-[28px] md:text-4xl leading-tight mb-3">Tem um processo que dá trabalho?</h2>
            <p className="text-slate-600 text-lg">Em uma conversa mostramos como ele ficaria automatizado.</p>
          </div>
          <div className="relative grid w-full sm:w-auto sm:flex sm:flex-wrap gap-3">
            <a href={`mailto:${CONTATO.email}`} className="nw-btn text-white text-center px-6 py-4 rounded-xl font-semibold">Fale com a gente</a>
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="text-center px-6 py-4 rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#3B82F6]/10 bg-white/60 text-slate-500 text-sm">
        <div className="max-w-[1180px] mx-auto px-5 md:px-6 py-6 pb-8 md:pb-6 flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Nawell · Transformamos complexidade em clareza.</span>
          <Link to="/app" className="text-[#1E54B8] hover:underline">Acessar a plataforma de inteligência tributária</Link>
        </div>
      </footer>

      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-20 px-4 pt-3 bg-white/95 border-t border-[#3B82F6]/10 grid grid-cols-[1fr_auto] gap-2.5 transition-transform duration-300 ${barra && !menu ? "translate-y-0" : "translate-y-full"}`}
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
        aria-hidden={!barra}
      >
        <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="nw-tap nw-btn text-white text-center py-3.5 rounded-xl font-semibold" tabIndex={barra ? 0 : -1}>Falar no WhatsApp</a>
        <a href="#solucoes" tabIndex={barra ? 0 : -1} className="nw-tap px-4 py-3.5 rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25">Soluções</a>
      </div>
      </div>
    </div>
  );
}
