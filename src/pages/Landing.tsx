import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AREAS, CONTATO, DEMOS, ETAPAS, SOLUCOES, type Linha, type Status } from "@/data/landing";

const NAVY = "#0B1220";

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true" className={className}>
      <path d="M0 0h6l9 27-3 3z" fill="currentColor" />
      <path d="M34 0h-6l-9 27 3 3z" fill="currentColor" />
      <path d="M17 6l4 4-4 4-4-4z" fill="#3B82F6" />
    </svg>
  );
}

const chip = (on: boolean) =>
  `min-h-[44px] px-4 rounded-full text-sm font-medium border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
    on ? "bg-[#0B1220] text-white border-[#0B1220]" : "bg-white text-[#0B1220] border-[#C9CFDA] hover:border-[#0B1220]"
  }`;

const badge: Record<Status, string> = {
  "Em produção": "bg-green-100 text-green-900",
  "Pronto para adaptar": "bg-blue-100 text-blue-900",
  Novo: "bg-gray-100 text-gray-700",
};

const linhaClasse: Record<Linha["tipo"], string> = {
  eu: "self-end bg-[#D9FDD3] rounded-[10px_10px_2px_10px] max-w-[80%] px-3 py-2",
  bot: "self-start bg-white rounded-[10px_10px_10px_2px] max-w-[80%] px-3 py-2 shadow-sm",
  sys: "text-xs font-semibold text-slate-600 py-0.5",
  info: "bg-white border border-slate-200 rounded-lg px-3 py-2",
  ok: "bg-white border border-slate-200 border-l-4 border-l-green-600 rounded-lg px-3 py-2",
  erro: "bg-red-50 border border-red-200 border-l-4 border-l-red-600 rounded-lg px-3 py-2",
};

function Demos() {
  const [ativo, setAtivo] = useState(0);
  const [tick, setTick] = useState(0);
  const demo = DEMOS[ativo];
  const reduzir = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduzir) return;
    const t = setInterval(() => setTick((n) => n + 1), 1300);
    return () => clearInterval(t);
  }, [reduzir]);

  const n = demo.linhas.length;
  const visiveis = reduzir ? n : Math.min((tick % (n + 3)) + 1, n);

  return (
    <section id="rodando" className="max-w-[1180px] mx-auto px-6 pt-20 pb-10">
      <h2 className="font-display text-4xl leading-tight mb-2">Veja as soluções rodando</h2>
      <p className="text-lg text-slate-600 mb-6 max-w-2xl">Simulações das soluções em funcionamento, nas plataformas onde elas vivem. Escolha uma:</p>
      <div className="flex flex-wrap gap-2.5 mb-6">
        {DEMOS.map((d, i) => (
          <button key={d.rotulo} className={chip(i === ativo)} onClick={() => { setAtivo(i); setTick(0); }}>
            {d.rotulo}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-8 items-stretch">
        <div className="flex-[1_1_440px] min-w-0 rounded-2xl p-4" style={{ background: NAVY }}>
          <div className="flex items-center justify-between text-[13px] text-slate-300 px-1.5 pb-3.5">
            <span className="font-semibold text-white">{demo.app}</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" />ao vivo · simulação</span>
          </div>
          <div
            className="rounded-[10px] min-h-[400px] p-4 flex flex-col gap-2.5 text-sm leading-snug text-[#0B1220]"
            style={{ background: demo.tela === "chat" ? "#ECE5DD" : "#F3F5F9" }}
            aria-live="polite"
          >
            {demo.linhas.slice(0, visiveis).map((l, i) => (
              <div key={`${ativo}-${i}`} className={`${linhaClasse[l.tipo]} animate-in fade-in slide-in-from-bottom-1 duration-300`}>
                {l.texto}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-3.5 justify-center">
          <p className="text-[#1E54B8] font-semibold">{demo.area}</p>
          <h3 className="font-display text-3xl leading-tight">{demo.titulo}</h3>
          <p className="text-lg text-slate-600 leading-relaxed">{demo.descricao}</p>
          <p><strong>Resultado:</strong> {demo.resultado}</p>
        </div>
      </div>
    </section>
  );
}

function Catalogo() {
  const [area, setArea] = useState("all");
  const lista = useMemo(() => (area === "all" ? SOLUCOES : SOLUCOES.filter((s) => s.area === area)), [area]);
  return (
    <section id="solucoes" className="max-w-[1180px] mx-auto px-6 pt-16 pb-10">
      <h2 className="font-display text-4xl leading-tight mb-2">Catálogo completo: {SOLUCOES.length} soluções</h2>
      <p className="text-lg text-slate-600 mb-6 max-w-2xl">Filtre por área. As marcadas como “Em produção” já rodam em clientes; as demais partem da mesma base.</p>
      <div className="flex flex-wrap gap-2.5 mb-7">
        {[["all", "Todas"], ...Object.entries(AREAS)].map(([k, l]) => (
          <button key={k} className={chip(area === k)} onClick={() => setArea(k)}>{l}</button>
        ))}
      </div>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(270px,1fr))]">
        {lista.map((s) => (
          <article key={s.titulo} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-2">
            <div className="flex justify-between gap-2 text-xs">
              <span className="text-slate-600">{AREAS[s.area]}</span>
              <span className={`${badge[s.status]} px-2 py-0.5 rounded-full font-semibold whitespace-nowrap`}>{s.status}</span>
            </div>
            <h3 className="font-display text-lg leading-snug">{s.titulo}</h3>
            <p className="text-slate-600 text-[15px] leading-relaxed">{s.descricao}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="landing min-h-screen bg-[#F7F8FA] text-[#0B1220]" style={{ fontFamily: "Manrope, \"Segoe UI\", system-ui, sans-serif" }}>
      <header className="border-b border-slate-200">
        <div className="max-w-[1180px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <a href="#topo" className="flex items-center gap-3 text-[#0B1220] no-underline">
            <Logo />
            <span className="font-display font-bold tracking-[4px] text-xl">NAWELL</span>
          </a>
          <nav className="flex flex-wrap items-center gap-5 text-[15px]">
            <a href="#rodando" className="hover:text-[#1E54B8]">Veja rodando</a>
            <a href="#solucoes" className="hover:text-[#1E54B8]">Soluções</a>
            <a href="#como" className="hover:text-[#1E54B8]">Como trabalhamos</a>
            <Link to="/app" className="border border-[#C9CFDA] px-4 py-2.5 rounded-lg hover:border-[#0B1220]">Acessar plataforma</Link>
            <a href="#contato" className="bg-[#0B1220] text-white px-4 py-2.5 rounded-lg font-semibold">Fale com a gente</a>
          </nav>
        </div>
      </header>

      <section id="topo" className="text-white" style={{ background: NAVY }}>
        <div className="max-w-[1180px] mx-auto px-6 py-20 flex flex-wrap gap-12 items-center">
          <div className="flex-[1_1_480px] min-w-0">
            <p className="text-[#8FB4F5] font-semibold text-[15px] mb-4">Agentes de IA · Automação fiscal · Integrações</p>
            <h1 className="font-display text-5xl md:text-[56px] leading-[1.05] font-bold mb-5">
              Transformamos complexidade em <span className="text-[#3B82F6]">clareza.</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-slate-300 mb-8 max-w-[560px]">
              {SOLUCOES.length} soluções em agentes, automações e integrações, muitas já rodando em produção: do SPED à venda pelo WhatsApp, dos dados de fundos à Reforma Tributária.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#rodando" className="bg-[#3B82F6] hover:bg-[#2F6FE4] text-white px-6 py-4 rounded-lg font-semibold">Ver soluções rodando</a>
              <a href="#solucoes" className="border border-[#3A4760] text-white px-6 py-4 rounded-lg font-semibold">Catálogo completo</a>
            </div>
          </div>
          <div className="flex-[1_1_380px] min-w-0 flex justify-center">
            <svg viewBox="0 0 400 340" className="w-full max-w-[420px]" role="img" aria-label="Sistemas dispersos convergindo para um ponto de clareza">
              <g stroke="#2A3A58" strokeWidth="1.5" fill="none">
                <path d="M40 40 C140 60 160 150 200 170" /><path d="M40 170 C120 170 150 170 200 170" /><path d="M40 300 C140 280 160 190 200 170" />
                <path d="M360 40 C260 60 240 150 200 170" /><path d="M360 300 C260 280 240 190 200 170" />
              </g>
              <g fill="#16233D" stroke="#2F4268">
                <rect x="8" y="24" width="64" height="32" rx="6" /><rect x="8" y="154" width="64" height="32" rx="6" /><rect x="8" y="284" width="64" height="32" rx="6" />
                <rect x="328" y="24" width="64" height="32" rx="6" /><rect x="328" y="284" width="64" height="32" rx="6" />
              </g>
              <g fill="#8FB4F5" fontSize="12" textAnchor="middle">
                <text x="40" y="44">SPED</text><text x="40" y="174">ERP</text><text x="40" y="304">NFS-e</text><text x="360" y="44">WhatsApp</text><text x="360" y="304">Dados</text>
              </g>
              <path d="M200 128 L242 170 L200 212 L158 170 Z" fill="#3B82F6" />
            </svg>
          </div>
        </div>
      </section>

      <Demos />
      <Catalogo />

      <section id="como" className="max-w-[1180px] mx-auto px-6 pt-14 pb-20">
        <h2 className="font-display text-4xl leading-tight mb-8">Como trabalhamos</h2>
        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
          {ETAPAS.map((e) => (
            <div key={e.titulo}>
              <div className="h-1 bg-[#0B1220] mb-3.5" />
              <div className="font-semibold text-lg">{e.titulo}</div>
              <div className="text-sm text-[#1E54B8] mt-1 mb-2">{e.prazo}</div>
              <div className="text-slate-600 leading-relaxed">{e.texto}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="text-white" style={{ background: NAVY }}>
        <div className="max-w-[1180px] mx-auto px-6 py-16 flex flex-wrap gap-8 items-center justify-between">
          <div className="flex-[1_1_420px] min-w-0">
            <h2 className="font-display text-4xl leading-tight mb-3">Tem um processo que dá trabalho?</h2>
            <p className="text-slate-300 text-lg">Em uma conversa mostramos como ele ficaria automatizado.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${CONTATO.email}`} className="bg-[#3B82F6] hover:bg-[#2F6FE4] text-white px-6 py-4 rounded-lg font-semibold">Fale com a gente</a>
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="border border-[#3A4760] text-white px-6 py-4 rounded-lg font-semibold">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="bg-[#070C16] text-slate-400 text-sm">
        <div className="max-w-[1180px] mx-auto px-6 py-6 flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Nawell · Transformamos complexidade em clareza.</span>
          <Link to="/app" className="text-slate-300 hover:text-white">Acessar a plataforma de inteligência tributária</Link>
        </div>
      </footer>
    </div>
  );
}
