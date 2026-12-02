import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AREAS, CONTATO, DEMOS, DEMO_POR_SOLUCAO, ETAPAS, SIMULACAO_POR_AREA, SOLUCOES, VIDEOS, type Linha, type Status } from "@/data/landing";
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
  `min-h-[44px] px-4 rounded-full text-sm font-medium border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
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

function useTick(ativo: unknown) {
  const [tick, setTick] = useState(0);
  const reduzir = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => { setTick(0); }, [ativo]);
  useEffect(() => {
    if (reduzir) return;
    const t = setInterval(() => setTick((n) => n + 1), 1300);
    return () => clearInterval(t);
  }, [reduzir]);
  return { tick, reduzir };
}

function Tela({ app, linhas, chave, minH = 420 }: { app: string; linhas: Linha[]; chave: string; minH?: number }) {
  const { tick, reduzir } = useTick(chave);
  const n = linhas.length;
  const visiveis = reduzir ? n : Math.min((tick % (n + 3)) + 1, n);
  return (
    <div className="nw-glass rounded-3xl p-3">
      <div className="flex items-center justify-between text-[13px] px-3 pt-1.5 pb-3">
        <span className="flex items-center gap-2 font-semibold">
          <span className="flex gap-1"><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /><i className="w-2.5 h-2.5 rounded-full bg-slate-200" /></span>
          {app}
        </span>
        <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2 h-2 rounded-full bg-emerald-500 nw-pulse" />ao vivo · simulação</span>
      </div>
      <div className="rounded-2xl p-4 flex flex-col gap-2.5 text-sm leading-snug bg-gradient-to-b from-[#F4F8FF] to-white ring-1 ring-blue-100" style={{ minHeight: minH }} aria-live="polite">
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
  const nodes = [
    ["SPED", 200, 28], ["WhatsApp", 350, 120], ["ERP", 350, 280], ["NFS-e", 200, 372], ["Dados", 50, 280], ["IA", 50, 120],
  ] as const;
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-[460px] nw-float" role="img" aria-label="Sistemas conectados convergindo para o núcleo da Nawell">
      <defs>
        <radialGradient id="nw-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3B82F6" stopOpacity=".35" />
          <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nw-dia" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22B8F0" />
          <stop offset="1" stopColor="#2F6FE4" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="150" fill="url(#nw-core)" />
      <g className="nw-spin" fill="none" stroke="#3B82F6" strokeOpacity=".35">
        <circle cx="200" cy="200" r="172" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="120" strokeDasharray="60 14" strokeOpacity=".2" />
      </g>
      <g className="nw-spin-r" fill="none" stroke="#22B8F0" strokeOpacity=".4">
        <circle cx="200" cy="200" r="90" strokeDasharray="4 8" />
      </g>
      {nodes.map(([, x, y]) => (
        <line key={`${x}-${y}`} x1={x} y1={y} x2="200" y2="200" stroke="#3B82F6" strokeOpacity=".3" strokeDasharray="3 5" />
      ))}
      {nodes.map(([t, x, y]) => (
        <g key={t}>
          <rect x={x - 38} y={y - 15} width="76" height="30" rx="15" fill="white" stroke="#3B82F6" strokeOpacity=".35" />
          <circle cx={x - 24} cy={y} r="3.5" fill="#22C55E" className="nw-pulse" />
          <text x={x + 5} y={y + 4.5} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>{t}</text>
        </g>
      ))}
      <path d="M200 150 L250 200 L200 250 L150 200 Z" fill="url(#nw-dia)" />
      <path d="M200 150 L250 200 L200 200 Z" fill="white" fillOpacity=".25" />
    </svg>
  );
}

function Demos() {
  const [ativo, setAtivo] = useState(0);
  const demo = DEMOS[ativo];
  return (
    <section id="rodando" className="max-w-[1180px] mx-auto px-6 pt-24 pb-10">
      <p className="text-[#1E54B8] font-semibold text-sm mb-2">Demonstrações</p>
      <h2 className="font-display text-4xl md:text-[44px] leading-tight mb-3">Veja as soluções <span className="nw-grad">rodando</span></h2>
      <p className="text-lg text-slate-600 mb-7 max-w-2xl">Simulações das soluções em funcionamento, nas plataformas onde elas vivem.</p>
      <div className="flex flex-wrap gap-2.5 mb-8">
        {DEMOS.map((d, i) => (
          <button key={d.rotulo} className={chip(i === ativo)} onClick={() => setAtivo(i)}>
            {d.rotulo}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-10 items-stretch">
        <div className="flex-[1_1_460px] min-w-0">
          <Tela app={demo.app} linhas={demo.linhas} chave={`demo-${ativo}`} />
        </div>
        <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-4 justify-center">
          <span className="self-start text-xs font-semibold text-[#1E54B8] bg-blue-50 ring-1 ring-blue-200 rounded-full px-3 py-1">{demo.area}</span>
          <h3 className="font-display text-3xl leading-tight">{demo.titulo}</h3>
          <p className="text-lg text-slate-600 leading-relaxed">{demo.descricao}</p>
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
      <DialogContent className="max-w-3xl w-[calc(100vw-24px)] max-h-[92vh] overflow-y-auto bg-[#F7F9FD] border-[#3B82F6]/20 rounded-3xl p-5 md:p-7 text-[#0B1220]">
        {s && (
          <div className="flex flex-col gap-4">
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
            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#contato" onClick={onClose} className="nw-btn text-white px-5 py-3 rounded-xl font-semibold">Quero essa solução</a>
              <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">Falar no WhatsApp</a>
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
  const lista = useMemo(() => {
    const t = busca.trim().toLowerCase();
    return SOLUCOES.filter((s) => (area === "all" || s.area === area) && (!t || `${s.titulo} ${s.descricao}`.toLowerCase().includes(t)));
  }, [area, busca]);
  return (
    <section id="solucoes" className="max-w-[1180px] mx-auto px-6 pt-20 pb-10">
      <p className="text-[#1E54B8] font-semibold text-sm mb-2">Catálogo</p>
      <h2 className="font-display text-4xl md:text-[44px] leading-tight mb-3"><span className="nw-grad">{SOLUCOES.length}</span> soluções para começar</h2>
      <p className="text-lg text-slate-600 mb-7 max-w-2xl">As marcadas como “Em produção” já rodam em clientes; as demais partem da mesma base.</p>
      <div className="flex flex-wrap gap-2.5 mb-4">
        {[["all", "Todas"], ...Object.entries(AREAS)].map(([k, l]) => (
          <button key={k} className={chip(area === k)} onClick={() => setArea(k)}>{l}</button>
        ))}
      </div>
      <label className="sr-only" htmlFor="nw-busca">Buscar solução</label>
      <input
        id="nw-busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar: WhatsApp, SPED, fundos…"
        className="w-full md:w-[420px] mb-7 min-h-[46px] px-4 rounded-xl text-base nw-glass outline-none focus:ring-2 focus:ring-[#3B82F6]"
      />
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(270px,1fr))]">
        {lista.map((s) => (
          <button key={s.titulo} type="button" onClick={() => setAberta(s)} aria-haspopup="dialog"
            className="text-left nw-glass nw-card rounded-2xl p-5 flex flex-col gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6]">
            <div className="flex justify-between items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">{AREAS[s.area]}</span>
              <span className={`${badge[s.status]} px-2 py-0.5 rounded-full font-semibold whitespace-nowrap`}>{s.status}</span>
            </div>
            <h3 className="font-display text-lg leading-snug font-bold">{s.titulo}</h3>
            <p className="text-slate-600 text-[15px] leading-relaxed">{s.descricao}</p>
            <span className="mt-auto pt-1 text-sm font-semibold text-[#2F6FE4] flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M6.5 5.2v5.6L11 8z" fill="currentColor" /></svg>
              {VIDEOS[s.titulo] ? "Ver vídeo" : "Ver em ação"}
            </span>
          </button>
        ))}
        {lista.length === 0 && <p className="text-slate-500">Nenhuma solução com esse filtro.</p>}
      </div>
      <SolucaoModal solucao={aberta} onClose={() => setAberta(null)} />
    </section>
  );
}

export default function Landing() {
  const emProducao = SOLUCOES.filter((s) => s.status === "Em produção").length;
  return (
    <div className="relative min-h-screen text-[#0B1220] overflow-x-clip" style={{ background: "#F7F9FD" }}>
      <style>{CSS}</style>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] nw-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 w-[620px] h-[620px] rounded-full bg-[#3B82F6]/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-[300px] -left-48 w-[480px] h-[480px] rounded-full bg-[#22B8F0]/12 blur-3xl" />

      <header className="sticky top-0 z-20 bg-white/70 backdrop-blur-xl border-b border-[#3B82F6]/10">
        <div className="max-w-[1180px] mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <a href="#topo" className="flex items-center gap-3">
            <Logo />
            <span className="font-display font-bold tracking-[4px] text-lg">NAWELL</span>
          </a>
          <nav className="flex flex-wrap items-center gap-5 text-[15px] font-medium">
            <a href="#rodando" className="hover:text-[#2F6FE4]">Veja rodando</a>
            <a href="#solucoes" className="hover:text-[#2F6FE4]">Soluções</a>
            <a href="#como" className="hover:text-[#2F6FE4]">Como trabalhamos</a>
            <Link to="/app" className="px-4 py-2.5 rounded-xl ring-1 ring-[#3B82F6]/25 bg-white/70 hover:ring-[#3B82F6]/60">Acessar plataforma</Link>
            <a href="#contato" className="nw-btn text-white px-4 py-2.5 rounded-xl font-semibold">Fale com a gente</a>
          </nav>
        </div>
      </header>

      <section id="topo" className="relative max-w-[1180px] mx-auto px-6 pt-16 pb-12 md:pt-24 flex flex-wrap gap-10 items-center">
        <div className="flex-[1_1_500px] min-w-0">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E54B8] bg-white/80 ring-1 ring-blue-200 rounded-full px-3 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 nw-pulse" /> {emProducao} soluções já em produção
          </span>
          <h1 className="font-display text-5xl md:text-[64px] leading-[1.02] font-extrabold tracking-tight mb-6">
            Transformamos complexidade em <span className="nw-grad">clareza.</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-slate-600 mb-9 max-w-[560px]">
            Agentes de IA, automações e integrações para o fiscal, o financeiro e o comercial: do SPED à venda pelo WhatsApp, dos dados de fundos à Reforma Tributária.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#rodando" className="nw-btn text-white px-6 py-4 rounded-xl font-semibold">Ver soluções rodando</a>
            <a href="#solucoes" className="px-6 py-4 rounded-xl font-semibold bg-white/80 ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">Catálogo completo</a>
          </div>
        </div>
        <div className="flex-[1_1_380px] min-w-0 flex justify-center"><HeroArt /></div>
      </section>

      <section className="relative max-w-[1180px] mx-auto px-6">
        <div className="nw-glass rounded-2xl grid grid-cols-2 md:grid-cols-4 divide-x divide-blue-100">
          {[
            [String(SOLUCOES.length), "soluções no catálogo"],
            [String(emProducao), "já rodando em clientes"],
            [String(Object.keys(AREAS).length), "áreas de atuação"],
            ["2–6 sem.", "para um piloto rodar"],
          ].map(([v, l]) => (
            <div key={l} className="p-5 md:p-6">
              <div className="font-display text-3xl md:text-4xl font-extrabold nw-grad">{v}</div>
              <div className="text-sm text-slate-600 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <Demos />
      <Catalogo />

      <section id="como" className="max-w-[1180px] mx-auto px-6 pt-20 pb-20">
        <p className="text-[#1E54B8] font-semibold text-sm mb-2">Método</p>
        <h2 className="font-display text-4xl md:text-[44px] leading-tight mb-10">Como trabalhamos</h2>
        <ol className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className="nw-glass nw-card rounded-2xl p-6">
              <div className="font-display text-sm font-bold text-white nw-btn w-9 h-9 rounded-xl grid place-items-center mb-4">{i + 1}</div>
              <div className="font-bold text-lg">{e.titulo}</div>
              <div className="text-sm text-[#2F6FE4] font-medium mt-1 mb-2">{e.prazo}</div>
              <div className="text-slate-600 leading-relaxed">{e.texto}</div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contato" className="max-w-[1180px] mx-auto px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl nw-glass p-8 md:p-14 flex flex-wrap gap-8 items-center justify-between">
          <div aria-hidden className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#3B82F6]/20 blur-3xl" />
          <div className="relative flex-[1_1_420px] min-w-0">
            <h2 className="font-display text-4xl leading-tight mb-3">Tem um processo que dá trabalho?</h2>
            <p className="text-slate-600 text-lg">Em uma conversa mostramos como ele ficaria automatizado.</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <a href={`mailto:${CONTATO.email}`} className="nw-btn text-white px-6 py-4 rounded-xl font-semibold">Fale com a gente</a>
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="px-6 py-4 rounded-xl font-semibold bg-white ring-1 ring-[#3B82F6]/25 hover:ring-[#3B82F6]/60">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#3B82F6]/10 bg-white/60 text-slate-500 text-sm">
        <div className="max-w-[1180px] mx-auto px-6 py-6 flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Nawell · Transformamos complexidade em clareza.</span>
          <Link to="/app" className="text-[#1E54B8] hover:underline">Acessar a plataforma de inteligência tributária</Link>
        </div>
      </footer>
    </div>
  );
}
