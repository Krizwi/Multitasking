"use client";

import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Target, Receipt, Wallet, Link2, TrendingUp,
  ChevronRight, Star, Phone, Copy, CheckCircle2, LogOut, Search, Clock
} from "lucide-react";

/* MOCK DATA */
const seedProspects = [
  { id: "p1", negocio: "Clínica Ismar Dental", sector: "Odontología", ciudad: "Barcelona", prospectadoPor: "Ana Ríos", score: 88, reclamadoPorMi: false, estado: "disponible" },
  { id: "p2", negocio: "MASIO Arquitectura", sector: "Construcción", ciudad: "Madrid", prospectadoPor: "Ana Ríos", score: 82, reclamadoPorMi: false, estado: "disponible" },
  { id: "p3", negocio: "Perfil Sport Gym", sector: "Gimnasio", ciudad: "Madrid", prospectadoPor: "Luis Cabrera", score: 70, reclamadoPorMi: false, estado: "disponible" },
  { id: "p6", negocio: "Clínica Dental Mayoral", sector: "Odontología", ciudad: "Barcelona", prospectadoPor: "Ana Ríos", score: 70, reclamadoPorMi: true, estado: "en_proceso" },
];

const seedSales = [
  { id: "s1", negocio: "Clínica Ismar Dental", servicio: "Página Web Profesional", monto: 599, fecha: "2026-06-14", estado: "cobrado" },
  { id: "s2", negocio: "Inmoalsur", servicio: "Tienda Online", monto: 999, fecha: "2026-06-28", estado: "cobrado" },
];

const seedCommissions = [
  { id: "c1", origen: "Clínica Ismar Dental", tipo: "cierre", monto: 150, estado: "pagada" },
  { id: "c2", origen: "Inmoalsur", tipo: "cierre", monto: 150, estado: "aprobada" },
  { id: "c3", origen: "Inmoalsur", tipo: "residual (mes 1)", monto: 10, estado: "pendiente" },
];

const styles = `
  .v-root { --cream:#0A0C10; --card:#12151C; --line:rgba(45,225,252,0.16); --navy:#00E5FF; --navy2:#FF2E9A;
    --gold:#2DE1FC; --gold-dark:#00B8CC; --gold-light:rgba(45,225,252,0.16); --ink:#E7ECF3; --ink-soft:#8B93A7;
    --green:#2EE6A8; --green-bg:rgba(46,230,168,0.14); --amber:#FF7A45; --amber-bg:rgba(255,122,69,0.14);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
    background:
      radial-gradient(900px 500px at 15% -10%, rgba(45,225,252,0.10), transparent 60%),
      radial-gradient(900px 500px at 100% 0%, rgba(255,46,154,0.08), transparent 55%),
      var(--cream);
    color:var(--ink); min-height:100vh; display:flex; flex-direction:column; }
  .v-topbar { position:sticky; top:0; z-index:20; display:flex; align-items:center; justify-content:space-between;
    gap:20px; padding:14px 28px; background:rgba(18,21,28,0.75); backdrop-filter:blur(14px); border-bottom:1px solid var(--line); }
  .v-brand { display:flex; align-items:center; gap:10px; }
  .v-brand-mark { width:38px; height:38px; border-radius:14px; background:linear-gradient(135deg,var(--navy),var(--navy2));
    display:flex; align-items:center; justify-content:center; color:#06121A; font-weight:900; font-size:15px;
    box-shadow:0 0 18px rgba(45,225,252,0.35); }
  .v-brand-word { font-size:19px; font-weight:900; letter-spacing:-0.02em; }
  .v-brand-word .accent { background:linear-gradient(90deg,var(--navy),var(--navy2)); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .v-brand-tag { font-size:10px; letter-spacing:0.16em; color:var(--ink-soft); font-weight:700; text-transform:uppercase; margin-top:-2px; }
  .v-pillnav { display:flex; align-items:center; gap:4px; background:rgba(255,255,255,0.03); border:1px solid var(--line);
    border-radius:999px; padding:4px; flex-wrap:wrap; }
  .v-pillnav-item { display:flex; align-items:center; gap:6px; padding:8px 14px; border-radius:999px; border:none;
    background:none; color:var(--ink-soft); font-size:12.5px; font-weight:700; cursor:pointer; white-space:nowrap; }
  .v-pillnav-item:hover { color:var(--ink); }
  .v-pillnav-item.active { background:linear-gradient(135deg,var(--navy),var(--navy2)); color:#06121A; box-shadow:0 0 16px rgba(45,225,252,0.35); }
  .v-logout-btn { display:flex; align-items:center; justify-content:center; width:34px; height:34px; border-radius:12px;
    border:1px solid var(--line); background:rgba(255,77,109,0.08); cursor:pointer; }
  .v-main { flex:1; padding:30px 34px 48px 34px; max-width:1400px; width:100%; margin:0 auto; box-sizing:border-box; }
  .v-eyebrow { font-size:11px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold-dark); margin-bottom:4px; }
  .v-h1 { font-size:30px; font-weight:900; margin:0 0 6px 0; letter-spacing:-0.02em; }
  .v-sub-line { color:var(--ink-soft); font-size:13.5px; margin-bottom:20px; }
  .v-kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:24px; }
  .v-kpi { background:var(--card); border:1px solid var(--line); border-radius:24px; padding:20px 22px;
    box-shadow:0 14px 34px rgba(0,0,0,0.45); position:relative; overflow:hidden; }
  .v-kpi::before { content:""; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,var(--navy),var(--navy2)); opacity:0.8; }
  .v-kpi-label { font-size:10.5px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-soft); display:flex; justify-content:space-between; }
  .v-kpi-value { font-size:28px; font-weight:900; margin-top:8px; }
  .v-card { background:var(--card); border:1px solid var(--line); border-radius:26px; padding:22px; margin-bottom:20px; box-shadow:0 14px 34px rgba(0,0,0,0.45); }
  .v-card-title { font-size:15.5px; font-weight:700; margin:0 0 14px 0; }
  .v-table { width:100%; border-collapse:collapse; font-size:13px; }
  .v-table th { text-align:left; font-size:10.5px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--ink-soft); padding:0 10px 10px 10px; border-bottom:1px solid var(--line); }
  .v-table td { padding:12px 10px; border-bottom:1px solid rgba(255,255,255,0.06); vertical-align:middle; }
  .v-table tr:last-child td { border-bottom:none; }
  .v-pill { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:700; }
  .v-pill.green { background:var(--green-bg); color:var(--green); }
  .v-pill.amber { background:var(--amber-bg); color:var(--amber); }
  .v-pill.navy { background:rgba(0,229,255,0.14); color:var(--navy); }
  .v-btn { display:inline-flex; align-items:center; gap:6px; padding:8px 15px; border-radius:999px; font-size:12.5px; font-weight:700; border:none; cursor:pointer; }
  .v-btn.gold { background:linear-gradient(135deg,var(--navy),var(--navy2)); color:#06121A; box-shadow:0 0 12px rgba(45,225,252,0.3); }
  .v-btn.gold:hover { filter:brightness(1.08); }
  .v-btn.ghost { background:rgba(255,255,255,0.04); border:1px solid var(--line); color:var(--ink); }
  .v-btn:disabled { opacity:0.45; cursor:not-allowed; }
  .v-tabs { display:flex; gap:6px; margin-bottom:16px; flex-wrap:wrap; }
  .v-tab { padding:8px 16px; border-radius:999px; font-size:12.5px; font-weight:700; border:1px solid var(--line); background:var(--card); color:var(--ink-soft); cursor:pointer; }
  .v-tab.active { background:linear-gradient(135deg,var(--navy),var(--navy2)); color:#06121A; border-color:transparent; }
  .v-search { display:flex; align-items:center; gap:8px; background:var(--card); border:1px solid var(--line); border-radius:999px; padding:9px 14px; font-size:13px; max-width:300px; margin-bottom:16px; }
  .v-search input { border:none; outline:none; font-size:13px; width:100%; background:transparent; color:var(--ink); }
  .v-name { font-weight:700; }
  .v-subtext { color:var(--ink-soft); font-size:12px; }
  .v-link-box { display:flex; gap:8px; background:rgba(255,255,255,0.03); border:1px solid var(--line); border-radius:16px; padding:12px 14px; font-size:13px; align-items:center; }
`;

function EstadoPill({ estado }) {
  const map = {
    disponible: { cls: "navy", label: "Disponible" },
    en_proceso: { cls: "amber", label: "En proceso" },
    cobrado: { cls: "green", label: "Cobrado" },
    pendiente: { cls: "amber", label: "Pendiente" },
    aprobada: { cls: "green", label: "Aprobada" },
    pagada: { cls: "navy", label: "Pagada" },
  };
  const m = map[estado] || { cls: "navy", label: estado };
  return <span className={`v-pill ${m.cls}`}>{m.label}</span>;
}

function VistaDashboard({ prospects, sales, commissions }) {
  const pendiente = commissions.filter(c => c.estado !== "pagada").reduce((a, c) => a + c.monto, 0);
  const mios = prospects.filter(p => p.reclamadoPorMi).length;
  return (
    <>
      <div className="v-eyebrow">Panel del vendedor</div>
      <h1 className="v-h1">Hola, Kristian 👋</h1>
      <p className="v-sub-line">Tu tarifa actual es 10% por cierre, más residual el primer trimestre.</p>
      <div className="v-kpi-grid">
        <div className="v-kpi"><div className="v-kpi-label">Comisión pendiente<Wallet size={14} /></div><div className="v-kpi-value">${pendiente}</div></div>
        <div className="v-kpi"><div className="v-kpi-label">Ventas cerradas<TrendingUp size={14} /></div><div className="v-kpi-value">{sales.length}</div></div>
        <div className="v-kpi"><div className="v-kpi-label">Prospectos disponibles<Target size={14} /></div><div className="v-kpi-value">{prospects.filter(p => p.estado === "disponible").length}</div></div>
        <div className="v-kpi"><div className="v-kpi-label">Mis prospectos activos<Clock size={14} /></div><div className="v-kpi-value">{mios}</div></div>
      </div>
      <div className="v-card">
        <h3 className="v-card-title">Tu link de referido</h3>
        <div className="v-link-box">
          <Link2 size={15} color="var(--gold-dark)" />
          https://impulsodigitalnova1.com/?ref=kristian8766
          <button className="v-btn ghost" style={{ marginLeft: "auto" }}><Copy size={12} />Copiar</button>
        </div>
      </div>
    </>
  );
}

function VistaProspectos({ prospects, setProspects }) {
  const [tab, setTab] = useState("disponibles");
  const [q, setQ] = useState("");

  const reclamar = (id) => {
    setProspects(prospects.map(p => p.id === id ? { ...p, reclamadoPorMi: true, estado: "en_proceso" } : p));
  };

  const list = (tab === "disponibles" ? prospects.filter(p => p.estado === "disponible") : prospects.filter(p => p.reclamadoPorMi))
    .filter(p => p.negocio.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="v-eyebrow">Reclama y cierra</div>
      <h1 className="v-h1">Prospectos</h1>
      <p className="v-sub-line">Al reclamar un prospecto queda bloqueado para otros vendedores por 72 horas.</p>

      <div className="v-tabs">
        <button className={`v-tab ${tab === "disponibles" ? "active" : ""}`} onClick={() => setTab("disponibles")}>Disponibles</button>
        <button className={`v-tab ${tab === "mios" ? "active" : ""}`} onClick={() => setTab("mios")}>Mis prospectos</button>
      </div>
      <div className="v-search"><Search size={14} color="#9C9C9C" /><input placeholder="Buscar negocio…" value={q} onChange={e => setQ(e.target.value)} /></div>

      <div className="v-card">
        <table className="v-table">
          <thead><tr><th>Negocio</th><th>Sector / Ciudad</th><th>Prospectado por</th><th>Score</th><th>Estado</th><th></th></tr></thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", padding: 24, color: "var(--ink-soft)" }}>No hay prospectos aquí por ahora.</td></tr>}
            {list.map(p => (
              <tr key={p.id}>
                <td className="v-name">{p.negocio}</td>
                <td className="v-subtext">{p.sector} · {p.ciudad}</td>
                <td>{p.prospectadoPor}</td>
                <td><span style={{ display: "flex", alignItems: "center", gap: 4 }}><Star size={13} color="var(--gold)" fill="var(--gold)" />{p.score}</span></td>
                <td><EstadoPill estado={p.estado} /></td>
                <td>
                  {p.estado === "disponible"
                    ? <button className="v-btn gold" onClick={() => reclamar(p.id)}>Reclamar</button>
                    : <button className="v-btn ghost"><Phone size={12} />Llamar</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function VistaVentas({ sales }) {
  return (
    <>
      <div className="v-eyebrow">Tu historial</div>
      <h1 className="v-h1">Ventas</h1>
      <div className="v-card">
        <table className="v-table">
          <thead><tr><th>Negocio</th><th>Servicio</th><th>Fecha</th><th>Monto</th><th>Estado</th></tr></thead>
          <tbody>
            {sales.map(s => (
              <tr key={s.id}>
                <td className="v-name">{s.negocio}</td>
                <td className="v-subtext">{s.servicio}</td>
                <td className="v-subtext">{s.fecha}</td>
                <td style={{ fontWeight: 700 }}>${s.monto}</td>
                <td><EstadoPill estado={s.estado} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function VistaComisiones({ commissions }) {
  return (
    <>
      <div className="v-eyebrow">Lo que ganas</div>
      <h1 className="v-h1">Comisiones</h1>
      <div className="v-card">
        <table className="v-table">
          <thead><tr><th>Origen</th><th>Tipo</th><th>Monto</th><th>Estado</th></tr></thead>
          <tbody>
            {commissions.map(c => (
              <tr key={c.id}>
                <td className="v-name">{c.origen}</td>
                <td className="v-subtext">{c.tipo}</td>
                <td style={{ fontWeight: 700 }}>${c.monto}</td>
                <td><EstadoPill estado={c.estado} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "prospectos", label: "Prospectos", icon: Target },
  { id: "ventas", label: "Ventas", icon: Receipt },
  { id: "comisiones", label: "Comisiones", icon: Wallet },
];

export default function VendedorPanel() {
  const [view, setView] = useState("dashboard");
  const [prospects, setProspects] = useState(seedProspects);
  const [sales] = useState(seedSales);
  const [commissions] = useState(seedCommissions);

  return (
    <div className="v-root">
      <style>{styles}</style>
      <header className="v-topbar">
        <div className="v-brand">
          <div className="v-brand-mark">MT</div>
          <div>
            <div className="v-brand-word">MULTI<span className="accent">TASKINGS</span></div>
            <div className="v-brand-tag">Panel Vendedor</div>
          </div>
        </div>
        <nav className="v-pillnav">
          {NAV.map(item => (
            <button key={item.id} className={`v-pillnav-item ${view === item.id ? "active" : ""}`} onClick={() => setView(item.id)}>
              <item.icon size={14} />{item.label}
            </button>
          ))}
        </nav>
        <button className="v-logout-btn" title="Cerrar sesión"><LogOut size={15} color="#FF4D6D" /></button>
      </header>
      <main className="v-main">
        {view === "dashboard" && <VistaDashboard prospects={prospects} sales={sales} commissions={commissions} />}
        {view === "prospectos" && <VistaProspectos prospects={prospects} setProspects={setProspects} />}
        {view === "ventas" && <VistaVentas sales={sales} />}
        {view === "comisiones" && <VistaComisiones commissions={commissions} />}
      </main>
    </div>
  );
}
