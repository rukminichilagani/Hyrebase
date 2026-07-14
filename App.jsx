import React, { useState, useEffect, useMemo, useContext, createContext } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Search, Briefcase, Building2, Globe2, Home, Check, ChevronRight, Users, Wallet, Heart, Lock, X, LogIn, Bell, Pause, Play } from "lucide-react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=Roboto+Mono:wght@500;600&display=swap');
`;

const THEMES = [
  { id: "hyrebase", name: "Hyrebase", tagline: "The base for every hire", bg: "#141414", bg2: "#232428", paper: "#EDEBE6", accent: "#B8923F", accentDeep: "#5C4A1D", sec: "#3B5166", secDeep: "#1D2933", ter: "#7A2E3A", terDeep: "#3D161C", ink: "#1A1A1A", inkSoft: "#5A5A58", border: "#DAD7CF" },
  { id: "loopr", name: "Loopr", tagline: "Every job board, looped into one", bg: "#101B30", bg2: "#1B2C4D", paper: "#ECEFEA", accent: "#E8A23D", accentDeep: "#8A5A17", sec: "#2F7D6B", secDeep: "#173F35", ter: "#BE5A3E", terDeep: "#5E2A1B", ink: "#16202E", inkSoft: "#4B5768", border: "#D8DBD1" },
  { id: "meshire", name: "Meshire", tagline: "Hiring, meshed together", bg: "#16261F", bg2: "#20362C", paper: "#EFF2EC", accent: "#D9A441", accentDeep: "#8A6318", sec: "#3E7D9C", secDeep: "#1F4258", ter: "#C1694A", terDeep: "#5C2E1B", ink: "#182420", inkSoft: "#51655C", border: "#D7DED2" },
  { id: "confluo", name: "Confluo", tagline: "Every board. One flow.", bg: "#2E1A26", bg2: "#3E2433", paper: "#F1ECE3", accent: "#D4A85A", accentDeep: "#8C6A26", sec: "#4C7EA8", secDeep: "#274259", ter: "#A85252", terDeep: "#5C2A2A", ink: "#241318", inkSoft: "#6B5560", border: "#E1D8CB" },
];

const WORK_MODES = [
  { id: "office", label: "5-Day Office", icon: Building2 },
  { id: "hybrid", label: "Hybrid", icon: Briefcase },
  { id: "remote", label: "Remote", icon: Home },
  { id: "overseas", label: "Overseas / Onsite Abroad", icon: Globe2 },
];

const CATEGORIES = ["IT", "Non-IT"];
const LOCATIONS = ["Hyderabad", "Bengaluru", "Mumbai", "Pune", "Delhi NCR", "Remote - India", "Dubai, UAE", "Singapore", "Toronto, Canada"];

const JOBS = [
  { id: 1, title: "Senior Backend Engineer", company: "Vertex Cloud Systems", category: "IT", industry: "Software & Product", workMode: "hybrid", location: "Hyderabad", experience: "5-8 yrs", salary: "22-32 LPA", source: "CareerNet", posted: "2d ago" },
  { id: 2, title: "Data Analyst", company: "Meridian Financial", category: "IT", industry: "BFSI", workMode: "office", location: "Mumbai", experience: "2-5 yrs", salary: "9-13 LPA", source: "HireWave", posted: "1d ago" },
  { id: 3, title: "DevOps Engineer", company: "Northbridge Tech", category: "IT", industry: "Software & Product", workMode: "remote", location: "Remote - India", experience: "3-6 yrs", salary: "16-24 LPA", source: "JobSphere", posted: "6h ago" },
  { id: 4, title: "Business Development Manager", company: "Orchid Retail Group", category: "Non-IT", industry: "Retail & E-commerce", workMode: "office", location: "Bengaluru", experience: "4-7 yrs", salary: "10-16 LPA", source: "WorkBridge", posted: "3d ago" },
  { id: 5, title: "HR Business Partner", company: "Solstice Manufacturing", category: "Non-IT", industry: "Manufacturing", workMode: "hybrid", location: "Pune", experience: "5-9 yrs", salary: "12-18 LPA", source: "CareerNet", posted: "4d ago" },
  { id: 6, title: "Site Reliability Engineer", company: "Falconware Labs", category: "IT", industry: "Software & Product", workMode: "overseas", location: "Singapore", experience: "6-10 yrs", salary: "45-60 LPA", source: "JobSphere", posted: "1d ago" },
  { id: 7, title: "Customer Support Lead", company: "Bluepeak BPO", category: "Non-IT", industry: "BPO / Support", workMode: "office", location: "Hyderabad", experience: "3-5 yrs", salary: "7-10 LPA", source: "HireWave", posted: "5d ago" },
  { id: 8, title: "Product Designer", company: "Northbridge Tech", category: "IT", industry: "Software & Product", workMode: "remote", location: "Remote - India", experience: "2-4 yrs", salary: "13-19 LPA", source: "WorkBridge", posted: "8h ago" },
  { id: 9, title: "Registered Nurse", company: "Cedar Health Network", category: "Non-IT", industry: "Healthcare", workMode: "overseas", location: "Toronto, Canada", experience: "2-6 yrs", salary: "38-50 LPA", source: "CareerNet", posted: "2d ago" },
  { id: 10, title: "Digital Marketing Manager", company: "Orchid Retail Group", category: "Non-IT", industry: "Sales & Marketing", workMode: "hybrid", location: "Delhi NCR", experience: "4-7 yrs", salary: "11-15 LPA", source: "JobSphere", posted: "3d ago" },
  { id: 11, title: "Cloud Security Engineer", company: "Vertex Cloud Systems", category: "IT", industry: "Software & Product", workMode: "overseas", location: "Dubai, UAE", experience: "5-9 yrs", salary: "42-55 LPA", source: "HireWave", posted: "12h ago" },
  { id: 12, title: "Operations Manager", company: "Solstice Manufacturing", category: "Non-IT", industry: "Manufacturing", workMode: "office", location: "Pune", experience: "6-10 yrs", salary: "14-20 LPA", source: "WorkBridge", posted: "6d ago" },
];

const SALARY_BASE = { "Software Engineer": 6, "Data Scientist": 8, "DevOps Engineer": 7.5, "Product Manager": 10, "Digital Marketing Manager": 5.5, "Sales Manager": 6, "HR Manager": 5.5, "Financial Analyst": 6.5, "Mechanical Engineer": 5, "Customer Support Lead": 4 };
const LOCATION_MULT = { "Bengaluru": 1.25, "Hyderabad": 1.1, "Mumbai": 1.2, "Pune": 1.05, "Delhi NCR": 1.15, "Remote - India": 1.0, "Dubai, UAE": 2.1, "Singapore": 2.6, "Toronto, Canada": 2.3 };
const EXP_MULT = { "0-2 yrs": 1, "2-5 yrs": 1.7, "5-8 yrs": 2.6, "8-12 yrs": 3.6, "12+ yrs": 4.8 };

function computeSalary(role, exp, loc) {
  const base = SALARY_BASE[role] || 6;
  const avg = base * (EXP_MULT[exp] || 1) * (LOCATION_MULT[loc] || 1);
  return { min: Math.round(avg * 0.82 * 10) / 10, avg: Math.round(avg * 10) / 10, max: Math.round(avg * 1.28 * 10) / 10 };
}
function parseSalaryMin(str) { const m = str.match(/\d+/); return m ? parseInt(m[0], 10) : 0; }

const PLANS = { candidate: { free: { name: "Explore", price: 0 }, tiers: { "1": 249, "3": 599, "6": 999, "12": 1499 } }, employer: { free: { name: "Starter", price: 0 }, tiers: { "1": 3499, "3": 8999, "6": 15999, "12": 24999 } } };
const DURATION_LABELS = { "1": "1 month", "3": "3 months", "6": "6 months", "12": "12 months" };
const DURATION_DISCOUNT = { "1": null, "3": "Save 5%", "6": "Save 15%", "12": "Save 25%" };

const AppContext = createContext(null);
function useApp() { return useContext(AppContext); }

function Tag({ children, bg, textColor }) {
  return <span style={{ background: bg, color: textColor, fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, padding: "3px 9px", borderRadius: 6, whiteSpace: "nowrap" }}>{children}</span>;
}
function WorkModeTag({ mode }) {
  const { theme } = useApp();
  const wm = WORK_MODES.find((w) => w.id === mode);
  const map = { office: { bg: theme.bg2, text: "#fff" }, hybrid: { bg: theme.sec, text: "#fff" }, remote: { bg: theme.accent, text: theme.accentDeep }, overseas: { bg: theme.ter, text: "#fff" } };
  return <Tag bg={map[mode].bg} textColor={map[mode].text}>{wm.label}</Tag>;
}

function ToastStack() {
  const { toasts } = useApp();
  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 100, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map((t) => (
        <div key={t.id} style={{ background: "#16202E", color: "#F2EFE6", padding: "10px 16px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontSize: 13, boxShadow: "0 4px 16px rgba(0,0,0,0.25)" }}>{t.msg}</div>
      ))}
    </div>
  );
}

function SplitFlapBoard() {
  const { theme } = useApp();
  const [offset, setOffset] = useState(0);
  useEffect(() => { const t = setInterval(() => setOffset((o) => (o + 1) % JOBS.length), 2400); return () => clearInterval(t); }, []);
  const rows = [0, 1, 2, 3, 4].map((i) => JOBS[(offset + i) % JOBS.length]);
  return (
    <div style={{ background: theme.bg2, border: `1px solid ${theme.bg2}`, borderRadius: 10, padding: "18px 20px", fontFamily: "'Roboto Mono', monospace" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 11, letterSpacing: 1, color: "#8493B0", textTransform: "uppercase" }}>
        <span>Live convergence feed</span><span>4 sources merging</span>
      </div>
      {rows.map((job, i) => (
        <div key={`${offset}-${i}`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 0", borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)", animation: "flipIn 0.5s ease" }}>
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span style={{ color: "#F2EFE6", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{job.title}</span>
            <span style={{ color: "#8493B0", fontSize: 11 }}>{job.company} · {job.location}</span>
          </div>
          <span style={{ color: theme.accent, fontSize: 11, fontWeight: 600, flexShrink: 0, marginLeft: 12 }}>{job.source}</span>
        </div>
      ))}
    </div>
  );
}

function LoginModal() {
  const { theme, showLogin, setShowLogin, plan, setPlan, setView, addToast } = useApp();
  const [role, setRole] = useState("candidate");
  const [duration, setDuration] = useState(plan.duration);
  if (!showLogin) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(16,20,30,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 90 }} onClick={() => setShowLogin(false)}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 12, padding: 26, width: 380, fontFamily: "'Inter', sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 20, color: theme.ink }}>Sign in to {theme.name}</span>
          <X size={18} style={{ cursor: "pointer", color: theme.inkSoft }} onClick={() => setShowLogin(false)} />
        </div>
        <div style={{ fontSize: 12, color: theme.inkSoft, marginBottom: 8 }}>I am a</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {["candidate", "employer"].map((r) => (
            <button key={r} onClick={() => setRole(r)} style={{ flex: 1, textTransform: "capitalize", background: role === r ? theme.ink : "transparent", color: role === r ? "#fff" : theme.ink, border: `1px solid ${theme.border}`, padding: "9px 0", borderRadius: 7, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>{r}</button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: theme.inkSoft, marginBottom: 8 }}>Subscription duration</div>
        <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
          {Object.keys(DURATION_LABELS).map((d) => (
            <button key={d} onClick={() => setDuration(d)} style={{ background: duration === d ? theme.accent : "transparent", color: duration === d ? theme.accentDeep : theme.inkSoft, border: `1px solid ${theme.border}`, padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>{DURATION_LABELS[d]}</button>
          ))}
        </div>
        <button onClick={() => { setPlan({ audience: role, duration }); setView(role); setShowLogin(false); addToast(`Signed in as ${role} · ${DURATION_LABELS[duration]} plan`); }} style={{ width: "100%", background: theme.ink, color: "#fff", border: "none", padding: "11px 0", borderRadius: 7, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Continue</button>
      </div>
    </div>
  );
}

function JobDetailModal() {
  const { theme, selectedJob, setSelectedJob, applications, applyJob, savedJobs, toggleSave, plan } = useApp();
  if (!selectedJob) return null;
  const j = selectedJob;
  const locked = j.workMode === "overseas" && plan.duration === "1";
  const applied = !!applications[j.id];
  const saved = savedJobs.has(j.id);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(16,20,30,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 90, padding: 20 }} onClick={() => setSelectedJob(null)}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 12, padding: 26, width: 520, maxHeight: "80vh", overflowY: "auto", fontFamily: "'Inter', sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 20, color: theme.ink }}>{j.title}</div>
            <div style={{ fontSize: 13, color: theme.inkSoft, marginTop: 2 }}>{j.company} · {j.location}</div>
          </div>
          <X size={18} style={{ cursor: "pointer", color: theme.inkSoft, flexShrink: 0 }} onClick={() => setSelectedJob(null)} />
        </div>
        <div style={{ display: "flex", gap: 8, margin: "12px 0", flexWrap: "wrap" }}>
          <WorkModeTag mode={j.workMode} /><Tag bg="#EEEDE3" textColor={theme.inkSoft}>{j.category}</Tag><Tag bg="#EEEDE3" textColor={theme.inkSoft}>via {j.source}</Tag>
        </div>
        <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 15, color: theme.secDeep, fontWeight: 600, marginBottom: 14 }}>₹{j.salary} · {j.experience}</div>
        {locked ? (
          <div style={{ background: theme.paper, border: `1px dashed ${theme.border}`, borderRadius: 8, padding: 16, textAlign: "center", marginBottom: 4 }}>
            <Lock size={18} color={theme.terDeep} style={{ marginBottom: 6 }} />
            <div style={{ fontSize: 13, color: theme.ink, fontWeight: 600, marginBottom: 4 }}>Overseas roles need a 3+ month plan</div>
            <div style={{ fontSize: 12, color: theme.inkSoft, marginBottom: 10 }}>Your 1-month plan covers India-based roles only.</div>
          </div>
        ) : (
          <p style={{ fontSize: 13, color: theme.inkSoft, lineHeight: 1.6, marginBottom: 18 }}>
            {j.company} is hiring a {j.title.toLowerCase()} to join their {j.industry.toLowerCase()} team, working {WORK_MODES.find(w => w.id === j.workMode).label.toLowerCase()} out of {j.location}. Ideal for someone with {j.experience} of relevant experience. Posted {j.posted}, aggregated via {j.source}.
          </p>
        )}
        <div style={{ display: "flex", gap: 10 }}>
          <button disabled={locked || applied} onClick={() => applyJob(j.id)} style={{ flex: 1, background: locked ? theme.border : applied ? "#DCEFE9" : theme.ink, color: locked ? theme.inkSoft : applied ? theme.secDeep : "#fff", border: "none", padding: "11px 0", borderRadius: 7, fontWeight: 600, fontSize: 14, cursor: locked || applied ? "default" : "pointer" }}>{applied ? "Applied" : locked ? "Locked" : "Apply now"}</button>
          <button onClick={() => toggleSave(j.id)} style={{ background: "transparent", border: `1px solid ${theme.border}`, borderRadius: 7, padding: "0 14px", cursor: "pointer" }}><Heart size={16} color={saved ? theme.ter : theme.inkSoft} fill={saved ? theme.ter : "none"} /></button>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const { theme, themeId, setThemeId, view, setView, setShowLogin } = useApp();
  const items = [{ id: "landing", label: "Home" }, { id: "candidate", label: "For candidates" }, { id: "employer", label: "For employers" }];
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 20, background: theme.bg, borderBottom: `1px solid ${theme.bg2}` }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <div onClick={() => setView("landing")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Fraunces', serif", fontWeight: 700, color: theme.accentDeep, fontSize: 16 }}>{theme.name[0]}</div>
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 20, color: "#F2EFE6" }}>{theme.name}</span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {items.map((it) => (
            <span key={it.id} onClick={() => setView(it.id)} style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", color: view === it.id ? theme.accent : "#B7C0D4", borderBottom: view === it.id ? `2px solid ${theme.accent}` : "2px solid transparent", paddingBottom: 4 }}>{it.label}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", gap: 5 }} title="Try a different brand direction">
            {THEMES.map((t) => (
              <div key={t.id} onClick={() => setThemeId(t.id)} title={t.name} style={{ width: 16, height: 16, borderRadius: "50%", background: t.accent, cursor: "pointer", border: themeId === t.id ? "2px solid #F2EFE6" : "2px solid transparent" }} />
            ))}
          </div>
          <button onClick={() => setShowLogin(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "1px solid #3A4C72", color: "#F2EFE6", padding: "8px 16px", borderRadius: 7, fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, cursor: "pointer" }}><LogIn size={15} /> Sign in</button>
        </div>
      </div>
    </div>
  );
}

function BrandExplorer() {
  const { theme, themeId, setThemeId } = useApp();
  return (
    <section style={{ background: theme.paper, padding: "0 24px 64px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 600, color: theme.ink, marginBottom: 6 }}>Brand directions</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.inkSoft, marginBottom: 24 }}>Click a card to preview the whole product in that identity.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {THEMES.map((t) => (
            <div key={t.id} onClick={() => setThemeId(t.id)} style={{ cursor: "pointer", background: "#fff", border: themeId === t.id ? `2px solid ${t.accent}` : `1px solid ${theme.border}`, borderRadius: 12, padding: "18px 16px" }}>
              <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
                {[t.bg, t.accent, t.sec, t.ter].map((c, i) => <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />)}
              </div>
              <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 16, color: theme.ink, marginBottom: 4 }}>{t.name}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, lineHeight: 1.5 }}>{t.tagline}</div>
              {t.id === "hyrebase" && <div style={{ marginTop: 10, fontSize: 11, fontWeight: 600, color: t.accentDeep }}>Chosen brand</div>}
              {themeId === t.id && t.id !== "hyrebase" && <div style={{ marginTop: 10, fontSize: 11, fontWeight: 600, color: t.accentDeep }}>Currently previewing</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landing() {
  const { theme, setView, plan } = useApp();
  return (
    <div>
      <section style={{ background: theme.bg, padding: "56px 24px 72px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 12, letterSpacing: 2, color: theme.accent, textTransform: "uppercase", marginBottom: 16 }}>{theme.name} — {theme.tagline}</div>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 46, fontWeight: 700, color: "#F2EFE6", lineHeight: 1.12, margin: "0 0 20px" }}>One place to hire.<br />One place to get hired.</h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#AEB8CE", lineHeight: 1.6, maxWidth: 480, margin: "0 0 28px" }}>Stop juggling five job boards to fill one role, or five subscriptions to find one job. {theme.name} brings postings, applications, and salary intelligence into a single confluence.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setView("candidate")} style={{ background: theme.accent, color: theme.accentDeep, border: "none", padding: "12px 22px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Find a job</button>
              <button onClick={() => setView("employer")} style={{ background: "transparent", color: "#F2EFE6", border: "1px solid #3A4C72", padding: "12px 22px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Post a job</button>
            </div>
          </div>
          <SplitFlapBoard />
        </div>
      </section>

      <section style={{ background: theme.paper, padding: "64px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 600, color: theme.ink, marginBottom: 32 }}>Built around what job hunting actually needs</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[{ icon: Search, title: "One search, every board", body: "Aggregated listings from multiple job boards in a single feed." },
              { icon: Wallet, title: "Salary intelligence", body: "Live calculators for candidates, market benchmarks for employers." },
              { icon: Briefcase, title: "Work-mode sections", body: "5-day office, hybrid, remote, and overseas — sorted, not buried in filters." },
              { icon: Users, title: "Centralized tracking", body: "Applicants and applications tracked in one dashboard, regardless of source." }].map((f, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 12, padding: "20px 18px" }}>
                <f.icon size={20} color={theme.sec} style={{ marginBottom: 12 }} />
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, color: theme.ink, marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.inkSoft, lineHeight: 1.5 }}>{f.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: theme.paper, padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 600, color: theme.ink, marginBottom: 24 }}>Choose how you work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {WORK_MODES.map((wm) => {
              const locked = wm.id === "overseas" && plan.duration === "1";
              const colorMap = { office: theme.bg2, hybrid: theme.sec, remote: theme.accent, overseas: theme.ter };
              return (
                <div key={wm.id} onClick={() => setView("candidate")} style={{ cursor: "pointer", background: colorMap[wm.id], borderRadius: 12, padding: "24px 18px", color: "#fff", position: "relative" }}>
                  <wm.icon size={22} style={{ marginBottom: 30 }} />
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15 }}>{wm.label}</div>
                  <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 12, opacity: 0.85, marginTop: 4 }}>{JOBS.filter((j) => j.workMode === wm.id).length} open roles</div>
                  {locked && <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.28)", borderRadius: 6, padding: "3px 8px", fontSize: 10, display: "flex", alignItems: "center", gap: 4 }}><Lock size={10} /> Needs 3+ mo</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BrandExplorer />
      <PlansSection />
    </div>
  );
}

function PlansSection() {
  const { theme, plan, setPlan } = useApp();
  return (
    <section style={{ background: theme.bg, padding: "64px 24px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 600, color: "#F2EFE6" }}>Subscription plans</h2>
          <div style={{ display: "flex", gap: 8 }}>
            {["candidate", "employer"].map((a) => (
              <button key={a} onClick={() => setPlan((p) => ({ ...p, audience: a }))} style={{ background: plan.audience === a ? theme.accent : "transparent", color: plan.audience === a ? theme.accentDeep : "#B7C0D4", border: "1px solid #3A4C72", padding: "8px 16px", borderRadius: 7, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>{a}s</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
          {Object.keys(DURATION_LABELS).map((d) => (
            <button key={d} onClick={() => setPlan((p) => ({ ...p, duration: d }))} style={{ background: plan.duration === d ? "#F2EFE6" : "transparent", color: plan.duration === d ? theme.bg : "#8493B0", border: "1px solid #3A4C72", padding: "6px 14px", borderRadius: 20, fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>{DURATION_LABELS[d]}</button>
          ))}
        </div>
        {plan.duration === "1" && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.ter, marginBottom: 18 }}>The 1-month plan covers India-based roles only — overseas/onsite-abroad listings unlock at 3 months and up.</div>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: plan.duration === "1" ? 0 : 24 }}>
          <div style={{ background: theme.bg2, border: `1px solid ${theme.bg2}`, borderRadius: 12, padding: "24px 22px" }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15, color: "#F2EFE6", marginBottom: 6 }}>{PLANS[plan.audience].free.name}</div>
            <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 28, fontWeight: 600, color: "#F2EFE6", marginBottom: 14 }}>₹0</div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#AEB8CE", lineHeight: 2 }}>
              <li>· {plan.audience === "candidate" ? "Limited applications per day" : "Up to 2 active postings"}</li>
              <li>· Basic search & filters</li><li>· No salary tools access</li><li>· No overseas listings</li>
            </ul>
          </div>
          <div style={{ background: theme.bg2, border: `2px solid ${theme.accent}`, borderRadius: 12, padding: "24px 22px", position: "relative" }}>
            <span style={{ position: "absolute", top: -12, left: 22, background: theme.accent, color: theme.accentDeep, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 6, fontFamily: "'Inter', sans-serif" }}>Recommended</span>
            <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15, color: "#F2EFE6", marginBottom: 6 }}>{plan.audience === "candidate" ? `${theme.name} Plus` : `${theme.name} Hire`}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 28, fontWeight: 600, color: "#F2EFE6" }}>₹{PLANS[plan.audience].tiers[plan.duration].toLocaleString("en-IN")}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8493B0" }}>/ {DURATION_LABELS[plan.duration]}</span>
              {DURATION_DISCOUNT[plan.duration] && <Tag bg={theme.sec} textColor="#fff">{DURATION_DISCOUNT[plan.duration]}</Tag>}
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#D9DEEA", lineHeight: 2 }}>
              <li>· {plan.audience === "candidate" ? "Unlimited applications across all aggregated boards" : "Unlimited job postings"}</li>
              <li>· {plan.audience === "candidate" ? "Salary calculator access" : "Salary market analysis tool"}</li>
              <li>· {plan.audience === "candidate" ? "Priority visibility to recruiters" : "Centralized applicant tracker"}</li>
              <li style={{ color: plan.duration === "1" ? "#8493B0" : "#D9DEEA" }}>· {plan.duration === "1" ? "Overseas / onsite abroad — unlocks at 3+ months" : "Overseas / onsite abroad section included"}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterBar({ filters, setFilters, sort, setSort }) {
  const { theme, addToast } = useApp();
  const update = (k, v) => setFilters((f) => ({ ...f, [k]: v }));
  const selectStyle = { fontFamily: "'Inter', sans-serif", fontSize: 13, padding: "8px 10px", borderRadius: 7, border: `1px solid ${theme.border}`, background: "#fff", color: theme.ink };
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", padding: "14px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 7, padding: "8px 12px", flex: 1, minWidth: 200 }}>
        <Search size={15} color={theme.inkSoft} />
        <input value={filters.q} onChange={(e) => update("q", e.target.value)} placeholder="Search role or company" style={{ border: "none", outline: "none", fontFamily: "'Inter', sans-serif", fontSize: 13, flex: 1 }} />
      </div>
      <select style={selectStyle} value={filters.category} onChange={(e) => update("category", e.target.value)}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
      <select style={selectStyle} value={filters.workMode} onChange={(e) => update("workMode", e.target.value)}><option value="">All work modes</option>{WORK_MODES.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}</select>
      <select style={selectStyle} value={filters.location} onChange={(e) => update("location", e.target.value)}><option value="">All locations</option>{LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}</select>
      <select style={selectStyle} value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Sort: newest</option><option value="salary">Sort: salary high-low</option></select>
      <button onClick={() => addToast("Alert saved — we'll notify you on new matches (demo)")} style={{ display: "flex", alignItems: "center", gap: 6, background: "transparent", border: `1px solid ${theme.border}`, borderRadius: 7, padding: "8px 12px", fontFamily: "'Inter', sans-serif", fontSize: 13, cursor: "pointer", color: theme.inkSoft }}><Bell size={14} /> Save alert</button>
    </div>
  );
}

function JobCard({ job }) {
  const { theme, applications, applyJob, savedJobs, toggleSave, setSelectedJob, plan } = useApp();
  const locked = job.workMode === "overseas" && plan.duration === "1";
  const applied = !!applications[job.id];
  const saved = savedJobs.has(job.id);
  return (
    <div style={{ background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 10, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, opacity: locked ? 0.7 : 1 }}>
      <div style={{ minWidth: 0, cursor: "pointer" }} onClick={() => setSelectedJob(job)}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15, color: theme.ink }}>{job.title}</span>
          <WorkModeTag mode={job.workMode} />
          {locked && <Tag bg={theme.paper} textColor={theme.terDeep}><Lock size={10} style={{ verticalAlign: -1, marginRight: 3 }} />Locked</Tag>}
          <Tag bg="#EEEDE3" textColor={theme.inkSoft}>via {job.source}</Tag>
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.inkSoft }}>{job.company} · {job.location} · {job.experience}</div>
        <div style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 13, color: theme.secDeep, marginTop: 6, fontWeight: 600 }}>₹{job.salary}</div>
      </div>
      <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "center" }}>
        <Heart size={18} color={saved ? theme.ter : theme.border} fill={saved ? theme.ter : "none"} style={{ cursor: "pointer" }} onClick={() => toggleSave(job.id)} />
        <button onClick={() => (locked ? setSelectedJob(job) : applyJob(job.id))} disabled={applied} style={{ background: locked ? theme.paper : applied ? "#DCEFE9" : theme.ink, color: locked ? theme.terDeep : applied ? theme.secDeep : "#fff", border: locked ? `1px dashed ${theme.border}` : "none", padding: "9px 16px", borderRadius: 7, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, cursor: applied ? "default" : "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          {applied ? <><Check size={14} /> Applied</> : locked ? <><Lock size={13} /> Unlock</> : "Apply"}
        </button>
      </div>
    </div>
  );
}

function CandidateSearch() {
  const [filters, setFilters] = useState({ q: "", category: "", workMode: "", location: "" });
  const [sort, setSort] = useState("newest");
  const filtered = useMemo(() => {
    let r = JOBS.filter((j) => (!filters.q || (j.title + j.company).toLowerCase().includes(filters.q.toLowerCase())) && (!filters.category || j.category === filters.category) && (!filters.workMode || j.workMode === filters.workMode) && (!filters.location || j.location === filters.location));
    if (sort === "salary") r = [...r].sort((a, b) => parseSalaryMin(b.salary) - parseSalaryMin(a.salary));
    return r;
  }, [filters, sort]);
  return (
    <div>
      <FilterBar filters={filters} setFilters={setFilters} sort={sort} setSort={setSort} />
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#4B5768", marginBottom: 12 }}>{filtered.length} roles aggregated from 4 sources</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((j) => <JobCard key={j.id} job={j} />)}
        {filtered.length === 0 && <div style={{ fontFamily: "'Inter', sans-serif", color: "#4B5768", fontSize: 13, padding: "24px 0" }}>No roles match these filters yet. Try widening your search.</div>}
      </div>
    </div>
  );
}

function CandidateSaved() {
  const { savedJobs } = useApp();
  const jobs = JOBS.filter((j) => savedJobs.has(j.id));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {jobs.length === 0 && <div style={{ fontFamily: "'Inter', sans-serif", color: "#4B5768", fontSize: 13 }}>No saved jobs yet — tap the heart icon on any listing to save it here.</div>}
      {jobs.map((j) => <JobCard key={j.id} job={j} />)}
    </div>
  );
}

function CandidateApplications() {
  const { theme, applications } = useApp();
  const appliedJobs = JOBS.filter((j) => applications[j.id]);
  const statusColor = { Applied: { bg: "#EEEDE3", text: theme.inkSoft } };
  if (appliedJobs.length === 0) return <div style={{ fontFamily: "'Inter', sans-serif", color: theme.inkSoft, fontSize: 13 }}>No applications yet — apply to a role from the search tab to see it tracked here.</div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {appliedJobs.map((j) => (
        <div key={j.id} style={{ background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, color: theme.ink }}>{j.title}</div><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft }}>{j.company} · applied via {j.source}</div></div>
          <Tag bg="#EEEDE3" textColor={theme.inkSoft}>{applications[j.id]}</Tag>
        </div>
      ))}
    </div>
  );
}

function SalaryCalculator() {
  const { theme } = useApp();
  const [role, setRole] = useState("Software Engineer");
  const [exp, setExp] = useState("2-5 yrs");
  const [loc, setLoc] = useState("Bengaluru");
  const result = computeSalary(role, exp, loc);
  const selectStyle = { fontFamily: "'Inter', sans-serif", fontSize: 13, padding: "9px 12px", borderRadius: 7, border: `1px solid ${theme.border}`, background: "#fff", color: theme.ink, width: "100%" };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Role / skillset</label><select style={selectStyle} value={role} onChange={(e) => setRole(e.target.value)}>{Object.keys(SALARY_BASE).map((r) => <option key={r} value={r}>{r}</option>)}</select></div>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Experience</label><select style={selectStyle} value={exp} onChange={(e) => setExp(e.target.value)}>{Object.keys(EXP_MULT).map((r) => <option key={r} value={r}>{r}</option>)}</select></div>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Location</label><select style={selectStyle} value={loc} onChange={(e) => setLoc(e.target.value)}>{Object.keys(LOCATION_MULT).map((r) => <option key={r} value={r}>{r}</option>)}</select></div>
      </div>
      <div style={{ background: theme.bg, borderRadius: 12, padding: "22px 24px" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8493B0", marginBottom: 4 }}>Estimated market range (annual, ₹ lakhs)</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 18 }}>
          <div><span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 26, fontWeight: 600, color: "#F2EFE6" }}>₹{result.min}L</span><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "#8493B0" }}>Min</div></div>
          <div><span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 32, fontWeight: 600, color: theme.accent }}>₹{result.avg}L</span><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "#8493B0" }}>Average</div></div>
          <div><span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: 26, fontWeight: 600, color: "#F2EFE6" }}>₹{result.max}L</span><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "#8493B0" }}>Max</div></div>
        </div>
        <div style={{ height: 120 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ name: "Min", v: result.min }, { name: "Avg", v: result.avg }, { name: "Max", v: result.max }]}>
              <XAxis dataKey="name" tick={{ fontFamily: "Inter", fontSize: 11, fill: "#8493B0" }} axisLine={false} tickLine={false} />
              <YAxis hide /><Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} formatter={(v) => [`₹${v}L`, "Salary"]} />
              <Bar dataKey="v" radius={[6, 6, 0, 0]}>{[0, 1, 2].map((i) => <Cell key={i} fill={i === 1 ? theme.accent : theme.bg2} />)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function CandidateDashboard() {
  const { theme, plan } = useApp();
  const [tab, setTab] = useState("search");
  const tabs = [{ id: "search", label: "Search jobs" }, { id: "saved", label: "Saved" }, { id: "apps", label: "My applications" }, { id: "salary", label: "Salary calculator" }];
  return (
    <div style={{ background: theme.paper, minHeight: "60vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
          <div><h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 600, color: theme.ink, marginBottom: 4 }}>Candidate dashboard</h1><p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.inkSoft }}>Priya Nair · {DURATION_LABELS[plan.duration]} plan</p></div>
        </div>
        <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${theme.border}`, marginBottom: 20, marginTop: 16, flexWrap: "wrap" }}>
          {tabs.map((t) => (<button key={t.id} onClick={() => setTab(t.id)} style={{ background: "none", border: "none", padding: "10px 4px", marginRight: 20, fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: tab === t.id ? theme.ink : theme.inkSoft, borderBottom: tab === t.id ? `2px solid ${theme.sec}` : "2px solid transparent", cursor: "pointer" }}>{t.label}</button>))}
        </div>
        {tab === "search" && <CandidateSearch />}
        {tab === "saved" && <CandidateSaved />}
        {tab === "apps" && <CandidateApplications />}
        {tab === "salary" && <SalaryCalculator />}
      </div>
    </div>
  );
}

function PostJobForm({ onPost }) {
  const { theme, plan, setPlan, addToast } = useApp();
  const [form, setForm] = useState({ title: "", category: "IT", workMode: "office", location: "Hyderabad", salary: "" });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const overseasBlocked = form.workMode === "overseas" && plan.duration === "1";
  const inputStyle = { fontFamily: "'Inter', sans-serif", fontSize: 13, padding: "9px 12px", borderRadius: 7, border: `1px solid ${theme.border}`, width: "100%", boxSizing: "border-box" };
  return (
    <div style={{ background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 12, padding: 24, maxWidth: 560 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Job title</label><input style={inputStyle} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Senior Frontend Engineer" /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Category</label><select style={inputStyle} value={form.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Work mode</label><select style={inputStyle} value={form.workMode} onChange={(e) => set("workMode", e.target.value)}>{WORK_MODES.map((w) => <option key={w.id} value={w.id}>{w.label}</option>)}</select></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Location</label><select style={inputStyle} value={form.location} onChange={(e) => set("location", e.target.value)}>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select></div>
          <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Salary range (LPA)</label><input style={inputStyle} value={form.salary} onChange={(e) => set("salary", e.target.value)} placeholder="e.g. 12-18" /></div>
        </div>
        {overseasBlocked && (
          <div style={{ background: theme.paper, border: `1px dashed ${theme.border}`, borderRadius: 8, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, color: theme.terDeep }}>Overseas postings need a 3+ month employer plan.</span>
            <button onClick={() => { setPlan((p) => ({ ...p, duration: "3" })); addToast("Upgraded to 3-month plan (demo)"); }} style={{ background: theme.ink, color: "#fff", border: "none", padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>Upgrade</button>
          </div>
        )}
        <button disabled={overseasBlocked} onClick={() => { if (form.title) { onPost(form); addToast("Job posted — distributing to connected sources"); setForm({ title: "", category: "IT", workMode: "office", location: "Hyderabad", salary: "" }); } }} style={{ background: overseasBlocked ? theme.border : theme.ink, color: overseasBlocked ? theme.inkSoft : "#fff", border: "none", padding: "11px 18px", borderRadius: 7, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, cursor: overseasBlocked ? "default" : "pointer", marginTop: 4 }}>Publish to all connected boards</button>
      </div>
    </div>
  );
}

const APPLICANTS = [
  { id: 1, name: "Ananya Rao", role: "Senior Backend Engineer", source: "CareerNet", status: "Applied" },
  { id: 2, name: "Vikram Sethi", role: "Senior Backend Engineer", source: "JobSphere", status: "Shortlisted" },
  { id: 3, name: "Meera Iyer", role: "Data Analyst", source: "HireWave", status: "Interview" },
  { id: 4, name: "Rohan Kapoor", role: "DevOps Engineer", source: "WorkBridge", status: "Applied" },
  { id: 5, name: "Fatima Sheikh", role: "Product Designer", source: "CareerNet", status: "Hired" },
];
const STAGES = ["Applied", "Shortlisted", "Interview", "Hired"];

function ATS() {
  const { theme, addToast } = useApp();
  const [statuses, setStatuses] = useState(Object.fromEntries(APPLICANTS.map((a) => [a.id, a.status])));
  const move = (id, stage) => { setStatuses((s) => ({ ...s, [id]: stage })); addToast(`${APPLICANTS.find((a) => a.id === id).name} moved to ${stage}`); };
  const advance = (id) => { const i = STAGES.indexOf(statuses[id]); move(id, STAGES[Math.min(i + 1, STAGES.length - 1)]); };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
      {STAGES.map((stage) => (
        <div key={stage} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const id = Number(e.dataTransfer.getData("text/plain")); move(id, stage); }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: theme.inkSoft, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>{stage} · {APPLICANTS.filter((a) => statuses[a.id] === stage).length}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, minHeight: 80, background: "rgba(0,0,0,0.02)", borderRadius: 8, padding: 6 }}>
            {APPLICANTS.filter((a) => statuses[a.id] === stage).map((a) => (
              <div key={a.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", String(a.id))} style={{ background: "#fff", border: `1px solid ${theme.border}`, borderRadius: 9, padding: "12px 14px", cursor: "grab" }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, color: theme.ink }}>{a.name}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: theme.inkSoft, marginBottom: 8 }}>{a.role}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Tag bg="#EEEDE3" textColor={theme.inkSoft}>{a.source}</Tag>
                  {stage !== "Hired" && <button onClick={() => advance(a.id)} style={{ background: "none", border: "none", color: theme.sec, fontSize: 11, fontFamily: "'Inter', sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 2 }}>Advance <ChevronRight size={12} /></button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ gridColumn: "1 / -1", fontFamily: "'Inter', sans-serif", fontSize: 11, color: theme.inkSoft, marginTop: 4 }}>Drag a card between columns, or use "Advance" — both update the pipeline live.</div>
    </div>
  );
}

function EmployerSalaryAnalysis() {
  const { theme } = useApp();
  const [role, setRole] = useState("Data Scientist");
  const [exp, setExp] = useState("5-8 yrs");
  const [loc, setLoc] = useState("Hyderabad");
  const [offer, setOffer] = useState(15);
  const result = computeSalary(role, exp, loc);
  const selectStyle = { fontFamily: "'Inter', sans-serif", fontSize: 13, padding: "9px 12px", borderRadius: 7, border: `1px solid ${theme.border}`, background: "#fff", width: "100%" };
  const position = offer < result.min ? "below" : offer > result.max ? "above" : "within";
  const posMsg = { below: "Below market — may struggle to attract candidates.", within: "Within market range — competitive offer.", above: "Above market — strong offer, high attraction likely." };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Role / skillset</label><select style={selectStyle} value={role} onChange={(e) => setRole(e.target.value)}>{Object.keys(SALARY_BASE).map((r) => <option key={r}>{r}</option>)}</select></div>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Experience level</label><select style={selectStyle} value={exp} onChange={(e) => setExp(e.target.value)}>{Object.keys(EXP_MULT).map((r) => <option key={r}>{r}</option>)}</select></div>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Location</label><select style={selectStyle} value={loc} onChange={(e) => setLoc(e.target.value)}>{Object.keys(LOCATION_MULT).map((r) => <option key={r}>{r}</option>)}</select></div>
        <div><label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: theme.inkSoft, marginBottom: 6, display: "block" }}>Your planned offer (₹ LPA)</label><input type="number" style={selectStyle} value={offer} onChange={(e) => setOffer(Number(e.target.value) || 0)} /></div>
      </div>
      <div style={{ background: theme.bg, borderRadius: 12, padding: "22px 24px" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8493B0", marginBottom: 4 }}>Market benchmark (₹ lakhs, annual)</div>
        <div style={{ height: 130, marginBottom: 14 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ name: "Market min", v: result.min }, { name: "Market avg", v: result.avg }, { name: "Market max", v: result.max }, { name: "Your offer", v: offer }]}>
              <XAxis dataKey="name" tick={{ fontFamily: "Inter", fontSize: 10, fill: "#8493B0" }} axisLine={false} tickLine={false} />
              <YAxis hide /><Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} formatter={(v) => [`₹${v}L`, "Salary"]} />
              <Bar dataKey="v" radius={[6, 6, 0, 0]}>{["min", "avg", "max", "offer"].map((k, i) => <Cell key={i} fill={k === "offer" ? theme.ter : theme.bg2} />)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: theme.bg2, borderRadius: 8, padding: "12px 14px" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: "#F2EFE6" }}>Your offer of ₹{offer}L is {position} the market range.</div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#AEB8CE", marginTop: 4 }}>{posMsg[position]}</div>
        </div>
      </div>
    </div>
  );
}

function EmployerDashboard() {
  const { theme, plan } = useApp();
  const [tab, setTab] = useState("post");
  const [posted, setPosted] = useState([]);
  const togglePause = (idx) => setPosted((p) => p.map((j, i) => (i === idx ? { ...j, paused: !j.paused } : j)));
  const tabs = [{ id: "post", label: "Post a job" }, { id: "ats", label: "Applicant tracker" }, { id: "salary", label: "Salary market analysis" }];
  return (
    <div style={{ background: theme.paper, minHeight: "60vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 600, color: theme.ink, marginBottom: 4 }}>Employer dashboard</h1>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.inkSoft, marginBottom: 20 }}>Vertex Cloud Systems · {DURATION_LABELS[plan.duration]} plan</p>
        <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${theme.border}`, marginBottom: 20, flexWrap: "wrap" }}>
          {tabs.map((t) => (<button key={t.id} onClick={() => setTab(t.id)} style={{ background: "none", border: "none", padding: "10px 4px", marginRight: 20, fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: tab === t.id ? theme.ink : theme.inkSoft, borderBottom: tab === t.id ? `2px solid ${theme.ter}` : "2px solid transparent", cursor: "pointer" }}>{t.label}</button>))}
        </div>
        {tab === "post" && (
          <div>
            <PostJobForm onPost={(f) => setPosted((p) => [{ ...f, paused: false }, ...p])} />
            {posted.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: theme.inkSoft, marginBottom: 8 }}>Recently posted by you</div>
                {posted.map((p, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'Inter', sans-serif", fontSize: 13, color: theme.ink, padding: "8px 0", borderBottom: `1px solid ${theme.border}` }}>
                    <span>{p.title} · {p.location}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Tag bg={p.paused ? "#EEEDE3" : "#DCEFE9"} textColor={p.paused ? theme.inkSoft : theme.secDeep}>{p.paused ? "Paused" : "Active"}</Tag>
                      <button onClick={() => togglePause(i)} style={{ background: "none", border: `1px solid ${theme.border}`, borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center" }}>{p.paused ? <Play size={12} /> : <Pause size={12} />}</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {tab === "ats" && <ATS />}
        {tab === "salary" && <EmployerSalaryAnalysis />}
      </div>
    </div>
  );
}

export default function JobPlatformPrototype() {
  const [themeId, setThemeId] = useState("hyrebase");
  const theme = THEMES.find((t) => t.id === themeId);
  const [plan, setPlan] = useState({ audience: "candidate", duration: "3" });
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [applications, setApplications] = useState({});
  const [toasts, setToasts] = useState([]);
  const [view, setView] = useState("landing");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const addToast = (msg) => { const id = Date.now() + Math.random(); setToasts((t) => [...t, { id, msg }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000); };
  const toggleSave = (id) => setSavedJobs((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const applyJob = (id) => { setApplications((a) => (a[id] ? a : { ...a, [id]: "Applied" })); addToast("Application submitted"); };

  const ctx = { theme, themeId, setThemeId, plan, setPlan, savedJobs, toggleSave, applications, applyJob, addToast, toasts, view, setView, selectedJob, setSelectedJob, showLogin, setShowLogin };

  return (
    <AppContext.Provider value={ctx}>
      <div style={{ fontFamily: "'Inter', sans-serif", background: theme.paper, minHeight: "100vh" }}>
        <style>{FONTS}{`
          @keyframes flipIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
          * { box-sizing: border-box; }
        `}</style>
        <Nav />
        {view === "landing" && <Landing />}
        {view === "candidate" && <CandidateDashboard />}
        {view === "employer" && <EmployerDashboard />}
        <div style={{ background: theme.bg, padding: "24px 24px", textAlign: "center" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#6E7C99" }}>{theme.name} — prototype for demonstration purposes. Listings, companies, and applicants shown are illustrative.</span>
        </div>
        <LoginModal />
        <JobDetailModal />
        <ToastStack />
      </div>
    </AppContext.Provider>
  );
}
