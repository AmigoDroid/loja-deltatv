import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { loadApps, usingMock } from "./api.js";
import { PLATFORMS, detectPlatform, installSteps } from "./platforms.js";

/* ---------- rotas simples: "/" e "/app/<slug>" (o servidor manda tudo para o index.html) ---------- */
function usePath() {
  const [path, setPath] = useState(location.pathname);
  useEffect(() => { const on = () => setPath(location.pathname); addEventListener("popstate", on); return () => removeEventListener("popstate", on); }, []);
  return path;
}
export function go(to) { if (to === location.pathname) return; history.pushState(null, "", to); dispatchEvent(new PopStateEvent("popstate")); scrollTo({ top: 0 }); }
const Link = ({ to, children, ...p }) => <a href={to} onClick={(e) => { if (e.ctrlKey || e.metaKey || e.button) return; e.preventDefault(); go(to); }} {...p}>{children}</a>;

const fmtSize = (n) => (!n ? "" : n >= 1073741824 ? `${(n / 1073741824).toFixed(1).replace(".", ",")} GB` : n >= 1048576 ? `${(n / 1048576).toFixed(n >= 100 * 1048576 ? 0 : 1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const fmtCount = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",")} mi` : n >= 1000 ? `${(n / 1000).toFixed(n >= 1e4 ? 0 : 1).replace(".", ",")} mil` : String(n || 0));
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) : "");
const Icon = ({ p, size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={PLATFORMS[p]?.icon || PLATFORMS.web.icon} /></svg>;
const DL = "M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z";
const Svg = ({ d, size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={d} /></svg>;

function AppIcon({ app, size = 64 }) {
  const [bad, setBad] = useState(false);
  if (!app.iconUrl || bad) return <div className="appicon ph" style={{ width: size, height: size, fontSize: size * 0.42 }}>{app.name.slice(0, 1)}</div>;
  return <img className="appicon" src={app.iconUrl} alt="" width={size} height={size} loading="lazy" onError={() => setBad(true)} />;
}

/** Botão de baixar: arquivo na VPS baixa direto; app Web abre em outra aba. */
function DownloadButton({ app, big }) {
  const web = app.platform === "web" || !app.hosted;
  if (!app.downloadUrl) return <span className="btn disabled">Em breve</span>;
  return (
    <a className={`btn primary${big ? " big" : ""}`} href={app.downloadUrl} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}>
      <Svg d={web ? "M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" : DL} />
      {web ? "Abrir" : "Baixar"}{big && app.fileSize ? <small>{fmtSize(app.fileSize)}</small> : null}
    </a>
  );
}

/* ======================================================================= */
export default function App() {
  const path = usePath();
  const [apps, setApps] = useState(null);
  const [error, setError] = useState("");
  const load = () => { setError(""); loadApps().then(setApps).catch((e) => setError(e.message || "Não foi possível carregar a loja.")); };
  useEffect(load, []);
  const slug = /^\/app\/([^/]+)\/?$/.exec(path)?.[1];

  return (
    <>
      <Header />
      <main>
        {error ? <div className="state"><p>{error}</p><button className="btn" onClick={load}>Tentar novamente</button></div>
          : !apps ? <div className="state"><span className="spin" aria-label="Carregando" /></div>
            : slug ? <AppPage apps={apps} slug={decodeURIComponent(slug)} />
              : path === "/" ? <Home apps={apps} /> : <NotFound />}
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="top">
      <div className="wrap row">
        <Link to="/" className="brand" aria-label="Loja Delta TV, início"><img src="/logo.png" alt="" width="34" height="34" /><span>DELTA <b>TV</b></span><em>Loja</em></Link>
        <span className="grow" />
        <span className="trust"><Svg size={16} d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />Apps oficiais · sem cadastro</span>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="brand sm"><img src="/logo.png" alt="" width="24" height="24" /><span>DELTA <b>TV</b></span></div>
        <p>O Delta TV é apenas um reprodutor. Não fornecemos, não hospedamos e não vendemos conteúdo. Use somente listas que você tem direito de acessar.</p>
        <p className="muted">© {new Date().getFullYear()} Delta TV · Entretenimento do seu jeito{usingMock ? " · dados de exemplo" : ""}</p>
      </div>
    </footer>
  );
}

/* ---------------- Início ---------------- */
function Home({ apps }) {
  const mine = useMemo(detectPlatform, []);
  const [filter, setFilter] = useState("");
  const [q, setQ] = useState("");
  const platforms = useMemo(() => Object.keys(PLATFORMS).filter((p) => apps.some((a) => a.platform === p)), [apps]);
  // recomendado: app para o aparelho de quem abriu; senão, o destaque
  const tvFallback = { androidtv: ["firetv", "android"], firetv: ["androidtv", "android"], tvos: ["ios"] }[mine] || [];
  const rec = apps.find((a) => a.platform === mine) || tvFallback.map((p) => apps.find((a) => a.platform === p)).find(Boolean) || apps.find((a) => a.featured) || apps[0];
  const term = q.trim().toLowerCase();
  const list = apps.filter((a) => (!filter || a.platform === filter) && (!term || `${a.name} ${a.summary} ${a.platformLabel}`.toLowerCase().includes(term)));
  useEffect(() => { document.title = "Loja Delta TV · Baixe o app oficial"; }, []);

  return (
    <>
      <section className="hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap herogrid">
          <div className="pitch">
            <span className="eyebrow">Loja oficial</span>
            <h1>Delta TV em <span className="grad">todas as suas telas</span></h1>
            <p>Baixe o app oficial para TV, celular e computador. Download direto, grátis e sem precisar criar conta.</p>
            <div className="chipsline">{platforms.slice(0, 7).map((p) => <span key={p} className="mini"><Icon p={p} size={16} />{PLATFORMS[p].short}</span>)}</div>
          </div>
          {rec && (
            <div className="reccard">
              <div className="rectag">{rec.platform === mine ? <>Recomendado para o seu {PLATFORMS[mine]?.short}</> : "Em destaque"}</div>
              <div className="recrow">
                <AppIcon app={rec} size={76} />
                <div><h2>{rec.name}</h2><div className="meta"><Icon p={rec.platform} size={15} />{rec.platformLabel}{rec.version ? ` · v${rec.version}` : ""}</div></div>
              </div>
              <p>{rec.summary}</p>
              <div className="recact"><DownloadButton app={rec} big /><Link className="btn ghost" to={`/app/${rec.slug}`}>Detalhes</Link></div>
            </div>
          )}
        </div>
      </section>

      <section className="wrap catalog">
        <div className="cathead">
          <h2>Todos os apps</h2>
          <label className="search"><Svg size={18} d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar app" aria-label="Buscar app" /></label>
        </div>
        <div className="filters" role="tablist" aria-label="Filtrar por sistema">
          <button className={!filter ? "on" : ""} onClick={() => setFilter("")}>Todos <i>{apps.length}</i></button>
          {platforms.map((p) => <button key={p} className={filter === p ? "on" : ""} onClick={() => setFilter(p)}><Icon p={p} size={16} />{PLATFORMS[p].label} <i>{apps.filter((a) => a.platform === p).length}</i></button>)}
        </div>
        {list.length ? <div className="grid">{list.map((a) => <AppCard key={a.id} app={a} mine={a.platform === mine} />)}</div>
          : <div className="state small"><p>{apps.length ? "Nenhum app encontrado." : "Nenhum app publicado ainda. Volte em breve!"}</p></div>}
      </section>

      <section className="wrap how">
        <h2>Como funciona</h2>
        <div className="steps">
          {[["1", "Escolha o seu aparelho", "TV, celular ou computador: tem um Delta TV para cada um."], ["2", "Baixe e instale", "Download direto daqui, sem cadastro e sem loja de terceiros."], ["3", "Conecte e assista", "Abra o app, leia o QR Code com o celular e pronto."]]
            .map(([n, t, d]) => <div key={n} className="step"><b>{n}</b><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
    </>
  );
}

function AppCard({ app, mine }) {
  return (
    <Link to={`/app/${app.slug}`} className="card">
      {mine ? <span className="pill">Seu aparelho</span> : app.featured ? <span className="pill alt">Destaque</span> : null}
      {app.screenshots?.[0] ? <div className="cover"><img src={app.screenshots[0]} alt="" loading="lazy" onError={(e) => { e.currentTarget.parentElement.classList.add("nocover"); e.currentTarget.remove(); }} /></div> : <div className="cover nocover" />}
      <div className="cbody">
        <AppIcon app={app} size={56} />
        <div className="ctext">
          <h3>{app.name}</h3>
          <div className="meta"><Icon p={app.platform} size={14} />{app.platformLabel}{app.version ? ` · v${app.version}` : ""}</div>
        </div>
      </div>
      {app.summary && <p className="sum">{app.summary}</p>}
      <div className="cfoot"><span>{app.fileSize ? fmtSize(app.fileSize) : app.platform === "web" ? "No navegador" : ""}</span><span className="get">{app.platform === "web" ? "Abrir" : "Baixar"} <Svg size={16} d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></span></div>
    </Link>
  );
}

/* ---------------- Página do app ---------------- */
function AppPage({ apps, slug }) {
  const app = apps.find((a) => a.slug === slug);
  const [shot, setShot] = useState(-1);
  const [qr, setQr] = useState("");
  const abs = app ? new URL(app.downloadUrl && app.downloadUrl !== "#" ? app.downloadUrl : location.href, location.href).href : "";
  useEffect(() => { if (app) document.title = `${app.name} para ${app.platformLabel} · Loja Delta TV`; }, [app]);
  useEffect(() => { if (abs) QRCode.toDataURL(abs, { margin: 1, width: 360, errorCorrectionLevel: "M" }).then(setQr).catch(() => setQr("")); }, [abs]);
  useEffect(() => {
    if (shot < 0) return undefined;
    const on = (e) => { if (e.key === "Escape") setShot(-1); if (e.key === "ArrowRight") setShot((s) => (s + 1) % app.screenshots.length); if (e.key === "ArrowLeft") setShot((s) => (s - 1 + app.screenshots.length) % app.screenshots.length); };
    addEventListener("keydown", on); return () => removeEventListener("keydown", on);
  }, [shot, app]);
  if (!app) return <NotFound text="Este app não está mais na loja." />;
  const others = apps.filter((a) => a.id !== app.id).slice(0, 6);
  const isTv = ["androidtv", "firetv", "tvos", "roku", "webos", "tizen"].includes(app.platform);
  const changes = (app.changelog || "").split("\n").map((s) => s.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);

  return (
    <>
      <section className="apphead">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <Link to="/" className="back"><Svg size={18} d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />Todos os apps</Link>
          <div className="appgrid">
            <div className="appid">
              <AppIcon app={app} size={120} />
              <div>
                <h1>{app.name}</h1>
                <div className="meta big"><Icon p={app.platform} size={18} />{app.platformLabel}</div>
                {app.summary && <p className="lead">{app.summary}</p>}
                <div className="facts">
                  {app.version && <div><b>v{app.version}</b><span>Versão</span></div>}
                  {app.fileSize ? <div><b>{fmtSize(app.fileSize)}</b><span>Tamanho</span></div> : null}
                  {app.downloads ? <div><b>{fmtCount(app.downloads)}</b><span>Downloads</span></div> : null}
                  {app.publishedAt && <div><b>{fmtDate(app.publishedAt)}</b><span>Atualizado</span></div>}
                </div>
                <div className="appact"><DownloadButton app={app} big />{app.fileExt && <span className="muted">Arquivo .{app.fileExt}</span>}</div>
              </div>
            </div>
            <aside className="side">
              {app.downloaderCode && (
                <div className="box code"><span>Código no app Downloader</span><b>{app.downloaderCode}</b><small>Digite este código no Downloader da sua TV.</small></div>
              )}
              {qr && <div className="box qrbox"><img src={qr} alt="QR Code do download" width="150" height="150" /><div><b>{isTv ? "Baixar pelo celular?" : "Baixar em outro aparelho"}</b><small>Aponte a câmera do celular para o código e o download começa lá.</small></div></div>}
            </aside>
          </div>
        </div>
      </section>

      {app.screenshots?.length > 0 && (
        <section className="wrap shots" aria-label="Capturas de tela">
          <div className="strip">{app.screenshots.map((s, i) => <button key={s} onClick={() => setShot(i)} aria-label={`Ampliar captura ${i + 1}`}><img src={s} alt={`Captura de tela ${i + 1}`} loading="lazy" onError={(e) => e.currentTarget.parentElement.remove()} /></button>)}</div>
        </section>
      )}

      <section className="wrap cols">
        <div>
          {app.description && <><h2>Sobre este app</h2><div className="desc">{app.description}</div></>}
          {changes.length > 0 && <><h2>Novidades{app.version ? ` da versão ${app.version}` : ""}</h2><ul className="news">{changes.map((c) => <li key={c}>{c}</li>)}</ul></>}
        </div>
        <div>
          <h2>Como instalar</h2>
          <ol className="install">{installSteps(app).map((s) => <li key={s}>{s.includes("sudo ") ? <>{s.split("sudo ")[0]}<code>sudo {s.split("sudo ")[1]}</code></> : s}</li>)}</ol>
          {app.requirements && <div className="req"><b>Requisitos</b><span>{app.requirements}</span></div>}
        </div>
      </section>

      {others.length > 0 && (
        <section className="wrap catalog">
          <div className="cathead"><h2>Delta TV para outros aparelhos</h2></div>
          <div className="grid">{others.map((a) => <AppCard key={a.id} app={a} />)}</div>
        </section>
      )}

      {shot >= 0 && (
        <div className="lightbox" onClick={() => setShot(-1)} role="dialog" aria-label="Captura de tela">
          <img src={app.screenshots[shot]} alt="" onClick={(e) => { e.stopPropagation(); setShot((shot + 1) % app.screenshots.length); }} />
          <button className="lbclose" aria-label="Fechar" onClick={() => setShot(-1)}>×</button>
          {app.screenshots.length > 1 && <div className="lbcount">{shot + 1} / {app.screenshots.length}</div>}
        </div>
      )}
    </>
  );
}

function NotFound({ text = "Página não encontrada." }) {
  return <div className="state"><p>{text}</p><Link className="btn primary" to="/">Ver todos os apps</Link></div>;
}
