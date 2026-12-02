import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AREAS, CONTATO, DEMOS, ETAPAS, SOLUCOES, VIDEOS, type Status } from "@/data/landing";

type Solucao = (typeof SOLUCOES)[number];

const AREA_COR: Record<string, string> = {
  fis: "from-[#2F6FE4] to-[#22B8F0]",
  ia: "from-[#6366F1] to-[#3B82F6]",
  fin: "from-[#0EA5E9] to-[#14B8A6]",
  seg: "from-[#3B82F6] to-[#06B6D4]",
  aut: "from-[#2563EB] to-[#7C3AED]",
  plat: "from-[#1E54B8] to-[#3B82F6]",
  pme: "from-[#0891B2] to-[#22B8F0]",
  prod: "from-[#475569] to-[#3B82F6]",
};

const AREA_ICONE: Record<string, ReactNode> = {
  fis: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
  ia: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z" />,
  fin: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />,
  seg: <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4" />,
  aut: <path d="M4 7h10M10 3l4 4-4 4M20 17H10M14 13l-4 4 4 4" />,
  plat: <path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" />,
  pme: <path d="M4 9l2-5h12l2 5M4 9h16v11H4zM9 20v-6h6v6" />,
  prod: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />,
};

const STATUS_DOT: Record<Status, string> = {
  "Em produção": "bg-emerald-500",
  "Pronto para adaptar": "bg-[#3B82F6]",
  Novo: "bg-slate-400",
};

function Icone({ area, size = 40 }: { area: string; size?: number }) {
  return (
    <span
      className={`shrink-0 grid place-items-center rounded-[12px] bg-gradient-to-br ${AREA_COR[area]} text-white shadow-[0_6px_14px_-6px_rgba(47,111,228,.6)]`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {AREA_ICONE[area]}
      </svg>
    </span>
  );
}

function Chevron() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" aria-hidden="true" fill="none" stroke="#B6C2D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 1l6 6-6 6" />
    </svg>
  );
}

const TABS = [
  { id: "m-inicio", rotulo: "Início", icone: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> },
  { id: "m-demos", rotulo: "Demos", icone: <path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM10 9v6l5-3z" /> },
  { id: "m-solucoes", rotulo: "Soluções", icone: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /> },
  { id: "m-contato", rotulo: "Contato", icone: <path d="M4 5h16v11H8l-4 4zM8 10h8" /> },
];

export function MobileHome({
  Tela,
  HeroArt,
  SolucaoModal,
}: {
  Tela: (p: { app: string; linhas: (typeof DEMOS)[number]["linhas"]; chave: string; minH?: number }) => JSX.Element;
  HeroArt: () => JSX.Element;
  SolucaoModal: (p: { solucao: Solucao | null; onClose: () => void }) => JSX.Element;
}) {
  const [aba, setAba] = useState("m-inicio");
  const [rolou, setRolou] = useState(false);
  const [area, setArea] = useState("all");
  const [busca, setBusca] = useState("");
  const [aberta, setAberta] = useState<Solucao | null>(null);
  const [demo, setDemo] = useState(0);
  const carrossel = useRef<HTMLDivElement>(null);
  const emProducao = SOLUCOES.filter((s) => s.status === "Em produção").length;

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAba(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    TABS.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const onCarrossel = () => {
    const el = carrossel.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth;
    setDemo(Math.round(el.scrollLeft / (w + 12)));
  };

  const grupos = useMemo(() => {
    const t = busca.trim().toLowerCase();
    const filtradas = SOLUCOES.filter((s) => (area === "all" || s.area === area) && (!t || `${s.titulo} ${s.descricao}`.toLowerCase().includes(t)));
    return Object.keys(AREAS)
      .map((k) => ({ area: k, itens: filtradas.filter((s) => s.area === k) }))
      .filter((g) => g.itens.length);
  }, [area, busca]);
  const total = grupos.reduce((n, g) => n + g.itens.length, 0);

  return (
    <div className="pb-[calc(84px+env(safe-area-inset-bottom))]">
      {/* App bar */}
      <header
        className={`sticky top-0 z-30 transition-colors duration-200 ${rolou ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(59,130,246,.12)]" : "bg-transparent"}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="h-14 px-5 flex items-center justify-between">
          <a href="#m-inicio" className="flex items-center gap-2.5">
            <svg width="26" height="23" viewBox="0 0 34 30" aria-hidden="true">
              <path d="M0 0h6l9 27-3 3z" fill="#0B1220" /><path d="M34 0h-6l-9 27 3 3z" fill="#0B1220" /><path d="M17 6l4 4-4 4-4-4z" fill="#3B82F6" />
            </svg>
            <span className="font-display font-bold tracking-[3.5px] text-[15px]">NAWELL</span>
          </a>
          <Link to="/app" className="nw-tap h-9 px-3.5 rounded-full bg-white ring-1 ring-[#3B82F6]/20 text-[13px] font-semibold flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></svg>
            Entrar
          </Link>
        </div>
      </header>

      {/* Início */}
      <section id="m-inicio" className="px-4 pt-2">
        <div className="relative overflow-hidden rounded-[28px] px-5 pt-4 pb-5 bg-gradient-to-b from-[#EAF2FF] via-white to-white ring-1 ring-[#3B82F6]/15 shadow-[0_20px_40px_-24px_rgba(47,111,228,.45)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1E54B8] bg-white ring-1 ring-blue-200 rounded-full px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 nw-pulse" /> {emProducao} soluções em produção
            </span>
          </div>
          <div aria-hidden className="mx-auto my-1 w-[min(230px,64vw)] aspect-square pointer-events-none"><HeroArt /></div>
          <h1 className="font-display text-[28px] leading-[1.1] font-extrabold tracking-tight text-center mb-2">
            Transformamos complexidade em <span className="nw-grad">clareza.</span>
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 text-center mb-5 px-2">
            Agentes de IA, automações e integrações para o seu negócio.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <a href="#m-demos" className="nw-tap nw-btn text-white text-center text-[15px] font-semibold py-3.5 rounded-2xl">Ver rodando</a>
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="nw-tap bg-white text-center text-[15px] font-semibold py-3.5 rounded-2xl ring-1 ring-[#3B82F6]/20 flex items-center justify-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z" /></svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-5">
          {[
            ["ia", "Agentes"],
            ["fis", "Fiscal"],
            ["fin", "Fundos"],
            ["aut", "Integrações"],
          ].map(([k, l]) => (
            <button
              key={k} type="button"
              onClick={() => { setArea(k); setBusca(""); document.getElementById("m-solucoes")?.scrollIntoView({ behavior: "smooth" }); }}
              className="nw-tap flex flex-col items-center gap-1.5 py-1"
            >
              <Icone area={k} size={52} />
              <span className="text-[12px] font-semibold text-slate-700">{l}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 mt-5 rounded-2xl bg-white ring-1 ring-[#3B82F6]/12 divide-x divide-slate-100">
          {[
            [String(SOLUCOES.length), "soluções"],
            [String(emProducao), "rodando"],
            [String(Object.keys(AREAS).length), "áreas"],
            ["2–6", "semanas"],
          ].map(([v, l]) => (
            <div key={l} className="py-3 text-center">
              <div className="font-display text-[20px] font-extrabold nw-grad leading-tight">{v}</div>
              <div className="text-[11px] text-slate-500">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Demos */}
      <section id="m-demos" className="pt-9">
        <div className="px-5 flex items-end justify-between mb-3">
          <div>
            <h2 className="font-display text-[24px] font-extrabold leading-tight">Veja rodando</h2>
            <p className="text-[13px] text-slate-500">Deslize para ver cada solução</p>
          </div>
          <span className="text-[13px] font-semibold text-[#2F6FE4] tabular-nums">{demo + 1}/{DEMOS.length}</span>
        </div>
        <div ref={carrossel} onScroll={onCarrossel} className="nw-row flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 pb-2">
          {DEMOS.map((d, i) => (
            <article key={d.rotulo} className="snap-start shrink-0 w-[86%] rounded-[24px] bg-white ring-1 ring-[#3B82F6]/12 p-3 shadow-[0_14px_30px_-22px_rgba(11,18,32,.35)]">
              <div className="px-1.5 pt-1 pb-3">
                <div className="text-[11px] font-semibold text-[#1E54B8] mb-1">{d.area}</div>
                <h3 className="font-display text-[17px] font-bold leading-snug">{d.titulo}</h3>
              </div>
              <Tela app={d.app} linhas={d.linhas} chave={`m-demo-${i}`} minH={300} />
              <p className="text-[13px] text-slate-600 px-1.5 pt-3"><span className="font-semibold text-[#0B1220]">Resultado:</span> {d.resultado}</p>
            </article>
          ))}
        </div>
        <div className="flex justify-center gap-1.5 mt-2" aria-hidden="true">
          {DEMOS.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === demo ? "w-5 bg-[#3B82F6]" : "w-1.5 bg-blue-200"}`} />)}
        </div>
      </section>

      {/* Soluções */}
      <section id="m-solucoes" className="pt-9">
        <div className="px-5 mb-3">
          <h2 className="font-display text-[24px] font-extrabold leading-tight">Soluções</h2>
          <p className="text-[13px] text-slate-500">Toque em uma para ver em ação</p>
        </div>
        <div className="sticky top-[calc(56px+env(safe-area-inset-top))] z-20 bg-[#F7F9FD]/95 backdrop-blur-xl pt-1 pb-2.5">
          <div className="px-4">
            <label className="relative block">
              <span className="sr-only">Buscar solução</span>
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
              <input
                type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar soluções"
                className="w-full h-11 rounded-xl bg-[#E9EEF7] pl-10 pr-10 text-[16px] outline-none focus:ring-2 focus:ring-[#3B82F6] [&::-webkit-search-cancel-button]:hidden"
              />
              {busca && (
                <button type="button" onClick={() => setBusca("")} aria-label="Limpar busca" className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 grid place-items-center">
                  <span className="w-[18px] h-[18px] rounded-full bg-slate-400 text-white grid place-items-center text-[11px] font-bold">×</span>
                </button>
              )}
            </label>
          </div>
          <div className="nw-row flex gap-2 overflow-x-auto scroll-px-4 px-4 mt-2.5">
            {[["all", "Todas"], ...Object.entries(AREAS)].map(([k, l]) => (
              <button
                key={k} type="button" onClick={() => setArea(k)}
                className={`nw-tap shrink-0 h-8 px-3.5 rounded-full text-[13px] font-semibold whitespace-nowrap ${area === k ? "bg-[#0B1220] text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 pt-1 flex flex-col gap-5">
          {grupos.map((g) => (
            <div key={g.area}>
              <div className="px-1.5 pb-1.5 text-[12px] font-semibold text-slate-500 uppercase tracking-wide">{AREAS[g.area]}</div>
              <ul className="rounded-[20px] bg-white ring-1 ring-[#3B82F6]/10 overflow-hidden">
                {g.itens.map((s, i) => (
                  <li key={s.titulo}>
                    <button type="button" onClick={() => setAberta(s)} className="nw-row-btn w-full text-left flex items-center gap-3 pl-3.5 pr-4 py-3 active:bg-slate-50">
                      <Icone area={s.area} />
                      <span className={`flex-1 min-w-0 py-0.5 ${i ? "" : ""}`}>
                        <span className="flex items-center gap-1.5">
                          <span className="font-semibold text-[15px] leading-snug truncate">{s.titulo}</span>
                          {VIDEOS[s.titulo] && <span className="shrink-0 text-[10px] font-bold text-white bg-[#3B82F6] rounded px-1">VÍDEO</span>}
                        </span>
                        <span className="block text-[13px] text-slate-500 truncate">{s.descricao}</span>
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[s.status]}`} />{s.status}
                        </span>
                      </span>
                      <Chevron />
                    </button>
                    {i < g.itens.length - 1 && <div className="ml-[66px] h-px bg-slate-100" />}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {total === 0 && (
            <div className="text-center py-10 text-slate-500 text-[15px]">
              Nada encontrado para “{busca}”.
              <button type="button" onClick={() => { setBusca(""); setArea("all"); }} className="block mx-auto mt-3 text-[#2F6FE4] font-semibold">Limpar filtros</button>
            </div>
          )}
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="pt-9 px-4">
        <h2 className="font-display text-[24px] font-extrabold leading-tight px-1 mb-3">Como trabalhamos</h2>
        <ol className="rounded-[20px] bg-white ring-1 ring-[#3B82F6]/10 p-4">
          {ETAPAS.map((e, i) => (
            <li key={e.titulo} className="relative flex gap-3.5 pb-5 last:pb-0">
              {i < ETAPAS.length - 1 && <span aria-hidden className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-[#3B82F6]/40 to-[#3B82F6]/10" />}
              <span className="relative z-10 shrink-0 w-8 h-8 rounded-full nw-btn text-white text-[13px] font-bold grid place-items-center">{i + 1}</span>
              <div className="pt-0.5">
                <div className="flex items-baseline gap-2"><span className="font-bold text-[15px]">{e.titulo}</span><span className="text-[12px] text-[#2F6FE4] font-semibold">{e.prazo}</span></div>
                <p className="text-[14px] text-slate-600 leading-relaxed">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Contato */}
      <section id="m-contato" className="pt-9 px-4 pb-6">
        <div className="relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br from-[#2F6FE4] via-[#3B82F6] to-[#22B8F0] text-white shadow-[0_24px_40px_-24px_rgba(47,111,228,.8)]">
          <div aria-hidden className="absolute -right-10 -bottom-12 w-44 h-44 rotate-45 rounded-[28px] bg-white/15" />
          <h2 className="relative font-display text-[26px] font-extrabold leading-tight mb-2">Tem um processo que dá trabalho?</h2>
          <p className="relative text-[15px] text-white/85 mb-5">Em uma conversa mostramos como ele ficaria automatizado.</p>
          <div className="relative grid gap-2.5">
            <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="nw-tap bg-white text-[#1E54B8] text-center font-semibold py-3.5 rounded-2xl">Conversar no WhatsApp</a>
            <a href={`mailto:${CONTATO.email}`} className="nw-tap bg-white/15 ring-1 ring-white/40 text-center font-semibold py-3.5 rounded-2xl">Enviar e-mail</a>
          </div>
        </div>
        <ul className="mt-4 rounded-[20px] bg-white ring-1 ring-[#3B82F6]/10 overflow-hidden text-[15px]">
          <li><a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3.5 active:bg-slate-50"><span>WhatsApp</span><span className="text-slate-500 text-[14px] flex items-center gap-2">(11) 96527-2493 <Chevron /></span></a></li>
          <li className="ml-4 h-px bg-slate-100" />
          <li><a href={`mailto:${CONTATO.email}`} className="flex items-center justify-between gap-3 px-4 py-3.5 active:bg-slate-50"><span>E-mail</span><span className="text-slate-500 text-[14px] truncate flex items-center gap-2">{CONTATO.email} <Chevron /></span></a></li>
          <li className="ml-4 h-px bg-slate-100" />
          <li><Link to="/app" className="flex items-center justify-between px-4 py-3.5 active:bg-slate-50"><span>Plataforma tributária</span><span className="text-slate-500 text-[14px] flex items-center gap-2">Entrar <Chevron /></span></Link></li>
        </ul>
        <p className="text-center text-[12px] text-slate-400 mt-6">© {new Date().getFullYear()} Nawell · Transformamos complexidade em clareza.</p>
      </section>

      {/* Tab bar */}
      <nav
        aria-label="Navegação"
        className="fixed inset-x-0 bottom-0 z-40 bg-white/90 backdrop-blur-xl border-t border-[#3B82F6]/10"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-4 h-[64px]">
          {TABS.map((t) => {
            const on = aba === t.id;
            return (
              <li key={t.id}>
                <a
                  href={`#${t.id}`} aria-current={on ? "page" : undefined}
                  className={`nw-tap h-full flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${on ? "text-[#2F6FE4]" : "text-slate-400"}`}
                >
                  <span className={`grid place-items-center w-12 h-7 rounded-full transition-colors ${on ? "bg-blue-50" : ""}`}>
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{t.icone}</svg>
                  </span>
                  {t.rotulo}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <SolucaoModal solucao={aberta} onClose={() => setAberta(null)} />
    </div>
  );
}
