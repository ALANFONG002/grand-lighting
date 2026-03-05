import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, Menu, X, Phone, Settings } from "lucide-react";
import { LOGO_B64 } from "../assets/logo";

const NAV = [["Home","/"],["Shop","/shop"],["About","/about"],["Contact","/contact"]];
const WA  = "60129889593";

export default function Navbar() {
  const [scrolled, setScrolled]  = useState(false);
  const [menuOpen, setMenuOpen]  = useState(false);
  const [searchOpen, setSearch]  = useState(false);
  const [q, setQ]                = useState("");
  const navigate    = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) { navigate(`/shop?search=${encodeURIComponent(q.trim())}`); setSearch(false); setQ(""); }
  };
  const active = (h) => h === "/" ? pathname === "/" : pathname.startsWith(h);

  return (
    <>
      {/* Utility bar */}
      <div style={{ background:"var(--ink)", padding:"7px 0" }}>
        <div className="container" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:8 }}>
          <span style={{ color:"rgba(255,255,255,.5)", fontSize:12, whiteSpace:"nowrap" }}>🇲🇾 Serving Kuantan, Pahang</span>
          <div style={{ display:"flex", gap:14, alignItems:"center", flexWrap:"wrap", justifyContent:"flex-end" }}>
            <a href={`tel:+${WA}`} style={{ color:"rgba(255,255,255,.6)", display:"flex", alignItems:"center", gap:5, fontSize:12, whiteSpace:"nowrap" }}>
              <Phone size={11}/> 012-988 9593
            </a>
            <span style={{ color:"rgba(255,255,255,.2)", fontSize:11 }} className="hide-sm">|</span>
            <span style={{ color:"rgba(255,255,255,.5)", fontSize:12, whiteSpace:"nowrap" }} className="hide-sm">Mon–Sat 9AM–6PM</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav style={{
        position:"sticky", top:0, zIndex:1000,
        background: scrolled ? "rgba(255,255,255,.97)" : "#fff",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom:"1px solid var(--border)",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
        transition:"all .3s"
      }}>
        <div className="container" style={{ display:"flex", alignItems:"center", height:64, gap:8 }}>
          {/* Logo */}
          <Link to="/" style={{ display:"flex", alignItems:"center", gap:11, flexShrink:0, marginRight:10 }}>
            <img src={LOGO_B64} alt="Grand Lighting Logo" style={{ width:40, height:40, objectFit:"contain" }}/>
            <div className="hide-sm">
              <div style={{ fontFamily:"Lora,serif", fontWeight:700, fontSize:15, color:"var(--ink)", lineHeight:1.1 }}>Grand Lighting</div>
              <div style={{ fontSize:9, color:"var(--red)", letterSpacing:".1em", textTransform:"uppercase", fontWeight:700 }}>ELECTRICAL (KTN) SDN BHD</div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hide-md" style={{ display:"flex", gap:2, flex:1 }}>
            {NAV.map(([l,h]) => (
              <Link key={h} to={h} style={{
                padding:"8px 14px", borderRadius:8, fontSize:13, fontWeight:600,
                color: active(h) ? "var(--red)" : "var(--ink-secondary)",
                background: active(h) ? "var(--red-pale)" : "transparent",
                transition:"all .18s"
              }}
                onMouseEnter={e=>{ if(!active(h)){ e.currentTarget.style.color="var(--ink)"; e.currentTarget.style.background="var(--bg-subtle)"; }}}
                onMouseLeave={e=>{ if(!active(h)){ e.currentTarget.style.color="var(--ink-secondary)"; e.currentTarget.style.background="transparent"; }}}
              >{l}</Link>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:"auto" }}>
            <button onClick={() => setSearch(true)} style={{ width:38, height:38, borderRadius:9, background:"var(--bg-subtle)", display:"flex", alignItems:"center", justifyContent:"center", border:"1.5px solid var(--border)", color:"var(--ink-secondary)", transition:"all .2s", flexShrink:0 }}
              onMouseEnter={e=>{e.currentTarget.style.color="var(--red)";e.currentTarget.style.borderColor="var(--red-border)";}}
              onMouseLeave={e=>{e.currentTarget.style.color="var(--ink-secondary)";e.currentTarget.style.borderColor="var(--border)";}}>
              <Search size={15}/>
            </button>

            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="hide-md">
              <button className="btn-wa" style={{ padding:"9px 16px", fontSize:13 }}>💬 WhatsApp</button>
            </a>

            <Link to="/admin" className="hide-md">
              <button style={{ width:38, height:38, borderRadius:9, background:"var(--bg-subtle)", display:"flex", alignItems:"center", justifyContent:"center", border:"1.5px solid var(--border)", color:"var(--ink-secondary)", transition:"all .2s", flexShrink:0 }} title="Admin"
                onMouseEnter={e=>{e.currentTarget.style.color="var(--ink)";e.currentTarget.style.borderColor="var(--border-strong)";}}
                onMouseLeave={e=>{e.currentTarget.style.color="var(--ink-secondary)";e.currentTarget.style.borderColor="var(--border)";}}>
                <Settings size={15}/>
              </button>
            </Link>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ display:"none", width:38, height:38, borderRadius:9, background:"var(--bg-subtle)", border:"1.5px solid var(--border)", alignItems:"center", justifyContent:"center", color:"var(--ink)", flexShrink:0 }} className="show-mobile-flex">
              {menuOpen ? <X size={18}/> : <Menu size={18}/>}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background:"#fff", borderTop:"1px solid var(--border)", animation:"slideDown .2s ease" }}>
            <div style={{ padding:"8px 14px" }}>
              {NAV.map(([l,h]) => (
                <Link key={h} to={h} style={{ display:"block", padding:"12px 14px", fontSize:15, fontWeight:600, color: active(h) ? "var(--red)" : "var(--ink)", borderRadius:10, marginBottom:2, borderLeft: active(h) ? "3px solid var(--red)" : "3px solid transparent", background: active(h) ? "var(--red-pale)" : "transparent" }}>{l}</Link>
              ))}
            </div>
            <div style={{ padding:"12px 14px 16px", display:"flex", flexDirection:"column", gap:10, borderTop:"1px solid var(--border)" }}>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
                <button className="btn-wa" style={{ width:"100%", justifyContent:"center" }}>💬 WhatsApp Us</button>
              </a>
              <Link to="/admin">
                <button className="btn-outline" style={{ width:"100%", justifyContent:"center" }}>⚙️ Admin Panel</button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Search overlay */}
      {searchOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:2000, background:"rgba(26,20,16,.6)", backdropFilter:"blur(8px)", display:"flex", alignItems:"flex-start", justifyContent:"center", paddingTop:80, animation:"fadeIn .2s ease" }} onClick={() => setSearch(false)}>
          <div onClick={e => e.stopPropagation()} style={{ width:"100%", maxWidth:580, padding:"0 16px" }}>
            <form onSubmit={submit} style={{ position:"relative" }}>
              <Search style={{ position:"absolute", left:18, top:"50%", transform:"translateY(-50%)", color:"var(--ink-muted)" }} size={20}/>
              <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search lights, fans, cables…"
                style={{ width:"100%", padding:"18px 18px 18px 52px", background:"#fff", border:"2px solid var(--red)", borderRadius:16, fontSize:17, color:"var(--ink)", boxShadow:"var(--shadow-xl)" }}/>
              <button type="submit" style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", padding:"9px 20px", background:"var(--red)", color:"#fff", borderRadius:10, fontWeight:700, fontSize:13 }}>Search</button>
            </form>
          </div>
        </div>
      )}

      <style>{`.show-mobile-flex{display:none}@media(max-width:768px){.show-mobile-flex{display:flex!important}.hide-md{display:none!important}}`}</style>
    </>
  );
}
