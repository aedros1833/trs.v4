import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   TRIANGLE EYE LOGO
───────────────────────────────────────────── */
const TriangleEyeLogo = ({ size = 48 }) => {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 2800 + Math.random() * 1800);
    return () => clearInterval(t);
  }, []);
  const ry = blink ? 0.4 : 6.5;
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <defs>
        <filter id="eg2"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="tg2"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <polygon points="30,2 58,55 2,55" fill="none" stroke="#39ff14" strokeWidth="0.4" opacity="0.15"/>
      <polygon points="30,6 54,52 6,52" fill="#040404" stroke="#39ff14" strokeWidth="1.8" filter="url(#tg2)"/>
      <polygon points="30,13 48,49 12,49" fill="none" stroke="#39ff14" strokeWidth="0.4" opacity="0.2"/>
      <ellipse cx="30" cy="34" rx="8.5" ry={ry} fill="#040404" stroke="#39ff14" strokeWidth="1.4"
        filter="url(#eg2)" style={{ transition: "ry 0.07s ease" }}/>
      {!blink && <circle cx="30" cy="34" r="3.2" fill="#39ff14" filter="url(#eg2)"/>}
      {!blink && <circle cx="30" cy="34" r="1.1" fill="#040404"/>}
      {!blink && <circle cx="31.4" cy="32.8" r="0.7" fill="#fff" opacity="0.65"/>}
      {!blink && [0,51.4,102.8,154.3,205.7,257.1].map((a,i) => {
        const rd = a*Math.PI/180;
        return <line key={i}
          x1={30+Math.cos(rd)*10.5} y1={34+Math.sin(rd)*4.5}
          x2={30+Math.cos(rd)*13.5} y2={34+Math.sin(rd)*5.8}
          stroke="#39ff14" strokeWidth="0.7" opacity="0.4"/>;
      })}
    </svg>
  );
};

/* ─────────────────────────────────────────────
   MILITARY RANKS
───────────────────────────────────────────── */
const RANKS = [
  { id:"field_marshal",      label:"Field Marshal", short:"FM",    color:"#ffd700", level:10 },
  { id:"general",            label:"General",       short:"GEN",   color:"#ffcc33", level:9  },
  { id:"lieutenant_general", label:"Lt. General",   short:"LTGEN", color:"#ffaa22", level:8  },
  { id:"major_general",      label:"Maj. General",  short:"MJGEN", color:"#ee8800", level:7  },
  { id:"brigadier",          label:"Brigadier",     short:"BRIG",  color:"#dd7700", level:6  },
  { id:"colonel",            label:"Colonel",       short:"COL",   color:"#cc5500", level:5  },
  { id:"lieutenant_colonel", label:"Lt. Colonel",   short:"LTCOL", color:"#bb4400", level:4  },
  { id:"major",              label:"Major",         short:"MAJ",   color:"#aa3300", level:3  },
  { id:"captain",            label:"Captain",       short:"CPT",   color:"#992200", level:2  },
  { id:"lieutenant",         label:"Lieutenant",    short:"LT",    color:"#881100", level:1  },
];
const getRank = id => RANKS.find(r => r.id === id) || RANKS[9];

/* ─────────────────────────────────────────────
   RANK AVATAR
───────────────────────────────────────────── */
const RankAvatar = ({ rankId, size = 30 }) => {
  const rk = getRank(rankId);
  const uid = rankId.replace(/_/g,"-");
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" style={{ flexShrink: 0 }}>
      <defs>
        <filter id={`rglow-${uid}`}>
          <feGaussianBlur stdDeviation="1.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <polygon points="22,3 41,39 3,39" fill="#080808" stroke={rk.color} strokeWidth="2" filter={`url(#rglow-${uid})`}/>
      <text x="22" y="30" textAnchor="middle" fill={rk.color} fontSize={rk.short.length > 3 ? "6" : "7"} fontFamily="monospace" fontWeight="900" letterSpacing="0">
        {rk.short.length > 4 ? rk.level : rk.short}
      </text>
    </svg>
  );
};

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const Ic = {
  Search:  ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Trash:   ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>,
  Flag:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
  Pin:     ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Plus:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Edit:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  X:       ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Shield:  ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Clock:   ()=><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Trophy:  ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9H4a2 2 0 01-2-2V5h3M18 9h2a2 2 0 002-2V5h-3"/><path d="M12 17c-3.31 0-6-2.69-6-6V4h12v7c0 3.31-2.69 6-6 6z"/><path d="M12 17v4M8 21h8"/></svg>,
  Book:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  Warn:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Send:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Mail:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Chat:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  News:    ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2V9"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/></svg>,
  Ai:      ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><line x1="12" y1="7" x2="12" y2="11"/><line x1="8" y1="15" x2="8" y2="15" strokeWidth="3"/><line x1="12" y1="15" x2="12" y2="15" strokeWidth="3"/><line x1="16" y1="15" x2="16" y2="15" strokeWidth="3"/></svg>,
  Sparkle: ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 3l.75 2.25L22 6l-2.25.75L19 9l-.75-2.25L16 6l2.25-.75z"/></svg>,
  Msg:     ()=><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>,
};

const G    = "#39ff14";
const R    = "#ff3333";
const B    = "#4fc3f7";
const O    = "#ff8c00";
const GOLD = "#ffd700";
const PUR  = "#c084fc";

const avg = (arr, k) => arr.length ? arr.reduce((s,r) => s+r[k], 0) / arr.length : 0;
const dc  = d => d >= 4 ? R : d >= 3 ? O : G;
const dl  = d => d >= 4.5 ? "BRUTAL" : d >= 3.5 ? "HARD" : d >= 2.5 ? "MODERATE" : "EASY";

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #030303; color: #ddd; font-family: 'Courier New', monospace; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb { background: #39ff1444; border-radius: 2px; }
  @keyframes blink-pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }
  @keyframes fade-up { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  input, textarea, select {
    background: #0d0d0d; border: 1px solid #2a2a2a; color: #ddd;
    font-family: 'Courier New', monospace; font-size: 13px; border-radius: 4px;
    outline: none; width: 100%; padding: 9px 12px; box-sizing: border-box; transition: border-color .2s;
  }
  input:focus, textarea:focus, select:focus { border-color: #39ff14; }
  input::placeholder, textarea::placeholder { color: #444; }
  select option { background: #111; color: #ddd; }
  textarea { resize: vertical; }
  @media (max-width: 700px) {
    .grid-2 { grid-template-columns: 1fr !important; }
    .grid-3 { grid-template-columns: 1fr 1fr !important; }
    .hide-sm { display: none !important; }
    .nav-scroll { overflow-x: auto; flex-wrap: nowrap !important; padding-bottom: 2px; }
    .nav-scroll::-webkit-scrollbar { height: 2px; }
  }
`;

const GlitchText = ({ text }) => {
  const [g, setG] = useState(false);
  useEffect(() => {
    const t = setInterval(() => { setG(true); setTimeout(() => setG(false), 110); }, 3400 + Math.random()*2000);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ filter: g ? "drop-shadow(3px 0 #ff003c) drop-shadow(-3px 0 #00fff9)" : "none", transform: g ? "skewX(-2deg)" : "none", display: "inline-block", transition: "filter .04s" }}>{text}</span>
  );
};

const Bar = ({ v, c }) => (
  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
    <div style={{ flex:1, height:4, background:"#1a1a1a", borderRadius:2, overflow:"hidden" }}>
      <div style={{ width:`${(v/5)*100}%`, height:"100%", background:c, boxShadow:`0 0 6px ${c}88`, borderRadius:2, transition:"width .4s" }}/>
    </div>
    <span style={{ color:c, fontFamily:"monospace", fontSize:12, minWidth:26, fontWeight:700 }}>{v.toFixed(1)}</span>
  </div>
);

const Slider = ({ label, value, onChange, color=G }) => (
  <div style={{ marginBottom:18 }}>
    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
      <span style={{ fontSize:10, color:"#888", letterSpacing:2, textTransform:"uppercase" }}>{label}</span>
      <span style={{ fontSize:12, color, fontFamily:"monospace", fontWeight:700 }}>{value.toFixed(1)}</span>
    </div>
    <input type="range" min="1" max="5" step="0.5" value={value} onChange={e => onChange(parseFloat(e.target.value))}
      style={{ width:"100%", accentColor:color, background:"transparent", border:"none", padding:0 }}/>
    <div style={{ display:"flex", justifyContent:"space-between", marginTop:3 }}>
      <span style={{ fontSize:8, color:"#444" }}>1.0 Easy</span>
      <span style={{ fontSize:8, color:"#444" }}>5.0 Max</span>
    </div>
  </div>
);

const TIPS = [
  { cat:"Finals Strategy", icon:<Ic.Warn/>,   tip:"Professors recycle 60-80% of past exam questions. Hunt down every past paper before finals week." },
  { cat:"Office Hours",    icon:<Ic.Book/>,   tip:"Show up once before finals. It changes how they grade — they put a face to the mark." },
  { cat:"Email Protocol",  icon:<Ic.Shield/>, tip:"Always use your student email. Paper trail is your only shield in grade disputes." },
  { cat:"Grade Appeals",   icon:<Ic.Trophy/>, tip:"You have 48hrs after results. Document everything. Most profs fold under formal pressure." },
  { cat:"Group Projects",  icon:<Ic.Pin/>,    tip:"Name your contribution explicitly in every submission. Do not let freeloaders absorb your grade." },
  { cat:"Attendance",      icon:<Ic.Clock/>,  tip:"Some professors count absences silently. Three unexplained absences can mean a hidden penalty." },
];

/* ─────────────────────────────────────────────
   AI PANEL
───────────────────────────────────────────── */
const AIPanel = ({ prof }) => {
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);
  const [error,   setError]   = useState(null);
  const [mode,    setMode]    = useState(null);

  const run = async (m) => {
    setMode(m); setLoading(true); setResult(null); setError(null);
    const ratings = prof.ratings || [];
    const tips    = ratings.filter(r => r.tip).map(r => r.tip);
    const dA = avg(ratings, "difficulty"), tA = avg(ratings, "teaching"), gA = avg(ratings, "grading");
    const profInfo = `Professor: ${prof.name}\nUniversity: ${prof.university}\nCourse: ${prof.course}\nDifficulty: ${dA.toFixed(1)}/5\nTeaching: ${tA.toFixed(1)}/5\nGrading: ${gA.toFixed(1)}/5\nRatings count: ${ratings.length}\nStudent tips: ${tips.join(" | ") || "None"}`;
    const configs = {
      summary: { sys:`You are an analyst for TheRealSyllabus, an anonymous UAE university professor rating platform. Write a direct, honest survival summary for a student about to take this professor's course. Plain text only — no markdown, no bullet symbols, no asterisks. Short paragraphs. Max 180 words.`, usr:`${profInfo}\n\nWrite a survival summary.` },
      tips:    { sys:`You are a tactical academic advisor for UAE university students. Generate sharp, specific numbered study tips based on the professor data. Plain text only — no markdown, no asterisks. Format exactly like: "1. Do this. 2. Do that." Max 5 tips, max 160 words.`, usr:`${profInfo}\n\nGenerate 5 tactical study tips.` },
      flag:    { sys:`You are a content moderation AI for an anonymous professor rating platform. Detect suspicious, fake, or malicious reviews. Respond ONLY with valid JSON: {"suspicious":true/false,"confidence":"low/medium/high","reason":"one sentence","flaggedTips":["tip text or empty array"]}`, usr:`Professor: ${prof.name}\nTotal ratings: ${ratings.length}\nAll tips: ${JSON.stringify(tips)}\nDifficulty scores: ${ratings.map(r=>r.difficulty).join(", ")}\nTeaching scores: ${ratings.map(r=>r.teaching).join(", ")}\nGrading scores: ${ratings.map(r=>r.grading).join(", ")}\n\nAnalyze for suspicious patterns.` },
    };
    try {
      const res = await fetch("/api/ai", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ mode:m, system:configs[m].sys, userMessage:configs[m].usr }) });
      const data = await res.json();
      if (!res.ok) setError(data.error || "AI error.");
      else if (data.type === "flag") setResult({ type:"flag", data:data.data });
      else setResult({ type:"text", text:data.text });
    } catch { setError("AI signal lost. Check connection."); }
    setLoading(false);
  };

  const has = (prof.ratings||[]).length > 0;
  const bS = (m) => ({ padding:"7px 12px", background:mode===m&&result?`${PUR}22`:"transparent", color:!has?"#3a3a3a":mode===m&&result?PUR:"#aaa", border:`1px solid ${!has?"#222":mode===m&&result?PUR:"#333"}`, borderRadius:3, cursor:has?"pointer":"not-allowed", fontSize:10, fontFamily:"monospace", fontWeight:700, letterSpacing:1, textTransform:"uppercase", display:"flex", alignItems:"center", gap:5, transition:"all .15s" });

  return (
    <div style={{ marginTop:22, borderTop:"1px solid #1e1e1e", paddingTop:18 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:13 }}>
        <div style={{ width:6, height:6, borderRadius:"50%", background:PUR, boxShadow:`0 0 9px ${PUR}` }}/>
        <span style={{ fontSize:10, color:PUR, letterSpacing:4, textTransform:"uppercase", fontWeight:700 }}>AI Analysis</span>
        <span style={{ fontSize:9, color:"#444" }}>// powered by claude</span>
      </div>
      <div style={{ display:"flex", gap:7, marginBottom:13, flexWrap:"wrap" }}>
        {[["summary","Survival Brief",<Ic.Sparkle/>],["tips","Study Intel",<Ic.Book/>],["flag","Scan Reviews",<Ic.Flag/>]].map(([m,label,icon]) => (
          <button key={m} disabled={loading||!has} onClick={() => run(m)} style={bS(m)}>{icon}{label}</button>
        ))}
      </div>
      {!has && <div style={{ fontSize:11, color:"#555", padding:"11px 14px", background:"#0d0d0d", borderRadius:4, border:"1px solid #1e1e1e" }}>No ratings yet — AI analysis unlocks once students submit reviews.</div>}
      {loading && <div style={{ padding:"14px 16px", background:"#0d0d0d", border:`1px solid ${PUR}33`, borderRadius:4, display:"flex", alignItems:"center", gap:10 }}><div style={{ width:8, height:8, borderRadius:"50%", background:PUR, animation:"blink-pulse 1s infinite" }}/><span style={{ fontSize:11, color:PUR, letterSpacing:2, fontFamily:"monospace" }}>{mode==="summary"?"ANALYZING...":mode==="tips"?"GENERATING INTEL...":"SCANNING REVIEWS..."}</span></div>}
      {error && <div style={{ padding:"11px 14px", background:"#100505", border:`1px solid ${R}44`, borderRadius:4, fontSize:11, color:R }}>{error}</div>}
      {result?.type==="text" && (
        <div style={{ padding:"16px 18px", background:"#0d0d0d", border:`1px solid ${PUR}33`, borderLeft:`3px solid ${PUR}`, borderRadius:4, animation:"fade-up .3s ease" }}>
          <div style={{ fontSize:9, color:PUR, letterSpacing:4, textTransform:"uppercase", marginBottom:11, display:"flex", alignItems:"center", gap:5, fontWeight:700 }}><Ic.Sparkle/>{mode==="summary"?"Survival Summary":"Study Intel"}</div>
          <div style={{ fontSize:12, color:"#ccc", lineHeight:1.95, whiteSpace:"pre-wrap" }}>{result.text}</div>
        </div>
      )}
      {result?.type==="flag" && (
        <div style={{ padding:"16px 18px", background:result.data.suspicious?"#110800":"#060d06", border:`1px solid ${result.data.suspicious?O+"55":G+"33"}`, borderLeft:`3px solid ${result.data.suspicious?O:G}`, borderRadius:4, animation:"fade-up .3s ease" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10, flexWrap:"wrap", gap:8 }}>
            <span style={{ fontSize:9, color:result.data.suspicious?O:G, letterSpacing:3, fontWeight:700, textTransform:"uppercase", display:"flex", alignItems:"center", gap:5 }}><Ic.Flag/>Scan Complete</span>
            <span style={{ fontSize:9, padding:"3px 9px", background:(result.data.suspicious?O:G)+"18", border:`1px solid ${result.data.suspicious?O:G}44`, borderRadius:2, color:result.data.suspicious?O:G, fontWeight:700, letterSpacing:2 }}>{result.data.suspicious?"SUSPICIOUS":"CLEAN"} · {(result.data.confidence||"low").toUpperCase()}</span>
          </div>
          <div style={{ fontSize:12, color:"#bbb", lineHeight:1.7, marginBottom:result.data.flaggedTips?.length>0?12:0 }}>{result.data.reason}</div>
          {result.data.flaggedTips?.length > 0 && <div>
            <div style={{ fontSize:9, color:O, letterSpacing:3, marginBottom:7, textTransform:"uppercase", fontWeight:700 }}>Flagged Reviews</div>
            {result.data.flaggedTips.map((tip,i) => <div key={i} style={{ fontSize:11, color:"#888", padding:"7px 11px", background:"#110800", borderLeft:`2px solid ${O}66`, borderRadius:2, marginBottom:5, lineHeight:1.6 }}>{tip}</div>)}
          </div>}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [tab,setTab]         = useState("browse");
  const [profs,setProfs]     = useState([]);
  const [staff,setStaff]     = useState([]);
  const [msgs,setMsgs]       = useState([]);
  const [news,setNews]       = useState([]);
  const [dbReady,setDbReady] = useState(false);
  const [dbError,setDbError] = useState(null);
  const [me,setMe]                   = useState(null);
  const [showLogin,setShowLogin]     = useState(false);
  const [loginForm,setLoginForm]     = useState({ username:"", password:"" });
  const [loginErr,setLoginErr]       = useState("");
  const [search,setSearch]   = useState("");
  const [selProf,setSelProf] = useState(null);
  const [hov,setHov]         = useState(null);
  const [showRate,setShowRate]   = useState(false);
  const [rateDone,setRateDone]   = useState(false);
  const [rf,setRf]               = useState({ profId:"", profName:"", university:"", dept:"", course:"", difficulty:3, teaching:3, grading:3, tip:"" });
  const [rfErr,setRfErr]         = useState({});
  const [aTab,setATab]     = useState("professors");
  const [editP,setEditP]   = useState(null);
  const [newP,setNewP]     = useState({ name:"", university:"", dept:"", course:"" });
  const [showNP,setShowNP] = useState(false);
  const [newS,setNewS]     = useState({ username:"", rank:"lieutenant", password:"" });
  const [showNS,setShowNS] = useState(false);
  const [chatMsg,setChatMsg] = useState("");
  const chatEnd = useRef(null);
  const [cf,setCf]                       = useState({ name:"", email:"", subject:"", message:"" });
  const [contactDone,setContactDone]     = useState(false);
  const [newPost,setNewPost]             = useState({ title:"", body:"" });
  const [showNewPost,setShowNewPost]     = useState(false);
  const [expanded,setExpanded]           = useState(null);
  const [cForms,setCForms]               = useState({});
  const [scanY,setScanY]                 = useState(0);

  useEffect(() => { const id=setInterval(()=>setScanY(y=>(y+0.28)%100),16); return ()=>clearInterval(id); },[]);
  useEffect(() => { if(tab==="counsel") chatEnd.current?.scrollIntoView({behavior:"smooth"}); },[msgs,tab]);
  useEffect(() => {
    (async()=>{
      try {
        const [pr,st,nw] = await Promise.all([fetch("/api/db/professors").then(r=>r.json()),fetch("/api/db/staff").then(r=>r.json()),fetch("/api/db/news").then(r=>r.json())]);
        if(!pr.error) setProfs(pr); if(!st.error) setStaff(st); if(!nw.error) setNews(nw);
        setDbReady(true);
      } catch { setDbError("Database connection failed."); setDbReady(true); }
    })();
  },[]);

  const isFM=me?.rank==="field_marshal", isStaff=!!me, myRank=me?getRank(me.rank):null;

  useEffect(()=>{ if(tab==="counsel"&&isStaff) fetch("/api/db/counsel").then(r=>r.json()).then(d=>{if(!d.error)setMsgs(d);}); },[tab,isStaff]);

  const clkCount=useRef(0), clkTimer=useRef(null);
  const handleLogoClick=()=>{ clkCount.current++; clearTimeout(clkTimer.current); clkTimer.current=setTimeout(()=>{clkCount.current=0;},900); if(clkCount.current>=3){setShowLogin(true);clkCount.current=0;} };

  const comp=profs.map(p=>({...p, difficulty:p.ratings.length?avg(p.ratings,"difficulty"):0, teaching:p.ratings.length?avg(p.ratings,"teaching"):0, grading:p.ratings.length?avg(p.ratings,"grading"):0}));
  const filtered=comp.filter(p=>[p.name,p.dept,p.university,p.course].some(f=>f.toLowerCase().includes(search.toLowerCase()))).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0));
  const boards={ brutal:[...comp].sort((a,b)=>b.difficulty-a.difficulty).slice(0,3), easiest:[...comp].sort((a,b)=>a.difficulty-b.difficulty).slice(0,3), best:[...comp].sort((a,b)=>b.teaching-a.teaching).slice(0,3), fair:[...comp].sort((a,b)=>b.grading-a.grading).slice(0,3) };

  const doLogin=async()=>{ setLoginErr("AUTHENTICATING..."); try{ const res=await fetch("/api/db/staff",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"login",username:loginForm.username,password:loginForm.password})}); const data=await res.json(); if(!res.ok) setLoginErr(data.error||"INVALID CREDENTIALS"); else{setMe(data);setShowLogin(false);setLoginForm({username:"",password:""});setLoginErr("");setTab("counsel");} }catch{setLoginErr("Connection error.");} };
  const doLogout=()=>{setMe(null);setTab("browse");};

  const validateRating=()=>{ const e={}; if(!rf.profId&&!rf.profName) e.profName="Professor name is required"; if(!rf.profId&&!rf.course) e.course="Course code is required"; if(!rf.profId&&!rf.university) e.university="University is required"; setRfErr(e); return Object.keys(e).length===0; };
  const submitRating=async()=>{ if(!validateRating()) return; try{ let profId=rf.profId; if(!profId){const pr=await fetch("/api/db/professors",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:rf.profName,university:rf.university,dept:rf.dept,course:rf.course})}); const prof=await pr.json(); if(pr.ok){profId=prof.id;setProfs(prev=>[...prev,prof]);}else return;} const rr=await fetch("/api/db/ratings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({professor_id:profId,difficulty:rf.difficulty,teaching:rf.teaching,grading:rf.grading,tip:rf.tip})}); const nr=await rr.json(); if(rr.ok){setProfs(prev=>prev.map(p=>p.id===profId?{...p,ratings:[...p.ratings,nr]}:p));setRateDone(true);setTimeout(()=>{setRateDone(false);setShowRate(false);setRf({profId:"",profName:"",university:"",dept:"",course:"",difficulty:3,teaching:3,grading:3,tip:""});setRfErr({});},2400);} }catch(e){console.error(e);} };

  const delRating  =async(pid,rid)=>{ await fetch("/api/db/ratings",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:rid})}); setProfs(prev=>prev.map(p=>p.id===pid?{...p,ratings:p.ratings.filter(r=>r.id!==rid)}:p)); };
  const delProf    =async(pid)    =>{ await fetch("/api/db/professors",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:pid})}); setProfs(prev=>prev.filter(p=>p.id!==pid)); if(selProf?.id===pid)setSelProf(null); };
  const togglePin  =async(pid)    =>{ const p=profs.find(x=>x.id===pid);if(!p)return; await fetch("/api/db/professors",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:pid,pinned:!p.pinned})}); setProfs(prev=>prev.map(x=>x.id===pid?{...x,pinned:!x.pinned}:x)); };
  const toggleFlag =async(pid)    =>{ const p=profs.find(x=>x.id===pid);if(!p)return; await fetch("/api/db/professors",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:pid,flagged:!p.flagged})}); setProfs(prev=>prev.map(x=>x.id===pid?{...x,flagged:!x.flagged}:x)); };
  const saveEdit   =async()       =>{ await fetch("/api/db/professors",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(editP)}); setProfs(prev=>prev.map(p=>p.id===editP.id?{...p,...editP}:p)); setEditP(null); };
  const addProf    =async()       =>{ if(!newP.name||!newP.university||!newP.course)return; const r=await fetch("/api/db/professors",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(newP)}); const p=await r.json(); if(r.ok){setProfs(prev=>[...prev,p]);setNewP({name:"",university:"",dept:"",course:""});setShowNP(false);} };
  const addStaff   =async()       =>{ if(!newS.username||!newS.password)return; const r=await fetch("/api/db/staff",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"add",...newS})}); const s=await r.json(); if(r.ok){setStaff(prev=>[...prev,s]);setNewS({username:"",rank:"lieutenant",password:""});setShowNS(false);} };
  const delStaff   =async(id)     =>{ await fetch("/api/db/staff",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})}); setStaff(prev=>prev.filter(s=>s.id!==id)); };
  const sendMsg    =async()       =>{ if(!chatMsg.trim()||!me)return; const r=await fetch("/api/db/counsel",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({author_id:me.id,author_username:me.username,author_rank:me.rank,text:chatMsg.trim()})}); const m=await r.json(); if(r.ok)setMsgs(prev=>[...prev,m]); setChatMsg(""); };
  const sendContact=()            =>{ if(!cf.name||!cf.message)return; setContactDone(true); setTimeout(()=>{setContactDone(false);setCf({name:"",email:"",subject:"",message:""});},3000); };
  const publishPost=async()       =>{ if(!newPost.title.trim()||!newPost.body.trim())return; const r=await fetch("/api/db/news",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"post",title:newPost.title,content:newPost.body})}); const p=await r.json(); if(r.ok){setNews(prev=>[p,...prev]);setNewPost({title:"",body:""});setShowNewPost(false);} };
  const deletePost =async(pid)    =>{ await fetch("/api/db/news",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"post",id:pid})}); setNews(prev=>prev.filter(p=>p.id!==pid)); };
  const deleteComment=async(pid,cid)=>{ await fetch("/api/db/news",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"comment",id:cid})}); setNews(prev=>prev.map(p=>p.id===pid?{...p,comments:p.comments.filter(c=>c.id!==cid)}:p)); };
  const getCF=(pid)=>cForms[pid]||{name:"",university:"",status:"",text:""};
  const setCF=(pid,field,val)=>setCForms(prev=>({...prev,[pid]:{...getCF(pid),[field]:val}}));
  const submitComment=async(pid)=>{ const f=getCF(pid); if(!f.name.trim()||!f.university.trim()||!f.text.trim())return; const r=await fetch("/api/db/news",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"comment",post_id:pid,name:f.name,university:f.university,status:f.status,text:f.text})}); const c=await r.json(); if(r.ok){setNews(prev=>prev.map(p=>p.id===pid?{...p,comments:[...p.comments,c]}:p));setCForms(prev=>({...prev,[pid]:{name:"",university:"",status:"",text:""}}));} };

  const navBtn  =(active,color=G)=>({padding:"6px 11px",background:active?`${color}18`:"transparent",color:active?color:"#888",border:`1px solid ${active?color:"#282828"}`,borderRadius:3,cursor:"pointer",fontSize:10,fontFamily:"monospace",fontWeight:700,letterSpacing:2,textTransform:"uppercase",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",transition:"all .12s"});
  const Inp     =(err)           =>({marginBottom:err?4:12,borderColor:err?R:undefined});
  const Label   ={fontSize:10,color:G,letterSpacing:3,textTransform:"uppercase",marginBottom:5,display:"block",fontWeight:700};
  const ErrMsg  ={fontSize:9,color:R,letterSpacing:1,marginBottom:10,display:"block"};
  const SH      =(color=G)       =>({fontSize:10,color,letterSpacing:5,textTransform:"uppercase",marginBottom:20,display:"flex",alignItems:"center",gap:9,fontWeight:700});
  const Dot     =(color=G)       =>({width:6,height:6,borderRadius:"50%",background:color,boxShadow:`0 0 9px ${color}`,flexShrink:0});
  const Badge   =(color)         =>({display:"inline-flex",alignItems:"center",gap:4,padding:"3px 8px",background:color+"16",border:`1px solid ${color}44`,borderRadius:2,fontSize:9,color,letterSpacing:2,fontWeight:700});
  const OVL     ={position:"fixed",inset:0,background:"rgba(0,0,0,0.96)",zIndex:600,display:"flex",alignItems:"center",justifyContent:"center",padding:16};
  const MBox    =(maxW=520,tc=G) =>({background:"#090909",border:"1px solid #252525",borderTop:`2px solid ${tc}`,borderRadius:6,padding:"24px 28px",width:"100%",maxWidth:maxW,maxHeight:"92vh",overflowY:"auto",boxShadow:`0 0 60px ${tc}0f`,animation:"fade-up .25s ease"});
  const IBtn    =(color="#666")  =>({background:"none",border:`1px solid ${color}33`,color,padding:"5px 8px",borderRadius:3,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:5,fontSize:10,fontFamily:"monospace",fontWeight:700,transition:"all .12s"});
  const CBtn    ={background:"none",border:"1px solid #2a2a2a",color:"#666",width:30,height:30,borderRadius:4,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0};

  return (
    <div style={{minHeight:"100vh",background:"#030303",color:"#ddd",fontFamily:"'Courier New',monospace",overflowX:"hidden"}}>
      <style>{CSS}</style>
      {!dbReady&&<div style={{position:"fixed",top:0,left:0,right:0,zIndex:9999,background:"#070707",borderBottom:"1px solid #39ff1433",padding:"10px 20px",display:"flex",alignItems:"center",gap:10}}><div style={{width:7,height:7,borderRadius:"50%",background:G,animation:"blink-pulse 1s infinite"}}/><span style={{fontSize:10,color:G,letterSpacing:3,fontFamily:"monospace"}}>CONNECTING TO DATABASE...</span></div>}
      {dbError&&<div style={{position:"fixed",top:0,left:0,right:0,zIndex:9999,background:"#100505",borderBottom:"1px solid #ff333333",padding:"8px 20px"}}><span style={{fontSize:10,color:"#ff3333",letterSpacing:2,fontFamily:"monospace"}}>⚠ {dbError}</span></div>}
      <div style={{position:"fixed",inset:0,background:`linear-gradient(transparent ${scanY}%, rgba(57,255,20,0.012) ${scanY+0.2}%, transparent ${scanY+0.4}%)`,pointerEvents:"none",zIndex:1000}}/>
      <div style={{position:"fixed",inset:0,background:"radial-gradient(ellipse at 50% 20%, transparent 30%, rgba(0,0,0,0.7) 100%)",pointerEvents:"none",zIndex:999}}/>

      <header style={{position:"sticky",top:0,zIndex:300,background:"rgba(3,3,3,0.99)",borderBottom:"1px solid #1e1e1e",padding:"10px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:11,cursor:"pointer",userSelect:"none",flexShrink:0}} onClick={handleLogoClick} title="Triple-click for staff login">
          <TriangleEyeLogo size={44}/>
          <div>
            <div style={{fontSize:16,fontWeight:900,color:G,textShadow:`0 0 18px ${G}55`,lineHeight:1}}><GlitchText text="TheRealSyllabus"/></div>
            <div style={{fontSize:8,color:"#444",letterSpacing:4,textTransform:"uppercase",marginTop:3}}>anonymous · unfiltered · uae</div>
          </div>
        </div>
        <nav className="nav-scroll" style={{display:"flex",gap:3,alignItems:"center",flexWrap:"wrap"}}>
          {[["browse","browse",<Ic.Search/>],["leaderboard","ranks",<Ic.Trophy/>],["tips","survival",<Ic.Book/>],["news","news",<Ic.News/>],["contact","contact",<Ic.Mail/>]].map(([id,label,icon])=>(
            <button key={id} style={navBtn(tab===id)} onClick={()=>setTab(id)}>{icon}{label}</button>
          ))}
          {isStaff&&<><div style={{width:1,height:18,background:"#252525",margin:"0 3px"}}/><button style={navBtn(tab==="counsel",GOLD)} onClick={()=>setTab("counsel")}><Ic.Chat/><span style={{color:GOLD}}>counsel</span></button>{isFM&&<button style={navBtn(tab==="admin",R)} onClick={()=>setTab("admin")}><Ic.Shield/><span style={{color:R}}>admin</span></button>}</>}
          <div style={{width:1,height:18,background:"#252525",margin:"0 3px"}}/>
          {isStaff?(<div style={{display:"flex",alignItems:"center",gap:6}}><span style={{padding:"3px 8px",background:myRank.color+"18",border:`1px solid ${myRank.color}44`,borderRadius:2,fontSize:9,color:myRank.color,fontWeight:700,letterSpacing:1}}>{myRank.short}</span><button style={navBtn(false,"#555")} onClick={doLogout}>exit</button></div>):(<button style={navBtn(false,"#444")} onClick={()=>setShowLogin(true)} title="Staff login"><Ic.Shield/></button>)}
          <button style={{padding:"6px 13px",background:G,color:"#030303",border:"none",borderRadius:3,cursor:"pointer",fontSize:10,fontFamily:"monospace",fontWeight:900,letterSpacing:2,textTransform:"uppercase",display:"flex",alignItems:"center",gap:5}} onClick={()=>setShowRate(true)}><Ic.Plus/>Rate</button>
        </nav>
      </header>

      <main style={{maxWidth:980,margin:"0 auto",padding:"28px 20px"}}>

        {/* BROWSE */}
        {tab==="browse"&&(
          <div>
            <div style={SH()}><div style={Dot()}/>Professor Database<span style={{color:"#666",fontWeight:400}}>{filtered.length} indexed</span></div>
            <div style={{position:"relative",marginBottom:20}}><span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"#555",pointerEvents:"none"}}><Ic.Search/></span><input style={{paddingLeft:34,marginBottom:0}} placeholder="> search name, dept, university, course code..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
            {filtered.length===0&&<div style={{textAlign:"center",padding:"60px 0",border:"1px dashed #1e1e1e",borderRadius:6}}><div style={{fontSize:11,color:G,letterSpacing:3,marginBottom:8}}>— DATABASE EMPTY —</div><div style={{fontSize:10,color:"#666"}}>Be the first to submit a rating.</div></div>}
            {filtered.map(p=>(
              <div key={p.id} style={{background:"#080808",border:`1px solid ${p.flagged?O+"55":hov===p.id?G+"44":"#222"}`,borderLeft:`3px solid ${p.pinned?G:p.flagged?O:"#222"}`,borderRadius:5,padding:"16px 18px",cursor:"pointer",transition:"all .12s",marginBottom:8,animation:"fade-up .2s ease"}} onMouseEnter={()=>setHov(p.id)} onMouseLeave={()=>setHov(null)} onClick={()=>setSelProf(p)}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,gap:12}}>
                  <div style={{minWidth:0}}>
                    <div style={{display:"flex",gap:6,marginBottom:6,flexWrap:"wrap"}}>{p.pinned&&<span style={Badge(G)}><Ic.Pin/>pinned</span>}{p.flagged&&<span style={Badge(O)}><Ic.Flag/>flagged</span>}</div>
                    <div style={{fontSize:15,fontWeight:700,color:"#eee",marginBottom:4}}>{p.name}</div>
                    <div style={{fontSize:10,color:"#aaa"}}>{p.university} <span style={{color:"#444"}}>·</span> {p.dept} <span style={{color:"#444"}}>·</span> <span style={{color:G,fontWeight:700}}>{p.course}</span></div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5,flexShrink:0}}><span style={Badge(dc(p.difficulty))}>{dl(p.difficulty)}</span><span style={{fontSize:9,color:"#777"}}>{p.ratings.length} rating{p.ratings.length!==1?"s":""}</span><span style={{fontSize:8,color:PUR,display:"flex",alignItems:"center",gap:3}}><Ic.Ai/>AI</span></div>
                </div>
                <div className="grid-3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                  {[["Difficulty",p.difficulty,dc(p.difficulty)],["Teaching",p.teaching,G],["Grading",p.grading,B]].map(([l,v,c])=>(
                    <div key={l}><div style={{fontSize:8,color:c,letterSpacing:3,marginBottom:4,textTransform:"uppercase",fontWeight:700}}>{l}</div><Bar v={v} c={c}/></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LEADERBOARD */}
        {tab==="leaderboard"&&(
          <div>
            <div style={SH()}><div style={Dot()}/>Professor Rankings</div>
            {comp.length===0&&<div style={{textAlign:"center",padding:"60px 0",border:"1px dashed #1e1e1e",borderRadius:6,color:G,fontSize:11,letterSpacing:3}}>— NO DATA YET —</div>}
            {comp.length>0&&<div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {[{title:"Most Brutal",icon:<Ic.Warn/>,data:boards.brutal,key:"difficulty",col:R},{title:"Easiest Pass",icon:<Ic.Book/>,data:boards.easiest,key:"difficulty",col:G},{title:"Best Teacher",icon:<Ic.Trophy/>,data:boards.best,key:"teaching",col:GOLD},{title:"Fairest Grader",icon:<Ic.Pin/>,data:boards.fair,key:"grading",col:B}].map(({title,icon,data,key,col})=>(
                <div key={title} style={{background:"#080808",border:"1px solid #222",borderRadius:5,padding:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,color:col,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:14,textTransform:"uppercase"}}>{icon}{title}</div>
                  {data.filter(p=>p.ratings.length>0).map((p,i)=>(
                    <div key={p.id} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 12px",background:i===0?G+"09":"#060606",borderRadius:4,marginBottom:5,border:i===0?`1px solid ${G}22`:"1px solid #141414"}}>
                      <div style={{width:5,height:5,borderRadius:"50%",background:["#ffd700","#aaa","#cd7f32"][i],boxShadow:`0 0 5px ${["#ffd700","#aaa","#cd7f32"][i]}`,flexShrink:0}}/>
                      <div style={{flex:1,minWidth:0}}><div style={{fontSize:12,color:"#eee",fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div><div style={{fontSize:9,color:"#aaa",marginTop:2}}>{p.university} · <span style={{color:G,fontWeight:700}}>{p.course}</span></div></div>
                      <span style={{fontSize:19,fontWeight:900,color:col,fontFamily:"monospace"}}>{p[key].toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>}
          </div>
        )}

        {/* TIPS */}
        {tab==="tips"&&(
          <div>
            <div style={SH()}><div style={Dot()}/>Course Survival Intel</div>
            <div style={{background:"#080808",border:"1px solid #222",borderLeft:`3px solid ${G}`,borderRadius:4,padding:"10px 14px",marginBottom:22,fontSize:10,color:"#aaa",lineHeight:1.8}}><span style={{color:G,fontWeight:700}}>&gt;&gt; </span>Crowdsourced intelligence. No official advice. No sugarcoating.</div>
            <div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:28}}>
              {TIPS.map((t,i)=>(
                <div key={i} style={{background:"#080808",border:"1px solid #222",borderLeft:`3px solid ${G}`,borderRadius:4,padding:"14px 16px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,color:G,fontSize:9,letterSpacing:3,textTransform:"uppercase",marginBottom:9,fontWeight:700}}>{t.icon}{t.cat}</div>
                  <div style={{fontSize:12,color:"#ccc",lineHeight:1.8}}>{t.tip}</div>
                </div>
              ))}
            </div>
            {comp.filter(p=>p.ratings.some(r=>r.tip)).length>0&&<>
              <div style={SH()}><div style={Dot()}/>Professor-Specific Intel</div>
              {comp.filter(p=>p.ratings.some(r=>r.tip)).map(p=>(
                <div key={p.id} style={{background:"#080808",border:"1px solid #222",borderLeft:`3px solid ${G}`,borderRadius:4,padding:"14px 16px",marginBottom:9}}>
                  <div style={{display:"flex",alignItems:"baseline",gap:9,marginBottom:4,flexWrap:"wrap"}}><span style={{fontSize:13,fontWeight:700,color:"#eee"}}>{p.name}</span><span style={{fontSize:10,color:G,fontWeight:700}}>{p.course}</span></div>
                  <div style={{fontSize:9,color:"#888",marginBottom:10}}>{p.university}</div>
                  {p.ratings.filter(r=>r.tip).map((r,i)=>(
                    <div key={r.id} style={{fontSize:11,color:"#bbb",padding:"6px 0",borderTop:i>0?"1px solid #141414":"none",paddingLeft:10,lineHeight:1.75}}><span style={{color:G,marginRight:6,fontWeight:700}}>&rsaquo;</span>{r.tip}</div>
                  ))}
                </div>
              ))}
            </>}
          </div>
        )}

        {/* NEWS */}
        {tab==="news"&&(
          <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:22,flexWrap:"wrap",gap:10}}>
              <div style={SH(B)}><div style={Dot(B)}/><span style={{color:B}}>Command Dispatches</span><span style={{color:"#666",fontWeight:400}}>{news.length} posts</span></div>
              {isFM&&<button style={IBtn(G)} onClick={()=>setShowNewPost(v=>!v)}><Ic.Plus/>Post Dispatch</button>}
            </div>
            {isFM&&showNewPost&&(
              <div style={{background:"#090909",border:"1px solid #2a2a2a",borderLeft:`3px solid ${G}`,borderRadius:5,padding:"20px 22px",marginBottom:22,animation:"fade-up .25s ease"}}>
                <div style={{fontSize:11,color:G,letterSpacing:3,textTransform:"uppercase",marginBottom:16,fontWeight:700}}>New Dispatch</div>
                <label style={Label}>Headline *</label><input style={Inp()} placeholder="Breaking news..." value={newPost.title} onChange={e=>setNewPost({...newPost,title:e.target.value})}/>
                <label style={Label}>Body *</label><textarea style={{minHeight:110}} placeholder="Full dispatch text..." value={newPost.body} onChange={e=>setNewPost({...newPost,body:e.target.value})}/>
                <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:12}}><button style={IBtn()} onClick={()=>setShowNewPost(false)}>Cancel</button><button style={IBtn(G)} onClick={publishPost}><Ic.Send/>Publish</button></div>
              </div>
            )}
            {news.length===0&&<div style={{textAlign:"center",padding:"60px 0",border:"1px dashed #1e1e1e",borderRadius:6,color:B,fontSize:11,letterSpacing:3}}>— NO DISPATCHES YET —</div>}
            {news.map(post=>(
              <div key={post.id} style={{background:"#080808",border:"1px solid #222",borderLeft:`3px solid ${B}`,borderRadius:5,marginBottom:16,overflow:"hidden",animation:"fade-up .2s ease"}}>
                <div style={{padding:"18px 20px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12}}>
                    <RankAvatar rankId="field_marshal" size={32}/>
                    <div><div style={{display:"flex",alignItems:"center",gap:7}}><span style={{fontSize:11,color:GOLD,fontWeight:700,letterSpacing:1}}>Field_Marshal_01</span><span style={{fontSize:9,padding:"1px 6px",background:GOLD+"18",border:`1px solid ${GOLD}44`,borderRadius:2,color:GOLD,fontWeight:700,letterSpacing:2}}>FM</span></div><div style={{fontSize:9,color:"#555",marginTop:2,display:"flex",alignItems:"center",gap:4}}><Ic.Clock/>{(post.created_at||"").slice(0,16).replace("T"," ")}</div></div>
                  </div>
                  <div style={{fontSize:16,fontWeight:700,color:"#eee",marginBottom:8,lineHeight:1.4}}>{post.title}</div>
                  {expanded===post.id?<div style={{fontSize:12,color:"#ccc",lineHeight:1.9,whiteSpace:"pre-wrap",marginBottom:4}}>{post.content}</div>:<div style={{fontSize:12,color:"#aaa",lineHeight:1.7}}>{post.content?.slice(0,160)}{(post.content||"").length>160?"…":""}</div>}
                  <div style={{display:"flex",alignItems:"center",gap:10,marginTop:13,flexWrap:"wrap"}}>
                    <button style={IBtn(B)} onClick={()=>setExpanded(expanded===post.id?null:post.id)}>{expanded===post.id?"Collapse ↑":"Read Full + Comments ↓"}</button>
                    <span style={{fontSize:10,color:"#777",display:"flex",alignItems:"center",gap:4}}><Ic.Msg/>{post.comments.length} comment{post.comments.length!==1?"s":""}</span>
                    {isFM&&<button style={{...IBtn(R),marginLeft:"auto"}} onClick={()=>deletePost(post.id)}><Ic.Trash/>Delete</button>}
                  </div>
                </div>
                {expanded===post.id&&(
                  <div style={{padding:"16px 20px",background:"#060606",borderTop:"1px solid #1a1a1a"}}>
                    <div style={{fontSize:10,color:B,letterSpacing:4,textTransform:"uppercase",marginBottom:16,fontWeight:700}}>Comments ({post.comments.length})</div>
                    {post.comments.length===0&&<div style={{fontSize:11,color:"#555",padding:"12px 14px",background:"#0a0a0a",borderRadius:4,border:"1px solid #1a1a1a",marginBottom:16}}>No comments yet. Be the first.</div>}
                    {post.comments.map(c=>(
                      <div key={c.id} style={{background:"#0a0a0a",border:"1px solid #1e1e1e",borderRadius:4,padding:"12px 14px",marginBottom:9,animation:"fade-up .2s ease"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7,gap:8}}>
                          <div><span style={{fontSize:12,color:"#eee",fontWeight:700}}>{c.name}</span><span style={{fontSize:10,color:G,fontWeight:700,marginLeft:9}}>{c.university}</span>{c.status&&<span style={{fontSize:9,color:"#888",marginLeft:7}}>· {c.status}</span>}</div>
                          <div style={{display:"flex",alignItems:"center",gap:7,flexShrink:0}}><span style={{fontSize:9,color:"#555",display:"flex",alignItems:"center",gap:3}}><Ic.Clock/>{(c.created_at||"").slice(0,16).replace("T"," ")}</span>{isFM&&<button style={IBtn(R)} onClick={()=>deleteComment(post.id,c.id)}><Ic.Trash/></button>}</div>
                        </div>
                        <div style={{fontSize:12,color:"#ccc",lineHeight:1.75}}>{c.text}</div>
                      </div>
                    ))}
                    <div style={{background:"#0d0d0d",border:"1px solid #252525",borderTop:`2px solid ${G}`,borderRadius:4,padding:"16px 18px",marginTop:14}}>
                      <div style={{fontSize:10,color:G,letterSpacing:3,textTransform:"uppercase",marginBottom:14,fontWeight:700}}>Leave a Comment</div>
                      <div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                        <div><label style={Label}>Name * <span style={{color:"#555",fontSize:8}}>(alias ok)</span></label><input placeholder="Your name or alias" value={getCF(post.id).name} onChange={e=>setCF(post.id,"name",e.target.value)}/></div>
                        <div><label style={Label}>University *</label><input placeholder="NYU Abu Dhabi / UAEU / AUS..." value={getCF(post.id).university} onChange={e=>setCF(post.id,"university",e.target.value)}/></div>
                      </div>
                      <label style={{...Label,marginTop:4}}>Status <span style={{color:"#555",fontSize:8}}>(optional)</span></label>
                      <input placeholder="e.g. 3rd Year · CS · Alumni..." value={getCF(post.id).status} onChange={e=>setCF(post.id,"status",e.target.value)}/>
                      <label style={{...Label,marginTop:4}}>Comment *</label>
                      <textarea style={{minHeight:72,marginBottom:12}} placeholder="Your thoughts..." value={getCF(post.id).text} onChange={e=>setCF(post.id,"text",e.target.value)}/>
                      <button style={{width:"100%",padding:"11px",background:B,color:"#030303",border:"none",borderRadius:3,cursor:"pointer",fontSize:10,fontFamily:"monospace",fontWeight:900,letterSpacing:3,textTransform:"uppercase"}} onClick={()=>submitComment(post.id)}>Post Comment &rsaquo;</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* CONTACT */}
        {tab==="contact"&&(
          <div style={{maxWidth:540,margin:"0 auto"}}>
            <div style={SH()}><div style={Dot()}/>Contact Command</div>
            <div style={{background:"#080808",border:"1px solid #222",borderLeft:`3px solid ${G}`,borderRadius:4,padding:"14px 16px",marginBottom:22}}>
              <div style={{fontSize:10,color:G,letterSpacing:3,marginBottom:6,textTransform:"uppercase",fontWeight:700}}>Direct Channel</div>
              <a href="mailto:user2244000@proton.me" style={{color:G,fontSize:14,fontFamily:"monospace",textDecoration:"none",display:"flex",alignItems:"center",gap:7,fontWeight:700}}><Ic.Mail/>user2244000@proton.me</a>
              <div style={{fontSize:10,color:"#888",marginTop:6}}>Encrypted ProtonMail. Confidential. Response within 48hrs.</div>
            </div>
            {contactDone?(<div style={{textAlign:"center",padding:"40px 0",border:"1px solid #1e1e1e",borderRadius:5}}><div style={{fontSize:26,color:G,fontFamily:"monospace",fontWeight:900,marginBottom:12,letterSpacing:4}}>[ SENT ]</div><div style={{fontSize:11,color:G,letterSpacing:2}}>MESSAGE TRANSMITTED TO COMMAND</div></div>):(
              <div style={{background:"#080808",border:"1px solid #222",borderRadius:5,padding:"22px 24px"}}>
                <div style={{fontSize:10,color:"#aaa",marginBottom:20,lineHeight:1.8}}><span style={{color:G,fontWeight:700}}>//</span> Report abuse, flag professors, or request additions.</div>
                <label style={Label}>Your Name</label><input placeholder="Anonymous or real — your choice" value={cf.name} onChange={e=>setCf({...cf,name:e.target.value})}/>
                <label style={{...Label,marginTop:4}}>Email <span style={{color:"#555"}}>(optional)</span></label><input placeholder="For a reply" value={cf.email} onChange={e=>setCf({...cf,email:e.target.value})}/>
                <label style={{...Label,marginTop:4}}>Subject</label><input placeholder="Professor report / abuse / suggestion..." value={cf.subject} onChange={e=>setCf({...cf,subject:e.target.value})}/>
                <label style={{...Label,marginTop:4}}>Message *</label><textarea style={{minHeight:88,marginBottom:14}} placeholder="Speak freely. This is a secure channel." value={cf.message} onChange={e=>setCf({...cf,message:e.target.value})}/>
                <button style={{width:"100%",padding:"11px",background:G,color:"#030303",border:"none",borderRadius:3,cursor:"pointer",fontSize:10,fontFamily:"monospace",fontWeight:900,letterSpacing:3,textTransform:"uppercase"}} onClick={sendContact}>Transmit &rsaquo;</button>
              </div>
            )}
          </div>
        )}

        {/* COUNSEL */}
        {tab==="counsel"&&isStaff&&(
          <div>
            <div style={SH(GOLD)}><div style={Dot(GOLD)}/><span style={{color:GOLD}}>Private Counsel</span><span style={{color:"#666",fontWeight:400}}>// {staff.length} officers</span></div>
            <div style={{background:"#080808",border:"1px solid #222",borderRadius:4,padding:"13px 16px",marginBottom:18}}>
              <div style={{fontSize:9,color:GOLD,letterSpacing:4,textTransform:"uppercase",marginBottom:12,fontWeight:700}}>Command Roster</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>{staff.map(s=>{const r=getRank(s.rank);return(<div key={s.id} style={{display:"flex",alignItems:"center",gap:7,padding:"5px 11px",background:r.color+"0f",border:`1px solid ${r.color}2a`,borderRadius:3}}><RankAvatar rankId={s.rank} size={20}/><span style={{fontSize:10,color:r.color,fontFamily:"monospace",fontWeight:700}}>{s.username}</span></div>);})}</div>
            </div>
            <div style={{background:"#060606",border:"1px solid #161616",borderRadius:4,height:360,overflowY:"auto",padding:"14px 16px",marginBottom:10}}>
              {msgs.map(msg=>{const rk=getRank(msg.author_rank||"lieutenant"),isMe=me?.id===msg.author_id,ts=msg.created_at?msg.created_at.slice(0,16).replace("T"," "):"";return(
                <div key={msg.id} style={{marginBottom:13,display:"flex",gap:9,flexDirection:isMe?"row-reverse":"row",animation:"fade-up .2s ease"}}>
                  <div style={{flexShrink:0,paddingTop:16}}><RankAvatar rankId={msg.author_rank||"lieutenant"} size={26}/></div>
                  <div style={{maxWidth:"68%"}}>
                    <div style={{display:"flex",gap:7,alignItems:"baseline",flexDirection:isMe?"row-reverse":"row",marginBottom:4}}><span style={{fontSize:10,color:rk?.color||"#888",fontWeight:700}}>[{rk?.short||"?"}] {msg.author_username}</span><span style={{fontSize:8,color:"#444",display:"flex",alignItems:"center",gap:3}}><Ic.Clock/>{ts}</span></div>
                    <div style={{background:isMe?G+"0e":"#0d0d0d",border:`1px solid ${isMe?G+"2a":"#1e1e1e"}`,borderRadius:4,padding:"9px 12px",fontSize:12,color:"#ddd",lineHeight:1.8}}>{msg.text}</div>
                  </div>
                </div>
              );})}
              <div ref={chatEnd}/>
            </div>
            <div style={{display:"flex",gap:9}}><input style={{flex:1,marginBottom:0}} placeholder={`[${myRank?.short}] ${me?.username} — transmit message...`} value={chatMsg} onChange={e=>setChatMsg(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg()}/><button style={{...IBtn(G),padding:"9px 15px"}} onClick={sendMsg}><Ic.Send/></button></div>
          </div>
        )}

        {/* ADMIN */}
        {tab==="admin"&&isFM&&(
          <div>
            <div style={SH(R)}><div style={Dot(R)}/><span style={{color:R}}>Field Marshal Command Panel</span><span style={{color:"#666",fontWeight:400}}>// level 10 clearance</span></div>
            <div style={{display:"flex",gap:3,marginBottom:20,flexWrap:"wrap"}}>{[["professors","Professors"],["ratings","Ratings"],["staff","Officers"]].map(([id,label])=>(<button key={id} style={navBtn(aTab===id,R)} onClick={()=>setATab(id)}>{label}</button>))}</div>

            {aTab==="professors"&&(
              <div>
                <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}><button style={IBtn(G)} onClick={()=>setShowNP(v=>!v)}><Ic.Plus/>Add Professor</button></div>
                {showNP&&<div style={{background:"#090909",border:"1px solid #2a2a2a",borderLeft:`3px solid ${G}`,borderRadius:4,padding:16,marginBottom:12,animation:"fade-up .2s ease"}}>
                  <div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>{[["name","Professor Name *"],["university","University *"],["course","Course Code *"],["dept","Department"]].map(([k,pl])=>(<div key={k}><label style={Label}>{pl}</label><input placeholder={pl} value={newP[k]||""} onChange={e=>setNewP({...newP,[k]:e.target.value})}/></div>))}</div>
                  <div style={{display:"flex",gap:7,justifyContent:"flex-end",marginTop:6}}><button style={IBtn()} onClick={()=>setShowNP(false)}>Cancel</button><button style={IBtn(G)} onClick={addProf}><Ic.Plus/>Save</button></div>
                </div>}
                {comp.length===0&&<div style={{color:G,fontSize:11,padding:"28px 0",textAlign:"center",border:"1px dashed #1e1e1e",borderRadius:4}}>No professors added yet.</div>}
                {comp.map(p=>(
                  <div key={p.id} style={{background:"#090909",border:`1px solid ${p.flagged?O+"44":"#222"}`,borderRadius:4,padding:"12px 15px",marginBottom:6}}>
                    {editP?.id===p.id?(<div><div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:10}}>{[["name","Name"],["university","University"],["course","Course Code"],["dept","Dept"]].map(([k,pl])=>(<div key={k}><label style={Label}>{pl}</label><input value={editP[k]||""} onChange={e=>setEditP({...editP,[k]:e.target.value})}/></div>))}</div><div style={{display:"flex",gap:7,justifyContent:"flex-end"}}><button style={IBtn()} onClick={()=>setEditP(null)}>Cancel</button><button style={IBtn(G)} onClick={saveEdit}>Save</button></div></div>):(
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
                      <div><div style={{fontSize:13,color:"#eee",fontWeight:600}}>{p.name}</div><div style={{fontSize:10,color:"#aaa",marginTop:3}}>{p.university} · {p.dept} · <span style={{color:G,fontWeight:700}}>{p.course}</span> · <span style={{color:"#888"}}>{p.ratings.length} ratings</span></div></div>
                      <div style={{display:"flex",gap:5}}><button style={IBtn(p.pinned?G:"#555")} onClick={()=>togglePin(p.id)}><Ic.Pin/></button><button style={IBtn(p.flagged?O:"#555")} onClick={()=>toggleFlag(p.id)}><Ic.Flag/></button><button style={IBtn(B)} onClick={()=>setEditP(p)}><Ic.Edit/></button><button style={IBtn(R)} onClick={()=>delProf(p.id)}><Ic.Trash/></button></div>
                    </div>)}
                  </div>
                ))}
              </div>
            )}

            {aTab==="ratings"&&(
              <div>
                {comp.length===0&&<div style={{color:G,fontSize:11,padding:"28px 0",textAlign:"center",border:"1px dashed #1e1e1e",borderRadius:4}}>No professors in database.</div>}
                {comp.map(p=>(
                  <div key={p.id} style={{marginBottom:20}}>
                    <div style={{fontSize:10,color:G,letterSpacing:2,marginBottom:8,paddingBottom:6,borderBottom:"1px solid #1a1a1a",display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",fontWeight:700}}>{p.pinned&&<span style={{color:G}}>[PIN]</span>}{p.flagged&&<span style={{color:O}}>[FLAG]</span>}<span style={{color:"#eee"}}>{p.name}</span><span style={{color:G}}>{p.course}</span><span style={{color:"#888",fontWeight:400}}>— {p.ratings.length} entries</span></div>
                    {p.ratings.length===0&&<div style={{fontSize:10,color:"#555",paddingLeft:8}}>no ratings</div>}
                    {p.ratings.map(r=>(
                      <div key={r.id} style={{background:"#090909",border:"1px solid #1a1a1a",borderRadius:3,padding:"9px 12px",marginBottom:4,display:"flex",gap:12,alignItems:"flex-start"}}>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",gap:12,marginBottom:4,flexWrap:"wrap"}}>{[["D",r.difficulty,dc(r.difficulty)],["T",r.teaching,G],["G",r.grading,B]].map(([l,v,c])=>(<span key={l} style={{fontSize:10,color:c,fontFamily:"monospace",fontWeight:700}}>{l}:{v.toFixed(1)}</span>))}<span style={{fontSize:9,color:"#666",display:"flex",alignItems:"center",gap:3}}><Ic.Clock/>{(r.created_at||"").slice(0,16).replace("T"," ")}</span></div>
                          {r.tip&&<div style={{fontSize:10,color:"#aaa",lineHeight:1.6}}>&rsaquo; {r.tip}</div>}
                        </div>
                        <button style={IBtn(R)} onClick={()=>delRating(p.id,r.id)}><Ic.Trash/></button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {aTab==="staff"&&(
              <div>
                <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}><button style={IBtn(GOLD)} onClick={()=>setShowNS(v=>!v)}><Ic.Plus/>Commission Officer</button></div>
                {showNS&&<div style={{background:"#090909",border:"1px solid #2a2a2a",borderLeft:`3px solid ${GOLD}`,borderRadius:4,padding:16,marginBottom:12,animation:"fade-up .2s ease"}}>
                  <label style={Label}>Username *</label><input placeholder="e.g. Observer_Alpha" value={newS.username} onChange={e=>setNewS({...newS,username:e.target.value})}/>
                  <label style={{...Label,marginTop:4}}>Assign Rank</label><select value={newS.rank} onChange={e=>setNewS({...newS,rank:e.target.value})}>{RANKS.filter(r=>r.id!=="field_marshal").map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</select>
                  <label style={{...Label,marginTop:8}}>Password *</label><input type="password" placeholder="Login password" value={newS.password} onChange={e=>setNewS({...newS,password:e.target.value})}/>
                  <div style={{display:"flex",gap:7,justifyContent:"flex-end",marginTop:6}}><button style={IBtn()} onClick={()=>setShowNS(false)}>Cancel</button><button style={IBtn(GOLD)} onClick={addStaff}><Ic.Plus/>Commission</button></div>
                </div>}
                {staff.map(s=>{const r=getRank(s.rank);return(
                  <div key={s.id} style={{background:"#090909",border:`1px solid ${r.color}1e`,borderLeft:`3px solid ${r.color}55`,borderRadius:4,padding:"12px 15px",marginBottom:6,display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:11}}><RankAvatar rankId={s.rank} size={30}/><div><div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:9,color:r.color,letterSpacing:2,fontWeight:700}}>[{r.short}]</span><span style={{fontSize:13,color:"#eee",fontWeight:600}}>{s.username}</span></div><div style={{fontSize:9,color:"#888",marginTop:2}}>{r.label}</div></div></div>
                    {s.username!=="Field_Marshal_01"&&<button style={IBtn(R)} onClick={()=>delStaff(s.id)}><Ic.Trash/></button>}
                  </div>
                );})}
                <div style={{background:"#090909",border:"1px solid #1e1e1e",borderRadius:4,padding:"14px 16px",marginTop:18}}>
                  <div style={{fontSize:9,color:GOLD,letterSpacing:4,textTransform:"uppercase",marginBottom:12,fontWeight:700}}>Rank Hierarchy</div>
                  {RANKS.map(r=>(<div key={r.id} style={{display:"flex",alignItems:"center",gap:9,padding:"5px 0",borderBottom:"1px solid #111"}}><div style={{width:5,height:5,borderRadius:"50%",background:r.color,boxShadow:`0 0 5px ${r.color}`}}/><span style={{fontSize:10,color:r.color,minWidth:56,letterSpacing:1,fontWeight:700}}>{r.short}</span><span style={{fontSize:10,color:"#aaa"}}>{r.label}</span><span style={{fontSize:8,color:"#555",marginLeft:"auto"}}>Level {r.level}</span></div>))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* PROFESSOR MODAL */}
      {selProf&&(()=>{
        const p=comp.find(x=>x.id===selProf.id)||selProf;
        return(
          <div style={OVL} onClick={()=>setSelProf(null)}>
            <div style={MBox(620,G)} onClick={e=>e.stopPropagation()}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18,gap:12}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:6,marginBottom:7,flexWrap:"wrap"}}>{p.pinned&&<span style={Badge(G)}><Ic.Pin/>pinned</span>}{p.flagged&&<span style={Badge(O)}><Ic.Flag/>flagged</span>}<span style={Badge(dc(p.difficulty))}>{dl(p.difficulty)}</span><span style={Badge(PUR)}><Ic.Ai/>AI ready</span></div>
                  <div style={{fontSize:17,fontWeight:900,color:"#eee",marginBottom:4}}>{p.name}</div>
                  <div style={{fontSize:11,color:"#aaa"}}>{p.university} · {p.dept} · <span style={{color:G,fontWeight:700}}>{p.course}</span></div>
                </div>
                <button style={CBtn} onClick={()=>setSelProf(null)}><Ic.X/></button>
              </div>
              <div className="grid-3" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:20}}>
                {[["Difficulty",p.difficulty,dc(p.difficulty)],["Teaching",p.teaching,G],["Grading",p.grading,B]].map(([l,v,c])=>(
                  <div key={l} style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:4,padding:"12px 14px"}}>
                    <div style={{fontSize:9,color:c,letterSpacing:3,textTransform:"uppercase",marginBottom:6,fontWeight:700}}>{l}</div>
                    <div style={{fontSize:24,fontWeight:900,color:c,fontFamily:"monospace",marginBottom:8}}>{v.toFixed(1)}</div>
                    <Bar v={v} c={c}/>
                  </div>
                ))}
              </div>
              {p.ratings.filter(r=>r.tip).length>0&&<>
                <div style={SH()}><div style={Dot()}/>Student Tips ({p.ratings.filter(r=>r.tip).length})</div>
                {p.ratings.filter(r=>r.tip).map((r)=>(<div key={r.id} style={{padding:"9px 13px",background:"#0d0d0d",borderRadius:3,marginBottom:5,fontSize:12,color:"#ccc",lineHeight:1.75,borderLeft:"2px solid #252525",display:"flex",justifyContent:"space-between",gap:10}}><span>{r.tip}</span><span style={{fontSize:9,color:"#555",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:3}}><Ic.Clock/>{(r.created_at||"").slice(0,16).replace("T"," ")}</span></div>))}
              </>}
              <AIPanel prof={p}/>
            </div>
          </div>
        );
      })()}

      {/* RATE MODAL */}
      {showRate&&(
        <div style={OVL} onClick={()=>setShowRate(false)}>
          <div style={MBox(520,G)} onClick={e=>e.stopPropagation()}>
            {rateDone?(<div style={{textAlign:"center",padding:"44px 0"}}><div style={{fontSize:30,color:G,fontFamily:"monospace",fontWeight:900,marginBottom:12,letterSpacing:4}}>[ OK ]</div><div style={{fontSize:12,color:G,fontWeight:900,letterSpacing:3}}>SUBMITTED ANONYMOUSLY</div><div style={{fontSize:10,color:"#666",marginTop:9,letterSpacing:2}}>No trace. No account. Just truth.</div></div>):<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><span style={{fontSize:11,fontWeight:900,color:G,letterSpacing:3}}>SUBMIT RATING</span><button style={CBtn} onClick={()=>setShowRate(false)}><Ic.X/></button></div>
              <div style={{fontSize:10,color:"#888",marginBottom:18,padding:"9px 13px",background:"#0d0d0d",borderRadius:3,lineHeight:1.9,border:"1px solid #1e1e1e"}}><span style={{color:G,fontWeight:700}}>// </span>100% anonymous. No account. No IP stored.</div>
              {profs.length>0&&<><label style={Label}>Select Professor</label><select style={{marginBottom:12,color:rf.profId?"#ddd":"#555"}} value={rf.profId} onChange={e=>setRf({...rf,profId:e.target.value,profName:"",course:"",university:""})}><option value="">— choose from list —</option>{profs.map(p=><option key={p.id} value={p.id}>{p.name} · {p.course} ({p.university})</option>)}</select></>}
              {!rf.profId&&<>
                {profs.length>0&&<div style={{textAlign:"center",fontSize:9,color:"#666",letterSpacing:3,margin:"4px 0 14px"}}>— OR ADD NEW PROFESSOR —</div>}
                <label style={Label}>Professor Name *</label><input style={Inp(rfErr.profName)} placeholder="Dr. Full Name" value={rf.profName} onChange={e=>setRf({...rf,profName:e.target.value})}/>{rfErr.profName&&<span style={ErrMsg}>{rfErr.profName}</span>}
                <label style={{...Label,marginTop:4}}>Course Code * <span style={{color:R}}>required</span></label><input style={Inp(rfErr.course)} placeholder="e.g. CS301, BUS201" value={rf.course} onChange={e=>setRf({...rf,course:e.target.value.toUpperCase()})}/>{rfErr.course&&<span style={ErrMsg}>{rfErr.course}</span>}
                <label style={{...Label,marginTop:4}}>University *</label><input style={Inp(rfErr.university)} placeholder="NYU Abu Dhabi / UAEU / AUS / HCT..." value={rf.university} onChange={e=>setRf({...rf,university:e.target.value})}/>{rfErr.university&&<span style={ErrMsg}>{rfErr.university}</span>}
                <label style={{...Label,marginTop:4}}>Department <span style={{color:"#555"}}>(optional)</span></label><input placeholder="e.g. Computer Science" value={rf.dept} onChange={e=>setRf({...rf,dept:e.target.value})}/>
              </>}
              <Slider label={`Difficulty — ${rf.difficulty>=4?"brutal":rf.difficulty>=3?"hard":"manageable"}`} value={rf.difficulty} onChange={v=>setRf({...rf,difficulty:v})} color={dc(rf.difficulty)}/>
              <Slider label="Teaching Quality" value={rf.teaching} onChange={v=>setRf({...rf,teaching:v})}/>
              <Slider label="Grading Fairness" value={rf.grading} onChange={v=>setRf({...rf,grading:v})} color={B}/>
              <label style={{...Label,marginTop:4}}>Survival Tip <span style={{color:"#555"}}>(optional)</span></label>
              <textarea style={{minHeight:66,marginBottom:16}} placeholder="What do future students need to know?" value={rf.tip} onChange={e=>setRf({...rf,tip:e.target.value})}/>
              <button style={{width:"100%",padding:"12px",background:G,color:"#030303",border:"none",borderRadius:3,cursor:"pointer",fontSize:11,fontFamily:"monospace",fontWeight:900,letterSpacing:3,textTransform:"uppercase"}} onClick={submitRating}>Submit Anonymously &rsaquo;</button>
            </>}
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLogin&&(
        <div style={OVL} onClick={()=>setShowLogin(false)}>
          <div style={{...MBox(320,GOLD),borderTop:`2px solid ${GOLD}`}} onClick={e=>e.stopPropagation()}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",gap:9}}><TriangleEyeLogo size={26}/><span style={{fontSize:11,color:GOLD,letterSpacing:3,fontWeight:900}}>STAFF ACCESS</span></div>
              <button style={CBtn} onClick={()=>setShowLogin(false)}><Ic.X/></button>
            </div>
            <label style={Label}>Username</label><input placeholder="Your call sign" value={loginForm.username} onChange={e=>setLoginForm({...loginForm,username:e.target.value})} autoFocus/>
            <label style={{...Label,marginTop:8}}>Passphrase</label><input type="password" style={{marginBottom:loginErr?4:14}} placeholder="••••••••" value={loginForm.password} onChange={e=>setLoginForm({...loginForm,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
            {loginErr&&<div style={{fontSize:9,color:R,letterSpacing:2,marginBottom:12,fontWeight:700}}>{loginErr}</div>}
            <button style={{width:"100%",padding:"12px",background:GOLD,color:"#030303",border:"none",borderRadius:3,cursor:"pointer",fontSize:11,fontFamily:"monospace",fontWeight:900,letterSpacing:3,textTransform:"uppercase"}} onClick={doLogin}>Authenticate &rsaquo;</button>
            <div style={{fontSize:8,color:"#444",textAlign:"center",marginTop:11,letterSpacing:2}}>Triple-click the logo to open this panel</div>
          </div>
        </div>
      )}
    </div>
  );
}
