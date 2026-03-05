import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { LOGO_B64 } from "../assets/logo";

export default function AdminLogin() {
  const { login, loginError, setLoginError } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) { setLoginError("Please enter username and password."); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 550));
    login(username.trim(), password);
    setLoading(false);
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,var(--ink) 0%,var(--ink-mid) 60%,#2a1f18 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:20, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, borderRadius:"50%", background:"rgba(192,57,43,.1)", pointerEvents:"none" }}/>
      <div style={{ position:"absolute", bottom:-80, left:-60, width:260, height:260, borderRadius:"50%", background:"rgba(255,255,255,.04)", pointerEvents:"none" }}/>

      <div className="login-card" style={{ animation:"fadeUp .4s ease" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:64, height:64, borderRadius:16, background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", boxShadow:"var(--shadow-md)" }}>
            <img src={LOGO_B64} alt="Grand Lighting" style={{ width:50, height:50, objectFit:"contain" }}/>
          </div>
          <h1 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, color:"var(--ink)", marginBottom:5 }}>Admin Panel</h1>
          <p style={{ color:"var(--ink-muted)", fontSize:13 }}>Grand Lighting Electrical (KTN) Sdn Bhd</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:14 }}>
            <label className="form-label">Username</label>
            <input value={username} onChange={e=>{setUsername(e.target.value);setLoginError("");}} placeholder="Enter username" className="input" autoComplete="username" autoFocus/>
          </div>
          <div style={{ marginBottom:22 }}>
            <label className="form-label">Password</label>
            <div style={{ position:"relative" }}>
              <input type={showPw?"text":"password"} value={password} onChange={e=>{setPassword(e.target.value);setLoginError("");}} placeholder="Enter password" className="input" autoComplete="current-password" style={{ paddingRight:44 }}/>
              <button type="button" onClick={()=>setShowPw(!showPw)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", color:"var(--ink-muted)", display:"flex", padding:4 }}>
                {showPw?<EyeOff size={15}/>:<Eye size={15}/>}
              </button>
            </div>
          </div>

          {loginError && (
            <div style={{ background:"var(--red-pale)", border:"1.5px solid var(--red-border)", borderRadius:10, padding:"11px 14px", marginBottom:18, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ color:"var(--red)", fontSize:16 }}>⚠️</span>
              <span style={{ color:"var(--red)", fontSize:13, fontWeight:600 }}>{loginError}</span>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary" style={{ width:"100%", justifyContent:"center", padding:"14px", fontSize:15, opacity:loading?.7:1 }}>
            {loading ? (
              <span style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ width:15, height:15, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin .8s linear infinite", display:"inline-block" }}/>
                Signing in…
              </span>
            ) : (
              <span style={{ display:"flex", alignItems:"center", gap:8 }}><Lock size={15}/>Sign In</span>
            )}
          </button>
        </form>

        <div style={{ marginTop:24, padding:"14px", background:"var(--gold-pale)", border:"1px solid var(--gold-border)", borderRadius:10 }}>
          <p style={{ color:"#7a5c00", fontSize:12, fontWeight:700, marginBottom:3 }}>🔐 Default Credentials</p>
          <p style={{ color:"#7a5c00", fontSize:12 }}>Username: <strong>admin</strong> · Password: <strong>GrandLighting@2026</strong></p>
          <p style={{ color:"#7a5c00", fontSize:11, marginTop:3 }}>Change in <code>AuthContext.jsx</code> before going live.</p>
        </div>
      </div>
    </div>
  );
}
