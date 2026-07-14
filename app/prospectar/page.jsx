"use client";

import React, { useState } from "react";
import { LayoutDashboard, PlusCircle, ListChecks, Wallet, LogOut, Building2, MapPin, Tag, Phone } from "lucide-react";

const seedMisProspectos = [
  { id: "p1", negocio: "Clínica Ismar Dental", sector: "Odontología", ciudad: "Barcelona", estado: "vendido", comision: 20 },
  { id: "p4", negocio: "Inmoalsur", sector: "Inmobiliaria", ciudad: "Sevilla", estado: "vendido", comision: 20 },
  { id: "p2", negocio: "MASIO Arquitectura", sector: "Construcción", ciudad: "Madrid", estado: "en_proceso", comision: 0 },
  { id: "p3", negocio: "Perfil Sport Gym", sector: "Gimnasio", ciudad: "Madrid", estado: "disponible", comision: 0 },
];

const styles = `
  .pr-root { --cream:#0A0C10; --card:#12151C; --line:rgba(45,225,252,0.16); --navy:#00E5FF; --navy2:#FF2E9A;
    --gold:#2DE1FC; --gold-dark:#00B8CC; --gold-light:rgba(45,225,252,0.16); --ink:#E7ECF3; --ink-soft:#8B93A7;
    --green:#2EE6A8; --green-bg:rgba(46,230,168,0.14); --amber:#FF7A45; --amber-bg:rgba(255,122,69,0.14);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;
    background:
      radial-gradient(900px 500px at 15% -10%, rgba(45,225,252,0.10), transparent 60%),
      radial-gradient(900px 500px at 100% 0%, rgba(255,46,154,0.08), transparent 55%),
      var(--cream);
    color:var(--ink); min-height:100vh; display:flex; flex-direction:column; }
  .pr-topbar { position:sticky; top:0; z-index:20; display:flex; align-items:center; justify-content:space-between;
    gap:20px; padding:14px 28px; background:rgba(18,21,28,0.75); backdrop-filter:blur(14px); border-bottom:1px solid var(--line); }
  .pr-brand { display:flex; align-items:center; gap:10px; }
  .pr-brand-mark { width:38px; height:38px; border-radius:14px; background:linear-gradient(135deg,var(--navy),var(--navy2));
    display:flex; align-items:center; justify-content:center; color:#06121A; font-weight:900; font-size:15px;
    box-shadow:0 0 18px rgba(45,225,252,0.35); }
  .pr-brand-word { font-size:19px; font-weight:900; letter-spacing:-0.02em; }
  .pr-brand-word .accent { background:linear-gradient(90deg,var(--navy),var(--navy2)); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .pr-brand-tag { font-size:10px; letter-spacing:0.16em; color:var(--ink-soft); font-weight:700; text-transform:uppercase; margin-top:-2px; }
  .pr-pillnav { display:flex; align-items:center; gap:4px; background:rgba(255,255,255,0.03); border:1px solid var(--line);
    border-radius:999px; padding:4px; flex-wrap:wrap; }
  .pr-pillnav-item { display:flex; align-items:center; gap:6px; padding:8px 14px; border-radius:999px; border:none;
    background:none; color:var(--ink-soft); font-size:12.5px; font-weight:700; cursor:pointer; white-space:nowrap; }
  .pr-pillnav-item:hover { color:var(--ink); }
  .pr-pillnav-item.active { background:linear-gradient(135deg,var(--navy),var(--navy2)); color:#06121A; box-shadow:0 0 16px rgba(45,225,252,0.35); }
  .pr-logout-btn { display:flex; align-items:center; justify-content:center; width:34px; height:34px; border-radius:12px;
    border:1px solid var(--line); background:rgba(255,77,109,0.08); cursor:pointer; }
  .pr-main { flex:1; padding:30px 34px 48px 34px; max-width:900px; width:100%; margin:0 auto; box-sizing:border-box; }
  .pr-eyebrow { font-size:11px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold-dark); margin-bottom:4px; }
  .pr-h1 { font-size:30px; font-weight:900; margin:0 0 6px 0; letter-spacing:-0.02em; }
  .pr-sub-line { color:var(--ink-soft); font-size:13.5px; margin-bottom:20px; }
  .pr-kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin-bottom:24px; }
  .pr-kpi { background:var(--card); border:1px solid var(--line); border-radius:24px; padding:20px 22px;
    box-shadow:0 14px 34px rgba(0,0,0,0.45); position:relative; overflow:hidden; }
  .pr-kpi::before { content:""; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,var(--navy),var(--navy2)); opacity:0.8; }
  .pr-kpi-label { font-size:10.5px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-soft); }
  .pr-kpi-value { font-size:28px; font-weight:900; margin-top:8px; }
  .pr-card { background:var(--card); border:1px solid var(--line); border-radius:26px; padding:22px; margin-bottom:20px; box-shadow:0 14px 34px rgba(0,0,0,0.45); }
  .pr-card-title { font-size:15.5px; font-weight:700; margin:0 0 14px 0; }
  .pr-field { margin-bottom:14px; }
  .pr-label { font-size:12px; font-weight:700; color:var(--ink-soft); display:flex; align-items:center; gap:6px; margin-bottom:6px; }
  .pr-input { width:100%; border:1px solid var(--line); border-radius:12px; padding:10px 12px; font-size:13.5px; box-sizing:border-box; background:rgba(255,255,255,0.03); color:var(--ink); }
  .pr-input:focus { outline:2px solid var(--gold); border-color:var(--gold); }
  .pr-btn { display:inline-flex; align-items:center; gap:6px; padding:10px 20px; border-radius:999px; font-size:13px; font-weight:700; border:none; cursor:pointer;
    background:linear-gradient(135deg,var(--navy),var(--navy2)); color:#06121A; box-shadow:0 0 12px rgba(45,225,252,0.3); }
  .pr-btn:hover { filter:brightness(1.08); }
  .pr-table { width:100%; border-collapse:collapse; font-size:13px; }
  .pr-table th { text-align:left; font-size:10.5px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--ink-soft); padding:0 10px 10px 10px; border-bottom:1px solid var(--line); }
  .pr-table td { padding:12px 10px; border-bottom:1px solid rgba(255,255,255,0.06); }
  .pr-table tr:last-child td { border-bottom:none; }
  .pr-pill { display:inline-flex; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:700; }
  .pr-pill.navy { background:rgba(0,229,255,0.14); color:var(--navy); }
  .pr-pill.amber { background:var(--amber-bg); color:var(--amber); }
  .pr-pill.green { background:var(--green-bg); color:var(--green); }
  .pr-name { font-weight:700; }
  .pr-subtext { color:var(--ink-soft); font-size:12px; }
  .pr-success { background:var(--green-bg); color:var(--green); border-radius:14px; padding:12px 16px; font-size:13px; font-weight:600; margin-bottom:14px; }
`;

function EstadoPill({ estado }) {
  const map = {
    disponible: { cls: "navy", label: "Disponible" },
    en_proceso: { cls: "amber", label: "En proceso" },
    vendido: { cls: "green", label: "Vendido · pagado" },
  };
  const m = map[estado] || { cls: "navy", label: estado };
  return <span className={`pr-pill ${m.cls}`}>{m.label}</span>;
}

function VistaDashboard({ prospects }) {
  const convertidos = prospects.filter(p => p.estado === "vendido").length;
  const comisionTotal = prospects.reduce((a, p) => a + p.comision, 0);
  const tasa = Math.round((convertidos / prospects.length) * 100);
  return (
    <>
      <div className="pr-eyebrow">Panel de prospección</div>
      <h1 className="pr-h1">Hola, Ana 👋</h1>
      <p className="pr-sub-line">Ganas $20 USD por cada prospecto que subes y termina convirtiéndose en venta.</p>
      <div className="pr-kpi-grid">
        <div className="pr-kpi"><div className="pr-kpi-label">Prospectos subidos</div><div className="pr-kpi-value">{prospects.length}</div></div>
        <div className="pr-kpi"><div className="pr-kpi-label">Convertidos</div><div className="pr-kpi-value">{convertidos}</div></div>
        <div className="pr-kpi"><div className="pr-kpi-label">Tasa de conversión</div><div className="pr-kpi-value">{tasa}%</div></div>
        <div className="pr-kpi"><div className="pr-kpi-label">Comisión ganada</div><div className="pr-kpi-value">${comisionTotal}</div></div>
      </div>
    </>
  );
}

function VistaNuevo({ addProspecto }) {
  const [form, setForm] = useState({ negocio: "", sector: "", ciudad: "", telefono: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.negocio || !form.sector || !form.ciudad) return;
    addProspecto(form);
    setForm({ negocio: "", sector: "", ciudad: "", telefono: "" });
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <>
      <div className="pr-eyebrow">Cargar lead</div>
      <h1 className="pr-h1">Nuevo prospecto</h1>
      <p className="pr-sub-line">Entre más completo el dato de contacto, más rápido lo puede trabajar un vendedor.</p>
      {sent && <div className="pr-success">Prospecto agregado. Ya está visible para todos los vendedores.</div>}
      <div className="pr-card">
        <form onSubmit={submit}>
          <div className="pr-field">
            <div className="pr-label"><Building2 size={13} />Nombre del negocio</div>
            <input className="pr-input" placeholder="Ej. Clínica Dental Vega" value={form.negocio} onChange={e => setForm({ ...form, negocio: e.target.value })} />
          </div>
          <div className="pr-field">
            <div className="pr-label"><Tag size={13} />Sector</div>
            <input className="pr-input" placeholder="Ej. Odontología, Restaurante, Gimnasio…" value={form.sector} onChange={e => setForm({ ...form, sector: e.target.value })} />
          </div>
          <div className="pr-field">
            <div className="pr-label"><MapPin size={13} />Ciudad</div>
            <input className="pr-input" placeholder="Ej. Madrid" value={form.ciudad} onChange={e => setForm({ ...form, ciudad: e.target.value })} />
          </div>
          <div className="pr-field">
            <div className="pr-label"><Phone size={13} />Teléfono (opcional)</div>
            <input className="pr-input" placeholder="+34 600 000 000" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />
          </div>
          <button className="pr-btn" type="submit"><PlusCircle size={14} />Agregar prospecto</button>
        </form>
      </div>
    </>
  );
}

function VistaMisProspectos({ prospects }) {
  return (
    <>
      <div className="pr-eyebrow">Tu lista</div>
      <h1 className="pr-h1">Mis prospectos</h1>
      <div className="pr-card">
        <table className="pr-table">
          <thead><tr><th>Negocio</th><th>Sector / Ciudad</th><th>Estado</th><th>Comisión</th></tr></thead>
          <tbody>
            {prospects.map(p => (
              <tr key={p.id}>
                <td className="pr-name">{p.negocio}</td>
                <td className="pr-subtext">{p.sector} · {p.ciudad}</td>
                <td><EstadoPill estado={p.estado} /></td>
                <td style={{ fontWeight: 700 }}>{p.comision ? `$${p.comision}` : "—"}</td>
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
  { id: "nuevo", label: "Nuevo prospecto", icon: PlusCircle },
  { id: "mios", label: "Mis prospectos", icon: ListChecks },
];

export default function ProspectadorPanel() {
  const [view, setView] = useState("dashboard");
  const [prospects, setProspects] = useState(seedMisProspectos);

  const addProspecto = (form) => {
    setProspects([{ id: `p${Date.now()}`, ...form, estado: "disponible", comision: 0 }, ...prospects]);
  };

  return (
    <div className="pr-root">
      <style>{styles}</style>
      <header className="pr-topbar">
        <div className="pr-brand">
          <div className="pr-brand-mark">MT</div>
          <div>
            <div className="pr-brand-word">MULTI<span className="accent">TASKINGS</span></div>
            <div className="pr-brand-tag">Panel Prospección</div>
          </div>
        </div>
        <nav className="pr-pillnav">
          {NAV.map(item => (
            <button key={item.id} className={`pr-pillnav-item ${view === item.id ? "active" : ""}`} onClick={() => setView(item.id)}>
              <item.icon size={14} />{item.label}
            </button>
          ))}
        </nav>
        <button className="pr-logout-btn" title="Cerrar sesión"><LogOut size={15} color="#FF4D6D" /></button>
      </header>
      <main className="pr-main">
        {view === "dashboard" && <VistaDashboard prospects={prospects} />}
        {view === "nuevo" && <VistaNuevo addProspecto={addProspecto} />}
        {view === "mios" && <VistaMisProspectos prospects={prospects} />}
      </main>
    </div>
  );
}
