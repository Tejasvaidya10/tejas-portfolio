import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import data from "./data.js";
import Scope from "./Scope.jsx";
import { noise } from "./signal.js";

// Component ideas adapted from 21st.dev: Timeline (Aceternity), Glowing Effect
// (Aceternity, static hover/focus version), Text Decode (erictsai83, role line
// only) and Command (Origin UI). All rebuilt without Tailwind or Framer Motion.

/* global __HASH_ROUTES__ */
const HASH = __HASH_ROUTES__;
const BASE = import.meta.env.BASE_URL;
const asset = (p) => (/^https?:/.test(p) ? p : BASE + p);
const RESUME = HASH ? `${data.siteUrl}/${data.resumeHref}` : asset(data.resumeHref);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── routing: /work/<id> on the real site, #work-<id> in the private preview ── */
const projectHref = (id) => (HASH ? `#work-${id}` : `${BASE}work/${id}`);
function readRoute() {
  const m = HASH ? location.hash.match(/^#work-([a-z0-9-]+)$/) : location.pathname.match(/\/work\/([a-z0-9-]+)\/?$/);
  const id = m && m[1];
  return data.projects.some((p) => p.id === id) ? id : null;
}

/* ── theme ─────────────────────────────────────────── */
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("tv-theme", theme); } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

/* ── role line: Text Decode, one cycle, then settles on the headline role ── */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/";
function RoleLine() {
  const roles = data.roles;
  const rest = data.headline.startsWith(roles[0]) ? data.headline.slice(roles[0].length) : ` ${data.headline}`;
  const [word, setWord] = useState(roles[0]);
  useEffect(() => {
    if (reduced() || roles.length < 2) return;
    const seq = [...roles.slice(1), roles[0]];
    let step = 0, timers = [];
    const decode = (target, done) => {
      const frames = 12;
      for (let f = 1; f <= frames; f++) {
        timers.push(setTimeout(() => {
          const k = Math.floor((f / frames) * target.length);
          setWord(target.slice(0, k) + target.slice(k).replace(/\S/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]));
          if (f === frames) { setWord(target); done && done(); }
        }, f * 33));
      }
    };
    const next = () => {
      if (step >= seq.length) return;
      const target = seq[step++];
      timers.push(setTimeout(() => decode(target, next), 3500));
    };
    next();
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <p className="role">
      <span aria-hidden="true"><span className="rot">{word}</span>{rest}</span>
      <span className="sr-only">{data.headline} Also open to {roles.slice(1).join(", ")} roles.</span>
    </p>
  );
}

/* ── timeline: the rail fills with signal as you scroll (signature motion) ── */
const roleId = (x) => "role-" + x.org.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const PHONE = "(max-width: 639px)";
function usePhone() {
  const [m, setM] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const q = window.matchMedia(PHONE), on = () => setM(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return m;
}
function Bullets({ items, id }) {
  const phone = usePhone();
  const [open, setOpen] = useState(false);
  const cut = phone && !open && items.length > 3;
  return (
    <>
      <ul className="ticks" id={id}>{(cut ? items.slice(0, 3) : items).map((b, j) => <li key={j}>{b}</li>)}</ul>
      {phone && items.length > 3 && (
        <button className="more" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? "Show less" : `Show ${items.length - 3} more`}
        </button>
      )}
    </>
  );
}

function Timeline() {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const items = [...el.querySelectorAll(".tl-item")];
    if (reduced()) { el.style.setProperty("--tp", 1); setLit(items.length); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), mark = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
      el.style.setProperty("--tp", p.toFixed(4));
      setLit(items.filter((it) => it.getBoundingClientRect().top + 10 < mark).length);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  const n = data.experience.length;
  return (
    <div className="tl" ref={ref}>
      <div className="tl-rail" aria-hidden="true"><i /></div>
      {data.experience.map((x, i) => (
        <article className={`tl-item ${i < lit ? "on" : ""}`} key={x.org} id={roleId(x)} tabIndex={-1}>
          <div className="tl-when"><div className="p">{x.period}</div><div className="l">{x.location}</div></div>
          <div>
            <h3 className="tl-role">{x.role} <span>at</span> {x.org}</h3>
            <p className="tl-sum">{x.summary}</p>
            <Bullets items={x.bullets} id={`${roleId(x)}-bullets`} />
            <ul className="chips" aria-label="Tools">{x.stack.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
          </div>
        </article>
      ))}
      <article className={`tl-item ${n < lit ? "on" : ""}`}>
        <div className="tl-when"><div className="p">Education</div><div className="l">and certification</div></div>
        <div className="edu">
          {data.education.map((e) => (
            <div className="edu-row" key={e.school}>
              <b>{e.degree}</b>
              <div>{e.school}{e.detail ? ` · ${e.detail}` : ""}</div>
              <div className="mono" style={{ color: "var(--ink3)" }}>{e.period}</div>
            </div>
          ))}
          {data.certifications.map((c) => (
            <div className="edu-row" key={c.name}>
              <b><a href={c.url} target="_blank" rel="noopener">{c.name}</a></b>
              <div className="mono" style={{ color: "var(--ink3)" }}>{c.date}</div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}

/* ── project cards ─────────────────────────────────── */
/* Card waveform: a still, noisy trace that resolves to a clean line in about 300ms
   while the card is hovered or focused. Uses the hero's noise function. Reduced motion: clean from the start. */
function MiniWave({ seed, active }) {
  const ref = useRef(null);
  const st = useRef({ p: 0, raf: 0 });
  const shape = useMemo(() => {
    let h = 7; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return { h, a: 1 + (h % 4), b: 3 + ((h >> 4) % 6) };
  }, [seed]);
  const draw = (p) => {
    const c = ref.current; if (!c) return;
    const d = Math.min(2, window.devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight;
    if (!W) return;
    if (c.width !== Math.round(W * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    const ctx = c.getContext("2d");
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = getComputedStyle(c).color; ctx.lineWidth = 1.6; ctx.lineJoin = "round";
    ctx.beginPath();
    const { h, a, b } = shape, n = 64;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const clean = Math.sin(u * a * Math.PI * 2 + h) * 0.24 + Math.sin(u * b * 7) * 0.08;
      const jitter = (noise(i * 0.37 + (h % 97), 3) - 0.5) * 0.6 * (1 - p);
      const y = H * (0.5 + clean + jitter * 0.5);
      i ? ctx.lineTo(u * W, y) : ctx.moveTo(0, y);
    }
    ctx.stroke();
  };
  useEffect(() => {
    const s = st.current;
    if (reduced()) { s.p = 1; draw(1); return; }
    const target = active ? 1 : 0;
    cancelAnimationFrame(s.raf);
    if (!active) { s.p = 0; draw(0); return; }
    const from = s.p, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 300), e = 1 - Math.pow(1 - k, 3);
      s.p = from + (target - from) * e; draw(s.p);
      if (k < 1) s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(s.raf);
  }, [active]);
  useEffect(() => {
    const redraw = () => draw(st.current.p);
    const ro = new ResizeObserver(redraw); ref.current && ro.observe(ref.current);
    const mo = new MutationObserver(redraw); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { ro.disconnect(); mo.disconnect(); };
  }, []);
  return <canvas ref={ref} className="wave" aria-hidden="true" />;
}

function ProjectCard({ p, cls, onOpen }) {
  const [hot, setHot] = useState(false);
  return (
    <a className={`card ${cls}`} href={projectHref(p.id)} onClick={(e) => onOpen(e, p.id)}
      onMouseEnter={() => setHot(true)} onMouseLeave={() => setHot(false)}
      onFocus={(e) => setHot(e.currentTarget.matches(":focus-visible"))} onBlur={() => setHot(false)}>
      <div className="card-top"><span className="card-kind">{p.kind}</span><span className="mono">{p.period}</span></div>
      <MiniWave seed={p.id} active={hot} />
      <h3>{p.name}</h3>
      <p>{p.tagline}</p>
      <div className="card-foot"><span>{p.venue}</span><span className="go" aria-hidden="true">→</span></div>
    </a>
  );
}

/* ModelGuard gate demo: tier 1 thresholds from the project's policy data (ROC-AUC at least 0.85,
   score PSI at most 0.10, approval-rate parity at least 0.80). Starts at the values in its latest gated report (report.json). */
const GATE = [
  { key: "auc", label: "ROC-AUC", short: "ROC-AUC", rule: "performance", min: 0.5, max: 1, step: 0.001, start: 0.887, ok: (x) => x >= 0.85, limit: "at least 0.85" },
  { key: "psi", label: "Drift (score PSI)", short: "score PSI", rule: "drift", min: 0, max: 0.3, step: 0.005, start: 0.02, ok: (x) => x <= 0.1, limit: "at most 0.10" },
  { key: "par", label: "Fairness (approval-rate parity)", short: "parity", rule: "fairness", min: 0.5, max: 1, step: 0.001, start: 0.826, ok: (x) => x >= 0.8, limit: "at least 0.80" },
];
function GateDemo() {
  const [vals, setVals] = useState(() => Object.fromEntries(GATE.map((g) => [g.key, g.start])));
  const fired = GATE.filter((g) => !g.ok(vals[g.key]));
  const fmt = (g, x) => x.toFixed(3);
  return (
    <section className="gate" aria-labelledby="gate-h">
      <h3 id="gate-h">Try the gate</h3>
      <p className="gate-note">Tier 1 thresholds from ModelGuard's policy data. The sliders start at the values in its latest gated report (sentrynet-fraud 1.2.0 on ModelGuard 0.4.0).</p>
      {GATE.map((g) => (
        <div className="gate-row" key={g.key}>
          <label htmlFor={`g-${g.key}`}>{g.label} <span className="mono">{fmt(g, vals[g.key])}</span></label>
          <input id={`g-${g.key}`} type="range" min={g.min} max={g.max} step={g.step} value={vals[g.key]}
            aria-describedby={`g-${g.key}-lim`} aria-valuetext={`${fmt(g, vals[g.key])}, rule: ${g.limit}`}
            onChange={(e) => setVals({ ...vals, [g.key]: Number(e.target.value) })}
            style={{ "--fill": `${((vals[g.key] - g.min) / (g.max - g.min)) * 100}%` }} className={g.ok(vals[g.key]) ? "" : "bad"} />
          <span id={`g-${g.key}-lim`} className="gate-lim">{g.rule} rule: {g.limit}</span>
        </div>
      ))}
      <p className={`gate-out ${fired.length ? "block" : "pass"}`} aria-live="polite">
        <b>{fired.length ? "BLOCK" : "PASS"}</b>
        <span>{fired.length ? `${fired.length > 1 ? "Rules" : "Rule"} fired: ${fired.map((g) => `${g.rule} (${g.short} ${fmt(g, vals[g.key])}, needs ${g.limit})`).join("; ")}` : "Every rule passed."}</span>
      </p>
      <button className="ibtn" onClick={() => setVals(Object.fromEntries(GATE.map((g) => [g.key, g.start])))}>Reset to real values</button>
    </section>
  );
}

function Panel({ p, onClose, onCopyLink }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current && closeRef.current.focus();
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [p.id]);
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title">
        <div className="panel-bar">
          <button className="ibtn" onClick={() => onCopyLink(p)}>Copy link</button>
          <button className="ibtn" ref={closeRef} onClick={onClose} aria-label="Close project">✕</button>
        </div>
        <span className="card-kind">{p.kind}</span>
        <h2 className="disp" id="panel-title">{p.name}</h2>
        <p className="tag">{p.tagline}</p>
        {p.readouts && (
          <dl className="readouts" style={{ marginTop: 24 }}>
            <div><dt>Problem</dt><dd>{p.readouts.problem}</dd></div>
            <div><dt>Approach</dt><dd>{p.readouts.approach}</dd></div>
            <div><dt>Result</dt><dd>{p.readouts.result}</dd></div>
          </dl>
        )}
        <dl className="meta">
          <div><dt>Venue</dt><dd>{p.venue}</dd></div>
          <div><dt>When</dt><dd>{p.period}</dd></div>
        </dl>
        <p style={{ fontSize: 17, margin: 0 }}>{p.summary}</p>
        <h3>What I built</h3>
        <ol>{p.highlights.map((h, i) => <li key={i}>{h}</li>)}</ol>
        {p.id === "modelguard" && <GateDemo />}
        <h3>Stack</h3>
        <ul className="chips" style={{ marginTop: 0 }}>{p.stack.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
        {p.links.length > 0 && (
          <div className="links">{p.links.map((l) => <a key={l.label} className="btn" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}</div>
        )}
      </div>
    </>
  );
}

/* ── skills: static grid; clicking a skill highlights the projects and roles that use it.
   The result renders directly under the block that holds the clicked skill, so it is always next to the click. ── */
const norm = (s) => s.toLowerCase();
const uses = (stack, s) => stack.some((t) => norm(t) === norm(s));
function Skills({ skill, setSkill, onProject }) {
  const cats = Object.entries(data.skills);
  const projectsFor = (s) => data.projects.filter((p) => uses(p.stack, s));
  const rolesFor = (s) => data.experience.filter((x) => uses(x.stack, s));
  const used = (s) => projectsFor(s).length + rolesFor(s).length > 0;
  const projects = skill ? projectsFor(skill) : [];
  const roles = skill ? rolesFor(skill) : [];
  const roleName = (x) => `${x.role} at ${x.org}`;
  const toRole = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  };
  const group = (label, items) => items.length > 0 && (
    <p className="sk-group"><span className="sk-label">{label}</span>{items.map((it, i) => <span key={it.key}>{i ? <span className="sk-dot" aria-hidden="true"> · </span> : null}{it.el}</span>)}</p>
  );
  const result = skill && (
    <div className="sk-result" id="sk-result">
      <p className="sk-head"><b>{skill}</b></p>
      {group("Projects:", projects.map((p) => ({ key: p.id, el: <a href={projectHref(p.id)} onClick={(e) => onProject(e, p.id)}>{p.name}</a> })))}
      {group("Roles:", roles.map((x) => ({ key: roleId(x), el: <a href={`#${roleId(x)}`} onClick={(e) => toRole(e, roleId(x))}>{roleName(x)}</a> })))}
      <p className="sk-actions">
        {projects.length > 0 && (
          <button onClick={() => document.querySelector(".card.hit")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" })}>Show in Work</button>
        )}
        <button onClick={() => setSkill(null)}>Clear</button>
      </p>
    </div>
  );
  const spoken = skill
    ? `${skill}. ${projects.length ? `Projects: ${projects.map((p) => p.name).join("; ")}.` : ""} ${roles.length ? `Roles: ${roles.map(roleName).join("; ")}.` : ""}`
    : "";
  return (
    <>
      <div className="skills">
        {cats.map(([cat, items]) => (
          <div className="sk-cell" key={cat}>
            <section className="sk" aria-labelledby={`sk-${cat}`}>
              <h3 id={`sk-${cat}`}>{cat}</h3>
              <ul>
                {items.map((s) => (
                  <li key={s}>
                    {used(s) ? (
                      <button className="skb" aria-pressed={skill === s} onClick={() => setSkill(skill === s ? null : s)}>{s}</button>
                    ) : (
                      <span className="skb na">{s}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
            {skill && items.includes(skill) && result}
          </div>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{spoken}</p>
      {!skill && <p className="sk-note">Select a skill to see the projects and roles that use it.</p>}
    </>
  );
}

/* ── command menu (desktop bonus) ──────────────────── */
function CommandMenu({ open, setOpen, actions }) {
  const [q, setQ] = useState(""), [i, setI] = useState(0);
  const inp = useRef(null);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => inp.current && inp.current.focus(), 0); } }, [open]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return actions.filter((a) => !s || `${a.label} ${a.hint || ""} ${a.group}`.toLowerCase().includes(s));
  }, [q, actions]);
  if (!open) return null;
  const run = (a) => { setOpen(false); setTimeout(a.run, 0); };
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
    else if (e.key === "Enter" && list[i]) run(list[i]);
    else if (e.key === "Escape") setOpen(false);
  };
  let last = null;
  return (
    <div className="cmdk-wrap" onClick={() => setOpen(false)}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Command menu" onClick={(e) => e.stopPropagation()}>
        <input ref={inp} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={key}
          placeholder="Jump to a project, section or action" aria-label="Search" role="combobox"
          aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={list[i] ? `cmd-${i}` : undefined} />
        <ul className="cmdk-list" id="cmdk-list" role="listbox">
          {list.length === 0 && <li className="cmdk-empty">Nothing matches “{q}”.</li>}
          {list.map((a, n) => {
            const head = a.group !== last ? <li className="cmdk-g" role="presentation">{a.group}</li> : null;
            last = a.group;
            return (
              <React.Fragment key={a.group + a.label}>
                {head}
                <li role="option" id={`cmd-${n}`} aria-selected={n === i}>
                  <button className="cmdk-i" aria-selected={n === i} tabIndex={-1} onMouseEnter={() => setI(n)} onClick={() => run(a)}>
                    {a.label}{a.hint && <small>{a.hint}</small>}
                  </button>
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        <div className="cmdk-foot"><span>↑↓ to move</span><span>↵ to open</span><span>esc to close</span></div>
      </div>
    </div>
  );
}

/* ── mobile menu sheet (replaces Cmd K on phones) ──── */
function Sheet({ open, setOpen, sections, onProject, actions }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current && ref.current.focus();
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [open]);
  if (!open) return null;
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="sheet-top">
        <span className="mark"><i />TV</span>
        <button className="ibtn" ref={ref} onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
      </div>
      <h2>Sections</h2>
      <ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}</ul>
      <h2>Projects</h2>
      <ul>{data.projects.map((p) => <li key={p.id}><a href={projectHref(p.id)} onClick={(e) => { setOpen(false); onProject(e, p.id); }}>{p.name}</a></li>)}</ul>
      <h2>Quick actions</h2>
      <ul>{actions.map((a) => <li key={a.label}><button onClick={() => { setOpen(false); a.run(); }}>{a.label}{a.hint && <small>{a.hint}</small>}</button></li>)}</ul>
    </div>
  );
}

/* ── page ──────────────────────────────────────────── */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [openId, setOpenId] = useState(readRoute);
  const [skill, setSkill] = useState(null);
  const [cmd, setCmd] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState("");
  const pushed = useRef(false);
  const lastCard = useRef(null);

  const say = (m) => { setToast(m); clearTimeout(say.t); say.t = setTimeout(() => setToast(""), 2200); };
  const copy = useCallback((text, ok) => {
    const done = () => say(ok);
    try {
      navigator.clipboard.writeText(text).then(done, () => say(text));
    } catch (e) { say(text); }
  }, []);
  const copyEmail = () => copy(data.email, "Email copied");
  const copyLink = (p) => copy(HASH ? `${location.href.split("#")[0]}#work-${p.id}` : `${data.siteUrl}/work/${p.id}`, "Link copied");
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  const ext = (u) => { const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };

  // routing
  useEffect(() => {
    const sync = () => { pushed.current = false; setOpenId(readRoute()); };
    window.addEventListener(HASH ? "hashchange" : "popstate", sync);
    return () => window.removeEventListener(HASH ? "hashchange" : "popstate", sync);
  }, []);
  const openProject = (e, id) => {
    if (e) { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; e.preventDefault(); lastCard.current = e.currentTarget; }
    if (HASH) { location.hash = `work-${id}`; return; }
    history.pushState({ project: id }, "", `${BASE}work/${id}`);
    pushed.current = true;
    setOpenId(id);
  };
  const closeProject = () => {
    if (HASH) { history.replaceState(null, "", location.pathname + location.search); setOpenId(null); }
    else if (pushed.current) { history.back(); }
    else { history.replaceState(null, "", BASE); setOpenId(null); }
    setTimeout(() => lastCard.current && lastCard.current.focus(), 0);
  };
  const openP = data.projects.find((p) => p.id === openId);
  useEffect(() => {
    document.title = openP ? `${openP.name} | ${data.name}` : `${data.name} | AI/ML Engineer`;
  }, [openP]);

  // keyboard: Cmd/Ctrl K or / opens the menu
  useEffect(() => {
    const k = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((v) => !v); }
      else if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); setCmd(true); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const sections = [["story", "Experience"], ["work", "Work"], ["toolkit", "Toolkit"], ["writing", "Writing"], ["contact", "Contact"]];
  const quick = [
    { group: "Actions", label: "Copy email address", hint: data.email, run: copyEmail },
    { group: "Actions", label: "Open resume (PDF)", run: () => ext(RESUME) },
    { group: "Actions", label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode", run: toggleTheme },
  ];
  const actions = [
    ...data.projects.map((p) => ({ group: "Projects", label: p.name, hint: p.kind, run: () => openProject(null, p.id) })),
    ...sections.map(([id, label]) => ({ group: "Sections", label, run: () => go(id) })),
    ...quick,
    { group: "Links", label: "GitHub", hint: "Tejasvaidya10", run: () => ext(data.github) },
    { group: "Links", label: "LinkedIn", hint: "tejasvaidya1903", run: () => ext(data.linkedin) },
    { group: "Links", label: "Medium", hint: data.medium.handle, run: () => ext(data.medium.url) },
  ];

  // stats, all computed from data.js
  const gpa = data.education[0].gpa;
  const comps = data.projects.filter((p) => /hackathon|challenge/i.test(p.kind)).length;
  const highlighted = (p) => skill && uses(p.stack, skill);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {HASH && <div className="preview-note">Private preview. Project links use #work-… here; the live site will use /work/… paths.</div>}
      <header className="bar">
        <div className="wrap bar-in">
          <a href="#top" className="mark" aria-label="TV, back to top"><i />TV</a>
          <nav className="nav" aria-label="Sections">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <button className="ibtn kbtn" onClick={() => setCmd(true)}>Search <kbd>⌘K</kbd></button>
          <button className="ibtn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
            )}
          </button>
          <button className="ibtn menu-btn" onClick={() => setSheet(true)} aria-label="Open menu" aria-haspopup="dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="name">
          <div className="wrap"><span className="status"><b aria-hidden="true" />{data.status}</span></div>
          <div className="name-row">
            <Scope />
            <div className="wrap"><h1 className="h1 disp" id="name">{data.name}</h1></div>
          </div>
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <RoleLine />
                <p className="bio">{data.bio}</p>
                <div className="cta">
                  <a className="btn pri" href="#work"><span className="dot" aria-hidden="true" />See the work</a>
                  <a className="btn" href={RESUME} target="_blank" rel="noopener">Resume (PDF) ↗</a>
                </div>
              </div>
              <figure className="spec">
                <picture>
                  <source srcSet={asset(data.photo.webp)} type="image/webp" />
                  <img src={asset(data.photo.jpg)} alt={`Portrait of ${data.name}`} width="440" height="550" decoding="async" fetchpriority="high" />
                </picture>
                <dl className="mono">
                  <dt>Based in</dt><dd>{data.location}</dd>
                  <dt>Focus</dt><dd>{data.focus}</dd>
                  <dt>Status</dt><dd>Graduated</dd>
                </dl>
              </figure>
            </div>
            <ul className="stats" aria-label="At a glance">
              <li className="stat"><div className="stat-v">{gpa}</div><div className="stat-l">GPA, M.S. Data Science and Analytics</div></li>
              <li className="stat"><div className="stat-v">{data.projects.length}</div><div className="stat-l">Featured projects</div></li>
              <li className="stat"><div className="stat-v">{comps}</div><div className="stat-l">Hackathons and data challenges</div></li>
              <li className="stat"><div className="stat-v">Graduated</div><div className="stat-l">{data.education[0].degree}, Dec 2026</div></li>
            </ul>
          </div>
        </section>

        <section id="story" className="sec" aria-labelledby="h-story">
          <div className="wrap">
            <div className="sec-head"><h2 className="h2 disp" id="h-story">Experience</h2><p className="sec-note">Clinical ML, multi-agent RAG and evaluation, and applied data science.</p></div>
            <Timeline />
          </div>
        </section>

        <section id="work" className="sec" aria-labelledby="h-work">
          <div className="wrap">
            <div className="sec-head"><h2 className="h2 disp" id="h-work">Selected work</h2><p className="sec-note">Each project has its own link you can share.</p></div>
            <ul className="cards">
              {data.projects.map((p) => (
                <li key={p.id}>
                  <ProjectCard p={p} cls={skill ? (highlighted(p) ? "hit" : "dim") : ""} onOpen={openProject} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="toolkit" className="sec" aria-labelledby="h-toolkit">
          <div className="wrap">
            <div className="sec-head"><h2 className="h2 disp" id="h-toolkit">Toolkit</h2></div>
            <Skills skill={skill} setSkill={setSkill} onProject={openProject} />
          </div>
        </section>

        <section id="writing" className={`sec${data.medium.posts.length < 3 ? " few" : ""}`} aria-labelledby="h-writing">
          <div className="wrap">
            <div className="sec-head"><h2 className="h2 disp" id="h-writing">Writing</h2><p className="sec-note"><a href={data.medium.url} target="_blank" rel="noopener">{data.medium.handle} on Medium ↗</a></p></div>
            <ul className="posts">
              {data.medium.posts.map((p) => (
                <li key={p.url}><a className="post" href={p.url} target="_blank" rel="noopener"><b>{p.title}</b><span>{p.readTime} read</span><span>{p.date} ↗</span></a></li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className={`contact${data.medium.posts.length < 3 ? " few" : ""}`}>
        <div className="wrap">
          <h2 className="h2 disp">Let's build<br />something <em>real.</em></h2>
          <div className="mail">
            <a href={`mailto:${data.email}`}>{data.email}</a>
            <button onClick={copyEmail}>Copy email</button>
          </div>
          <p className="quote">“{data.quote.text}” {data.quote.author}</p>
          <div className="socials">
            <a href={data.github} target="_blank" rel="noopener"><small>GitHub</small>Tejasvaidya10 ↗</a>
            <a href={data.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small>tejasvaidya1903 ↗</a>
            <a href={data.medium.url} target="_blank" rel="noopener"><small>Medium</small>{data.medium.handle} ↗</a>
            <a href={RESUME} target="_blank" rel="noopener"><small>Resume</small>Download PDF ↗</a>
          </div>
          <div className="foot"><span>© 2026 {data.name}</span><span>{data.location}</span></div>
        </div>
      </footer>

      {openP && <Panel p={openP} onClose={closeProject} onCopyLink={copyLink} />}
      <CommandMenu open={cmd} setOpen={setCmd} actions={actions} />
      <Sheet open={sheet} setOpen={setSheet} sections={sections} onProject={openProject} actions={quick} />
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
