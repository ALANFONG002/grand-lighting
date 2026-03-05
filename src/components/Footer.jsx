import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import { LOGO_B64 } from "../assets/logo";
const WA="60129889593";
export default function Footer() {
  return (
    <footer style={{ background:"var(--ink)", color:"#fff", marginTop:80 }}>
      <div style={{ borderBottom:"1px solid rgba(255,255,255,.08)" }}>
        <div className="container" style={{ padding:"52px 24px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.6fr", gap:40 }} className="footer-grid">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <img src={LOGO_B64} alt="GL" style={{ width:36, height:36, objectFit:"contain" }}/>
                </div>
                <div>
                  <div style={{ fontFamily:"Lora,serif", fontWeight:700, fontSize:15, color:"#fff" }}>Grand Lighting</div>
                  <div style={{ fontSize:9, color:"var(--gold-light,#e8c96b)", letterSpacing:".1em", textTransform:"uppercase" }}>ELECTRICAL (KTN) SDN BHD</div>
                </div>
              </div>
              <p style={{ color:"rgba(255,255,255,.48)", fontSize:13, lineHeight:1.8, maxWidth:260, marginBottom:22 }}>Kuantan's trusted electrical &amp; lighting specialist.</p>
              <div style={{ display:"flex", gap:8 }}>
                {[Facebook,Instagram,Youtube].map((Icon,i)=>(
                  <a key={i} href="#" style={{ width:34, height:34, borderRadius:8, background:"rgba(255,255,255,.07)", border:"1px solid rgba(255,255,255,.12)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,.4)", transition:"all .2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.background="rgba(192,57,43,.25)";e.currentTarget.style.color="var(--red-border,#f5c6c2)";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,.07)";e.currentTarget.style.color="rgba(255,255,255,.4)";}}>
                    <Icon size={14}/>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h5 style={{ fontSize:10, fontWeight:700, letterSpacing:".12em", color:"rgba(255,255,255,.35)", textTransform:"uppercase", marginBottom:18, fontFamily:"Montserrat,sans-serif" }}>Quick Links</h5>
              {[["Home","/"],["Shop","/shop"],["About Us","/about"],["Contact","/contact"]].map(([l,h])=>(
                <Link key={l} to={h} style={{ display:"block", color:"rgba(255,255,255,.52)", fontSize:13, marginBottom:10, transition:"color .2s" }}
                  onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,.52)"}>{l}</Link>
              ))}
            </div>
            <div>
              <h5 style={{ fontSize:10, fontWeight:700, letterSpacing:".12em", color:"rgba(255,255,255,.35)", textTransform:"uppercase", marginBottom:18, fontFamily:"Montserrat,sans-serif" }}>Categories</h5>
              {[["Light Fixtures","lighting"],["Cables","cables"],["Switches","switches"],["Ceiling Fans","fans"],["Smart Home","smart"],["Industrial","industrial"]].map(([l,c])=>(
                <Link key={c} to={`/shop?category=${c}`} style={{ display:"block", color:"rgba(255,255,255,.52)", fontSize:13, marginBottom:10, transition:"color .2s" }}
                  onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,.52)"}>{l}</Link>
              ))}
            </div>
            <div>
              <h5 style={{ fontSize:10, fontWeight:700, letterSpacing:".12em", color:"rgba(255,255,255,.35)", textTransform:"uppercase", marginBottom:18, fontFamily:"Montserrat,sans-serif" }}>Get in Touch</h5>
              {[
                {I:MapPin,t:"B-51, Lorong Padang Permai 40, Perumahan Padang Permai, Jalan Kuantan-Sungai Lembing, 25200 Kuantan, Pahang"},
                {I:Phone, t:"012-988 9593"},
                {I:Mail,  t:"glektnsb@gmail.com"},
                {I:Clock, t:"Mon–Sat: 9:00AM – 6:00PM\nSunday & PH: Closed"},
              ].map(({I,t},i)=>(
                <div key={i} style={{ display:"flex", gap:11, marginBottom:13 }}>
                  <I size={14} style={{ color:"var(--red,#c0392b)", marginTop:2, flexShrink:0 }}/>
                  <span style={{ color:"rgba(255,255,255,.48)", fontSize:12, lineHeight:1.7, whiteSpace:"pre-line" }}>{t}</span>
                </div>
              ))}
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
                <button style={{ marginTop:6, width:"100%", padding:"10px", background:"#25D366", color:"#fff", borderRadius:10, fontWeight:700, fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>💬 Chat on WhatsApp</button>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="container" style={{ padding:"16px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
        <p style={{ color:"rgba(255,255,255,.28)", fontSize:12 }}>© {new Date().getFullYear()} Grand Lighting Electrical (KTN) Sdn Bhd · SSM: 202601002987</p>
        <p style={{ color:"rgba(255,255,255,.28)", fontSize:12 }}>glektnsb@gmail.com</p>
      </div>
    </footer>
  );
}
