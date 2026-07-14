"use client";

import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Users, Target, Receipt, Wallet, Package, Settings,
  TrendingUp, Phone, CheckCircle2, XCircle, Search, ChevronRight,
  ArrowUpRight, Star, Bell, LogOut, Filter, Pencil, Save, X, UserPlus,
  Clock, ShieldCheck
} from "lucide-react";

/* ---------------------------------------------------------
   MOCK DATA — reemplazar por consultas a Supabase más adelante
--------------------------------------------------------- */

const seedUsers = [
  { id: "u1", nombre: "Kristian Jiménez", email: "editorkristian@gmail.com", rol: "vendedor", ventas: 6, comision: 1240, activo: true, codigo: "kristian8766" },
  { id: "u2", nombre: "Marisol Peña", email: "marisol.p@mail.com", rol: "vendedor", ventas: 4, comision: 860, activo: true, codigo: "marisol412" },
  { id: "u3", nombre: "Diego Ferrer", email: "diego.ferrer@mail.com", rol: "vendedor", ventas: 1, comision: 150, activo: true, codigo: "diego091" },
  { id: "u4", nombre: "Ana Ríos", email: "ana.rios@mail.com", rol: "prospectador", ventas: 0, comision: 340, activo: true, codigo: "anarios55" },
  { id: "u5", nombre: "Luis Cabrera", email: "luis.cabrera@mail.com", rol: "prospectador", ventas: 0, comision: 180, activo: false, codigo: "luisc77" },
];

const seedProspects = [
  { id: "p1", negocio: "Clínica Ismar Dental", sector: "Odontología", ciudad: "Barcelona", prospectadoPor: "Ana Ríos", reclamadoPor: "Kristian Jiménez", estado: "vendido", score: 88 },
  { id: "p2", negocio: "MASIO Arquitectura", sector: "Construcción", ciudad: "Madrid", prospectadoPor: "Ana Ríos", reclamadoPor: "Marisol Peña", estado: "en_proceso", score: 82 },
  { id: "p3", negocio: "Perfil Sport Gym", sector: "Gimnasio", ciudad: "Madrid", prospectadoPor: "Luis Cabrera", reclamadoPor: null, estado: "disponible", score: 70 },
  { id: "p4", negocio: "Inmoalsur", sector: "Inmobiliaria", ciudad: "Sevilla", prospectadoPor: "Ana Ríos", reclamadoPor: "Kristian Jiménez", estado: "vendido", score: 68 },
  { id: "p5", negocio: "Old's Havana Cuban Bar", sector: "Restaurante", ciudad: "Miami", prospectadoPor: "Luis Cabrera", reclamadoPor: null, estado: "disponible", score: 10 },
];

const seedSales = [
  { id: "s1", negocio: "Clínica Ismar Dental", vendedor: "Kristian Jiménez", servicio: "Página Web Profesional", monto: 599, fecha: "2026-06-14", estado: "cobrado" },
  { id: "s2", negocio: "Inmoalsur", vendedor: "Kristian Jiménez", servicio: "Tienda Online", monto: 999, fecha: "2026-06-28", estado: "cobrado" },
  { id: "s3", negocio: "Pamares Grupo de Servicios", vendedor: "Marisol Peña", servicio: "Página Web Profesional", monto: 599, fecha: "2026-07-02", estado: "pendiente" },
  { id: "s4", negocio: "Aptitude Training Academy", vendedor: "Diego Ferrer", servicio: "Tarjeta de Presentación NFC", monto: 150, fecha: "2026-07-09", estado: "cobrado" },
];

const seedCommissions = [
  { id: "c1", origen: "Clínica Ismar Dental", persona: "Kristian Jiménez", tipo: "cierre", monto: 150, estado: "pendiente" },
  { id: "c2", origen: "Clínica Ismar Dental", persona: "Ana Ríos", tipo: "prospección", monto: 20, estado: "pendiente" },
  { id: "c3", origen: "Inmoalsur", persona: "Kristian Jiménez", tipo: "cierre", monto: 150, estado: "aprobada" },
  { id: "c4", origen: "Inmoalsur", persona: "Ana Ríos", tipo: "prospección", monto: 20, estado: "aprobada" },
  { id: "c5", origen: "Pamares Grupo de Servicios", persona: "Marisol Peña", tipo: "cierre", monto: 60, estado: "pendiente" },
];

const seedServices = [
  { id: "sv1", nombre: "Tarjeta de Presentación NFC", precio: 30, activo: true },
  { id: "sv2", nombre: "Página Web Profesional", precio: 599, activo: true },
  { id: "sv3", nombre: "Tienda Online (E-commerce)", precio: 999, activo: true },
  { id: "sv4", nombre: "Chatbot con IA", precio: 250, activo: true },
  { id: "sv5", nombre: "Automatización con IA", precio: 400, activo: false },
];

const seedTiers = [
  { id: "t1", rango: "$500 – $999", tarifa: 10, bono: 0 },
  { id: "t2", rango: "$1.000 – $1.999", tarifa: 10, bono: 50 },
  { id: "t3", rango: "$2.000 – $4.999", tarifa: 12, bono: 0 },
  { id: "t4", rango: "$5.000 +", tarifa: 15, bono: 0 },
];

/* ---------------------------------------------------------
   ESTILOS BASE — mismos tokens de marca que el panel de vendedor
--------------------------------------------------------- */

const styles = `
  .idn-root { 
    --cream: #0A0C10; --card: #12151C; --line: rgba(45,225,252,0.16);
    --navy: #00E5FF; --navy2: #FF2E9A;
    --gold: #2DE1FC; --gold-dark: #00B8CC; --gold-light: rgba(45,225,252,0.16);
    --ink: #E7ECF3; --ink-soft: #8B93A7;
    --green: #2EE6A8; --green-bg: rgba(46,230,168,0.14);
    --amber: #FF7A45; --amber-bg: rgba(255,122,69,0.14);
    --red: #FF4D6D; --red-bg: rgba(255,77,109,0.14);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    background:
      radial-gradient(900px 500px at 15% -10%, rgba(45,225,252,0.10), transparent 60%),
      radial-gradient(900px 500px at 100% 0%, rgba(255,46,154,0.08), transparent 55%),
      var(--cream);
    color: var(--ink);
    min-height: 100vh; display: flex; flex-direction: column;
  }
  .idn-topbar { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; justify-content: space-between;
    gap: 20px; padding: 14px 28px; background: rgba(18,21,28,0.75); backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--line); }
  .idn-brand { display: flex; align-items: center; gap: 10px; }
  .idn-brand-mark { width: 38px; height: 38px; border-radius: 14px; background: linear-gradient(135deg, var(--navy), var(--navy2));
    display: flex; align-items: center; justify-content: center; color: #06121A; font-weight: 900; font-size: 15px;
    box-shadow: 0 0 18px rgba(45,225,252,0.35); }
  .idn-brand-word { font-size: 19px; font-weight: 900; letter-spacing: -0.02em; }
  .idn-brand-word .accent { background: linear-gradient(90deg, var(--navy), var(--navy2)); -webkit-background-clip: text;
    background-clip: text; color: transparent; }
  .idn-brand-tag { font-size: 10px; letter-spacing: 0.16em; color: var(--ink-soft); font-weight: 700; text-transform: uppercase; margin-top: -2px; }
  .idn-pillnav { display: flex; align-items: center; gap: 4px; background: rgba(255,255,255,0.03); border: 1px solid var(--line);
    border-radius: 999px; padding: 4px; flex-wrap: wrap; }
  .idn-pillnav-item { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px; border: none;
    background: none; color: var(--ink-soft); font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }
  .idn-pillnav-item:hover { color: var(--ink); }
  .idn-pillnav-item.active { background: linear-gradient(135deg, var(--navy), var(--navy2)); color: #06121A;
    box-shadow: 0 0 16px rgba(45,225,252,0.35); }
  .idn-topbar-right { display: flex; align-items: center; gap: 10px; }
  .idn-admin-avatar { width: 34px; height: 34px; border-radius: 12px; background: linear-gradient(135deg, var(--navy), var(--navy2)); color: #06121A;
    display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; flex-shrink: 0; }
  .idn-logout-btn { display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 12px;
    border: 1px solid var(--line); background: rgba(255,77,109,0.08); cursor: pointer; }
  .idn-main { flex: 1; padding: 30px 34px 48px 34px; overflow-x: hidden; max-width: 1400px; width: 100%; margin: 0 auto; box-sizing: border-box; }
  .idn-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold-dark); margin-bottom: 4px; }
  .idn-h1 { font-size: 30px; font-weight: 900; margin: 0 0 22px 0; letter-spacing: -0.02em; }
  .idn-kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; margin-bottom: 24px; }
  .idn-kpi { background: var(--card); border: 1px solid var(--line); border-radius: 24px; padding: 20px 22px;
    box-shadow: 0 14px 34px rgba(0,0,0,0.45); position: relative; overflow: hidden; }
  .idn-kpi::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--navy), var(--navy2)); opacity: 0.8; }
  .idn-kpi-label { font-size: 10.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-soft); 
    display: flex; align-items: center; justify-content: space-between; }
  .idn-kpi-value { font-size: 28px; font-weight: 900; margin-top: 8px; }
  .idn-kpi-value.dark { color: var(--navy); }
  .idn-card { background: var(--card); border: 1px solid var(--line); border-radius: 26px; padding: 22px;
    margin-bottom: 20px; box-shadow: 0 14px 34px rgba(0,0,0,0.45); }
  .idn-card-title { font-size: 15.5px; font-weight: 700; margin: 0 0 14px 0; }
  .idn-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .idn-table th { text-align: left; font-size: 10.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; 
    color: var(--ink-soft); padding: 0 10px 10px 10px; border-bottom: 1px solid var(--line); }
  .idn-table td { padding: 12px 10px; border-bottom: 1px solid rgba(255,255,255,0.06); vertical-align: middle; }
  .idn-table tr:last-child td { border-bottom: none; }
  .idn-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 700; }
  .idn-pill.green { background: var(--green-bg); color: var(--green); }
  .idn-pill.amber { background: var(--amber-bg); color: var(--amber); }
  .idn-pill.red { background: var(--red-bg); color: var(--red); }
  .idn-pill.navy { background: rgba(0,229,255,0.14); color: var(--navy); }
  .idn-btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 15px; border-radius: 999px; font-size: 12.5px; 
    font-weight: 700; border: none; cursor: pointer; }
  .idn-btn.gold { background: linear-gradient(135deg, var(--navy), var(--navy2)); color: #06121A; box-shadow: 0 0 12px rgba(45,225,252,0.3); }
  .idn-btn.gold:hover { filter: brightness(1.08); }
  .idn-btn.ghost { background: rgba(255,255,255,0.04); border: 1px solid var(--line); color: var(--ink); }
  .idn-btn.ghost:hover { background: rgba(255,255,255,0.08); }
  .idn-btn.green { background: var(--green); color: #06121A; }
  .idn-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .idn-tabs { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
  .idn-tab { padding: 8px 16px; border-radius: 999px; font-size: 12.5px; font-weight: 700; border: 1px solid var(--line);
    background: var(--card); color: var(--ink-soft); cursor: pointer; }
  .idn-tab.active { background: linear-gradient(135deg, var(--navy), var(--navy2)); color: #06121A; border-color: transparent; }
  .idn-search { display: flex; align-items: center; gap: 8px; background: var(--card); border: 1px solid var(--line); border-radius: 999px;
    padding: 9px 14px; font-size: 13px; flex: 1; max-width: 320px; }
  .idn-search input { border: none; outline: none; font-size: 13px; width: 100%; background: transparent; color: var(--ink); }
  .idn-toprow { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
  .idn-toggle { width: 38px; height: 22px; border-radius: 999px; border: none; cursor: pointer; position: relative; transition: background 0.15s; }
  .idn-toggle.on { background: var(--green); }
  .idn-toggle.off { background: rgba(255,255,255,0.14); }
  .idn-toggle-dot { position: absolute; top: 2px; width: 18px; height: 18px; border-radius: 999px; background: #fff; transition: left 0.15s; }
  .idn-toggle.on .idn-toggle-dot { left: 18px; }
  .idn-toggle.off .idn-toggle-dot { left: 2px; }
  .idn-name-cell { font-weight: 700; }
  .idn-sub { color: var(--ink-soft); font-size: 12px; }
  .idn-empty { text-align: center; padding: 30px; color: var(--ink-soft); font-size: 13px; }
  .idn-input { border: 1px solid var(--line); border-radius: 8px; padding: 6px 9px; font-size: 13px; width: 90px; background: var(--card); color: var(--ink); }
  .idn-row-flex { display: flex; align-items: center; gap: 8px; }
`;

/* ---------------------------------------------------------
   COMPONENTES DE APOYO
--------------------------------------------------------- */

function EstadoPill({ estado }) {
  const map = {
    disponible: { cls: "navy", label: "Disponible" },
    en_proceso: { cls: "amber", label: "En proceso" },
    vendido: { cls: "green", label: "Vendido" },
    cobrado: { cls: "green", label: "Cobrado" },
    pendiente: { cls: "amber", label: "Pendiente" },
    aprobada: { cls: "green", label: "Aprobada" },
    pagada: { cls: "navy", label: "Pagada" },
  };
  const m = map[estado] || { cls: "navy", label: estado };
  return <span className={`idn-pill ${m.cls}`}>{m.label}</span>;
}

function Kpi({ label, value, icon: Icon, dark }) {
  return (
    <div className="idn-kpi">
      <div className="idn-kpi-label">{label}<Icon size={14} /></div>
      <div className={`idn-kpi-value ${dark ? "dark" : ""}`}>{value}</div>
    </div>
  );
}

/* ---------------------------------------------------------
   VISTAS
--------------------------------------------------------- */

function VistaDashboard({ users, sales, prospects, commissions }) {
  const ventasTotal = sales.reduce((a, s) => a + s.monto, 0);
  const comisionPendiente = commissions.filter(c => c.estado === "pendiente").reduce((a, c) => a + c.monto, 0);
  const vendedoresActivos = users.filter(u => u.rol === "vendedor" && u.activo).length;
  const prospectadoresActivos = users.filter(u => u.rol === "prospectador" && u.activo).length;
  const disponibles = prospects.filter(p => p.estado === "disponible").length;
  const conversion = Math.round((prospects.filter(p => p.estado === "vendido").length / prospects.length) * 100);

  const topVendedores = [...users].filter(u => u.rol === "vendedor").sort((a, b) => b.comision - a.comision);

  return (
    <>
      <div className="idn-eyebrow">Panel de administración</div>
      <h1 className="idn-h1">Resumen general</h1>

      <div className="idn-kpi-grid">
        <Kpi label="Ventas totales" value={`$${ventasTotal.toLocaleString()}`} icon={TrendingUp} dark />
        <Kpi label="Comisión pendiente" value={`$${comisionPendiente}`} icon={Wallet} />
        <Kpi label="Vendedores activos" value={vendedoresActivos} icon={Users} />
        <Kpi label="Prospectadores activos" value={prospectadoresActivos} icon={Target} />
        <Kpi label="Prospectos disponibles" value={disponibles} icon={Package} />
        <Kpi label="Conversión" value={`${conversion}%`} icon={ArrowUpRight} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
        <div className="idn-card">
          <h3 className="idn-card-title">Ventas recientes</h3>
          <table className="idn-table">
            <thead>
              <tr><th>Negocio</th><th>Vendedor</th><th>Servicio</th><th>Monto</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {sales.map(s => (
                <tr key={s.id}>
                  <td className="idn-name-cell">{s.negocio}</td>
                  <td>{s.vendedor}</td>
                  <td className="idn-sub">{s.servicio}</td>
                  <td>${s.monto}</td>
                  <td><EstadoPill estado={s.estado} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="idn-card">
          <h3 className="idn-card-title">Top vendedores</h3>
          {topVendedores.map((v, i) => (
            <div key={v.id} className="idn-row-flex" style={{ justifyContent: "space-between", padding: "9px 0", borderBottom: i < topVendedores.length - 1 ? "1px solid #F1EEE4" : "none" }}>
              <div className="idn-row-flex">
                <div style={{ width: 24, height: 24, borderRadius: 7, background: i === 0 ? "var(--gold)" : "rgba(255,255,255,0.08)", color: i === 0 ? "#06121A" : "var(--ink-soft)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>{i + 1}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{v.nombre}</div>
                  <div className="idn-sub">{v.ventas} ventas</div>
                </div>
              </div>
              <div style={{ fontWeight: 800, color: "var(--gold-dark)" }}>${v.comision}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function VistaUsuarios({ users, setUsers }) {
  const [tab, setTab] = useState("todos");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return users.filter(u => {
      if (tab !== "todos" && u.rol !== tab) return false;
      if (q && !u.nombre.toLowerCase().includes(q.toLowerCase()) && !u.email.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [users, tab, q]);

  const toggleActivo = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, activo: !u.activo } : u));
  };

  return (
    <>
      <div className="idn-eyebrow">Control de acceso</div>
      <h1 className="idn-h1">Usuarios</h1>

      <div className="idn-toprow">
        <div className="idn-tabs">
          <button className={`idn-tab ${tab === "todos" ? "active" : ""}`} onClick={() => setTab("todos")}>Todos ({users.length})</button>
          <button className={`idn-tab ${tab === "vendedor" ? "active" : ""}`} onClick={() => setTab("vendedor")}>Vendedores ({users.filter(u => u.rol === "vendedor").length})</button>
          <button className={`idn-tab ${tab === "prospectador" ? "active" : ""}`} onClick={() => setTab("prospectador")}>Prospectadores ({users.filter(u => u.rol === "prospectador").length})</button>
        </div>
        <div className="idn-row-flex">
          <div className="idn-search"><Search size={14} color="#9C9C9C" /><input placeholder="Buscar nombre o email…" value={q} onChange={e => setQ(e.target.value)} /></div>
          <button className="idn-btn gold"><UserPlus size={14} />Invitar usuario</button>
        </div>
      </div>

      <div className="idn-card">
        <table className="idn-table">
          <thead>
            <tr><th>Nombre</th><th>Rol</th><th>Ventas</th><th>Comisión generada</th><th>Código</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={7} className="idn-empty">No hay usuarios que coincidan con la búsqueda.</td></tr>}
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="idn-name-cell">{u.nombre}</div>
                  <div className="idn-sub">{u.email}</div>
                </td>
                <td><span className={`idn-pill ${u.rol === "vendedor" ? "navy" : "amber"}`}>{u.rol === "vendedor" ? "Vendedor" : "Prospectador"}</span></td>
                <td>{u.ventas}</td>
                <td style={{ fontWeight: 700 }}>${u.comision}</td>
                <td className="idn-sub">{u.codigo}</td>
                <td>
                  <button className={`idn-toggle ${u.activo ? "on" : "off"}`} onClick={() => toggleActivo(u.id)}>
                    <span className="idn-toggle-dot" />
                  </button>
                </td>
                <td><ChevronRight size={16} color="#9C9C9C" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function VistaProspectos({ prospects, setProspects }) {
  const [tab, setTab] = useState("todos");
  const counts = {
    todos: prospects.length,
    disponible: prospects.filter(p => p.estado === "disponible").length,
    en_proceso: prospects.filter(p => p.estado === "en_proceso").length,
    vendido: prospects.filter(p => p.estado === "vendido").length,
  };
  const filtered = tab === "todos" ? prospects : prospects.filter(p => p.estado === tab);

  return (
    <>
      <div className="idn-eyebrow">Lista maestra</div>
      <h1 className="idn-h1">Prospectos</h1>

      <div className="idn-tabs">
        <button className={`idn-tab ${tab === "todos" ? "active" : ""}`} onClick={() => setTab("todos")}>Todos ({counts.todos})</button>
        <button className={`idn-tab ${tab === "disponible" ? "active" : ""}`} onClick={() => setTab("disponible")}>Disponibles ({counts.disponible})</button>
        <button className={`idn-tab ${tab === "en_proceso" ? "active" : ""}`} onClick={() => setTab("en_proceso")}>En proceso ({counts.en_proceso})</button>
        <button className={`idn-tab ${tab === "vendido" ? "active" : ""}`} onClick={() => setTab("vendido")}>Vendidos ({counts.vendido})</button>
      </div>

      <div className="idn-card">
        <table className="idn-table">
          <thead>
            <tr><th>Negocio</th><th>Sector / Ciudad</th><th>Prospectado por</th><th>Reclamado por</th><th>Score</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td className="idn-name-cell">{p.negocio}</td>
                <td className="idn-sub">{p.sector} · {p.ciudad}</td>
                <td>{p.prospectadoPor}</td>
                <td>{p.reclamadoPor || <span className="idn-sub">— sin reclamar</span>}</td>
                <td><span className="idn-row-flex"><Star size={13} color="var(--gold)" fill="var(--gold)" />{p.score}</span></td>
                <td><EstadoPill estado={p.estado} /></td>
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
      <div className="idn-eyebrow">Registro global</div>
      <h1 className="idn-h1">Ventas</h1>
      <div className="idn-card">
        <table className="idn-table">
          <thead>
            <tr><th>Negocio</th><th>Vendedor</th><th>Servicio</th><th>Fecha</th><th>Monto</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {sales.map(s => (
              <tr key={s.id}>
                <td className="idn-name-cell">{s.negocio}</td>
                <td>{s.vendedor}</td>
                <td className="idn-sub">{s.servicio}</td>
                <td className="idn-sub">{s.fecha}</td>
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

function VistaComisiones({ commissions, setCommissions }) {
  const aprobar = (id) => setCommissions(commissions.map(c => c.id === id ? { ...c, estado: "aprobada" } : c));
  const pagar = (id) => setCommissions(commissions.map(c => c.id === id ? { ...c, estado: "pagada" } : c));

  const pendientes = commissions.filter(c => c.estado === "pendiente").reduce((a, c) => a + c.monto, 0);
  const aprobadas = commissions.filter(c => c.estado === "aprobada").reduce((a, c) => a + c.monto, 0);

  return (
    <>
      <div className="idn-eyebrow">Pagos a vendedores y prospectadores</div>
      <h1 className="idn-h1">Comisiones</h1>

      <div className="idn-kpi-grid" style={{ marginBottom: 18 }}>
        <Kpi label="Por aprobar" value={`$${pendientes}`} icon={Clock} />
        <Kpi label="Listas para pagar" value={`$${aprobadas}`} icon={ShieldCheck} />
      </div>

      <div className="idn-card">
        <table className="idn-table">
          <thead>
            <tr><th>Origen</th><th>Persona</th><th>Tipo</th><th>Monto</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {commissions.map(c => (
              <tr key={c.id}>
                <td className="idn-name-cell">{c.origen}</td>
                <td>{c.persona}</td>
                <td><span className={`idn-pill ${c.tipo === "cierre" ? "navy" : "amber"}`}>{c.tipo === "cierre" ? "Cierre" : "Prospección"}</span></td>
                <td style={{ fontWeight: 700 }}>${c.monto}</td>
                <td><EstadoPill estado={c.estado} /></td>
                <td>
                  {c.estado === "pendiente" && <button className="idn-btn ghost" onClick={() => aprobar(c.id)}><CheckCircle2 size={13} />Aprobar</button>}
                  {c.estado === "aprobada" && <button className="idn-btn green" onClick={() => pagar(c.id)}><Wallet size={13} />Marcar pagada</button>}
                  {c.estado === "pagada" && <span className="idn-sub">Listo</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function VistaServicios({ services, setServices }) {
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState(0);

  const startEdit = (s) => { setEditId(s.id); setDraft(s.precio); };
  const save = (id) => { setServices(services.map(s => s.id === id ? { ...s, precio: draft } : s)); setEditId(null); };
  const toggleActivo = (id) => setServices(services.map(s => s.id === id ? { ...s, activo: !s.activo } : s));

  return (
    <>
      <div className="idn-eyebrow">Catálogo</div>
      <h1 className="idn-h1">Servicios</h1>
      <div className="idn-card">
        <table className="idn-table">
          <thead>
            <tr><th>Servicio</th><th>Precio desde</th><th>Visible en catálogo</th><th></th></tr>
          </thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id}>
                <td className="idn-name-cell">{s.nombre}</td>
                <td>
                  {editId === s.id ? (
                    <div className="idn-row-flex">
                      <input className="idn-input" type="number" value={draft} onChange={e => setDraft(Number(e.target.value))} />
                      <button className="idn-btn gold" onClick={() => save(s.id)}><Save size={12} /></button>
                      <button className="idn-btn ghost" onClick={() => setEditId(null)}><X size={12} /></button>
                    </div>
                  ) : (
                    <span style={{ fontWeight: 700 }}>${s.precio} USD</span>
                  )}
                </td>
                <td>
                  <button className={`idn-toggle ${s.activo ? "on" : "off"}`} onClick={() => toggleActivo(s.id)}><span className="idn-toggle-dot" /></button>
                </td>
                <td>
                  {editId !== s.id && <button className="idn-btn ghost" onClick={() => startEdit(s)}><Pencil size={12} />Editar precio</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function VistaConfig({ tiers }) {
  return (
    <>
      <div className="idn-eyebrow">Reglas del negocio</div>
      <h1 className="idn-h1">Configuración de comisiones</h1>

      <div className="idn-card">
        <h3 className="idn-card-title">Tiers de cierre (vendedores)</h3>
        <table className="idn-table">
          <thead><tr><th>Rango de venta</th><th>Tarifa</th><th>Bono fijo</th></tr></thead>
          <tbody>
            {tiers.map(t => (
              <tr key={t.id}>
                <td className="idn-name-cell">{t.rango}</td>
                <td>{t.tarifa}%</td>
                <td>{t.bono ? `+$${t.bono}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="idn-card">
        <h3 className="idn-card-title">Comisión de prospección</h3>
        <p className="idn-sub" style={{ marginBottom: 12, lineHeight: 1.6 }}>
          Monto fijo que gana quien sube un prospecto, pagado solo cuando ese prospecto se convierte en venta.
          Un monto fijo (no un %) mantiene el incentivo en volumen y calidad de leads, sin que el prospectador negocie el precio.
        </p>
        <div className="idn-row-flex">
          <span className="idn-sub">Monto por prospecto convertido</span>
          <input className="idn-input" defaultValue={20} style={{ width: 70 }} />
          <button className="idn-btn gold"><Save size={12} />Guardar</button>
        </div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "usuarios", label: "Usuarios", icon: Users },
  { id: "prospectos", label: "Prospectos", icon: Target },
  { id: "ventas", label: "Ventas", icon: Receipt },
  { id: "comisiones", label: "Comisiones", icon: Wallet },
  { id: "servicios", label: "Servicios", icon: Package },
  { id: "config", label: "Configuración", icon: Settings },
];

export default function AdminPanel() {
  const [view, setView] = useState("dashboard");
  const [users, setUsers] = useState(seedUsers);
  const [prospects, setProspects] = useState(seedProspects);
  const [sales] = useState(seedSales);
  const [commissions, setCommissions] = useState(seedCommissions);
  const [services, setServices] = useState(seedServices);
  const [tiers] = useState(seedTiers);

  return (
    <div className="idn-root">
      <style>{styles}</style>

      <header className="idn-topbar">
        <div className="idn-brand">
          <div className="idn-brand-mark">MT</div>
          <div>
            <div className="idn-brand-word">MULTI<span className="accent">TASKINGS</span></div>
            <div className="idn-brand-tag">Panel Admin</div>
          </div>
        </div>

        <nav className="idn-pillnav">
          {NAV.map(item => (
            <button
              key={item.id}
              className={`idn-pillnav-item ${view === item.id ? "active" : ""}`}
              onClick={() => setView(item.id)}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="idn-topbar-right">
          <div className="idn-admin-avatar">AD</div>
          <button className="idn-logout-btn" title="Cerrar sesión">
            <LogOut size={15} color="#FF4D6D" />
          </button>
        </div>
      </header>

      <main className="idn-main">
        {view === "dashboard" && <VistaDashboard users={users} sales={sales} prospects={prospects} commissions={commissions} />}
        {view === "usuarios" && <VistaUsuarios users={users} setUsers={setUsers} />}
        {view === "prospectos" && <VistaProspectos prospects={prospects} setProspects={setProspects} />}
        {view === "ventas" && <VistaVentas sales={sales} />}
        {view === "comisiones" && <VistaComisiones commissions={commissions} setCommissions={setCommissions} />}
        {view === "servicios" && <VistaServicios services={services} setServices={setServices} />}
        {view === "config" && <VistaConfig tiers={tiers} />}
      </main>
    </div>
  );
}
