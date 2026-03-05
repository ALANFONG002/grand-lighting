import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Users, Award, Package, CheckCircle } from "lucide-react";

const WA = "60129889593";

export function About() {
  const milestones = [
    { year:"2005", event:"Founded in Kota Tinggi, Johor" },
    { year:"2010", event:"Became authorized Legrand & Schneider dealer" },
    { year:"2013", event:"Expanded to ceiling fans & smart wiring" },
    { year:"2018", event:"Launched dedicated industrial supply division" },
    { year:"2022", event:"Introduced smart home product line" },
    { year:"2026", event:"New branch serving Kuantan, Pahang" },
  ];
  const values = [
    { icon:"✅", title:"Genuine Products", body:"Certified, authentic products from authorized distributors. No counterfeits, ever." },
    { icon:"🤝", title:"Expert Advice",    body:"Our team includes qualified electricians who guide your purchasing decisions." },
    { icon:"⚡", title:"Fast Service",     body:"Same-day fulfilment for in-stock items. Bulk orders within 2 business days." },
    { icon:"💰", title:"Fair Pricing",     body:"Competitive rates for walk-in customers; special pricing for contractors & businesses." },
  ];
  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,var(--ink),var(--ink-mid))", padding:"72px 0 64px" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"center" }} className="grid-2">
            <div>
              <div className="section-label" style={{ marginBottom:16 }}>About Us</div>
              <h1 style={{ fontFamily:"Lora,serif", fontSize:"clamp(26px,4vw,48px)", fontWeight:700, color:"#fff", marginBottom:18, lineHeight:1.1 }}>Pahang's Trusted<br/>Electrical Partner</h1>
              <p style={{ color:"rgba(255,255,255,.6)", fontSize:15, lineHeight:1.8, maxWidth:440 }}>Grand Lighting Electrical (KTN) Sdn Bhd supplies quality electrical and lighting products to homeowners, contractors, designers, and businesses across Kuantan and Pahang.</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[{I:Package,n:"500+",l:"Products"},{I:Users,n:"5,000+",l:"Customers"},{I:Award,n:"50+",l:"Brands"},{I:Clock,n:"18+",l:"Yrs Exp."}].map(({I,n,l})=>(
                <div key={l} style={{ background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.12)", borderRadius:14, padding:"22px 18px", textAlign:"center" }}>
                  <I size={20} style={{ color:"var(--red)", margin:"0 auto 10px" }}/>
                  <div style={{ fontFamily:"Lora,serif", fontSize:24, fontWeight:700, color:"#fff" }}>{n}</div>
                  <div style={{ color:"rgba(255,255,255,.5)", fontSize:11, fontWeight:600 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section style={{ padding:"72px 0" }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom:16 }}>Why Choose Us</div>
          <h2 className="section-title">Our Promise to You</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:16, marginTop:32 }}>
            {values.map(({icon,title,body})=>(
              <div key={title} style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:14, padding:"26px 20px" }}>
                <div style={{ fontSize:30, marginBottom:12 }}>{icon}</div>
                <h3 style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:14, color:"var(--ink)", marginBottom:8 }}>{title}</h3>
                <p style={{ color:"var(--ink-secondary)", fontSize:13, lineHeight:1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:"0 0 72px", background:"var(--bg-subtle)", borderTop:"1px solid var(--border)" }}>
        <div className="container" style={{ paddingTop:72 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, alignItems:"start" }} className="grid-2">
            <div>
              <div className="section-label" style={{ marginBottom:16 }}>Our Journey</div>
              <h2 className="section-title">Growing with Our Community</h2>
              <p style={{ color:"var(--ink-secondary)", fontSize:15, lineHeight:1.8 }}>What started as a small electrical shop has grown into a trusted supply company serving Pahang and beyond.</p>
            </div>
            <div>
              {milestones.map((m,i)=>(
                <div key={i} style={{ display:"flex", gap:14, marginBottom:16, paddingBottom:16, borderBottom:i<milestones.length-1?"1px solid var(--border)":"none" }}>
                  <div style={{ width:52, height:24, background:"var(--red-pale)", border:"1.5px solid var(--red-border)", borderRadius:100, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <span style={{ fontFamily:"Lora,serif", fontWeight:700, fontSize:11, color:"var(--red)" }}>{m.year}</span>
                  </div>
                  <div style={{ color:"var(--ink-secondary)", fontSize:14, paddingTop:2, lineHeight:1.5 }}>{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Company Location Map ────────────────────────────────── */}
      <section style={{ padding:"0 0 80px" }}>
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:32 }}>
            <div className="section-label" style={{ margin:"0 auto 14px" }}>Find Us</div>
            <h2 className="section-title" style={{ textAlign:"center" }}>Our Location</h2>
            <p style={{ color:"var(--ink-secondary)", fontSize:14, marginTop:8 }}>
              B-51, Lorong Padang Permai 40, Perumahan Padang Permai,<br/>
              Jalan Kuantan-Sungai Lembing, 25200 Kuantan, Pahang
            </p>
          </div>
          <div style={{ borderRadius:20, overflow:"hidden", border:"1.5px solid var(--border)", boxShadow:"var(--shadow-md)", position:"relative" }}>
            {/* Google Maps embed — Kuantan, Pahang coordinates */}
            <iframe
              title="Grand Lighting Electrical Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3977.7!2d103.3283!3d3.8077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d0d8a0a0a0a0a1%3A0x0!2sLorong%20Padang%20Permai%2040%2C%20Perumahan%20Padang%20Permai%2C%2025200%20Kuantan%2C%20Pahang!5e0!3m2!1sen!2smy!4v1700000000000!5m2!1sen!2smy&q=Lorong+Padang+Permai+40,Perumahan+Padang+Permai,25200+Kuantan,Pahang"
              width="100%"
              height="420"
              style={{ border:0, display:"block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay info card */}
            <div style={{
              position:"absolute", bottom:20, left:20,
              background:"rgba(255,255,255,.97)", backdropFilter:"blur(8px)",
              borderRadius:14, padding:"14px 18px", boxShadow:"var(--shadow-lg)",
              border:"1.5px solid var(--border)", maxWidth:260
            }}>
              <div style={{ fontWeight:700, fontSize:13, color:"var(--ink)", marginBottom:4 }}>
                🏪 Grand Lighting Electrical (KTN) Sdn Bhd
              </div>
              <div style={{ color:"var(--ink-secondary)", fontSize:12, lineHeight:1.6, marginBottom:8 }}>
                B-51, Lorong Padang Permai 40<br/>25200 Kuantan, Pahang
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <a href="https://maps.google.com/?q=Lorong+Padang+Permai+40,Perumahan+Padang+Permai,25200+Kuantan,Pahang" target="_blank" rel="noreferrer">
                  <button style={{ padding:"6px 12px", background:"var(--red)", color:"#fff", borderRadius:8, fontSize:11, fontWeight:700, border:"none", cursor:"pointer" }}>
                    📍 Get Directions
                  </button>
                </a>
                <a href="https://wa.me/60129889593" target="_blank" rel="noreferrer">
                  <button style={{ padding:"6px 12px", background:"#25D366", color:"#fff", borderRadius:8, fontSize:11, fontWeight:700, border:"none", cursor:"pointer" }}>
                    💬 WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]:e.target.value }));

  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,var(--ink),var(--ink-mid))", padding:"60px 0 52px" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <div className="section-label" style={{ margin:"0 auto 14px" }}>Contact Us</div>
          <h1 style={{ fontFamily:"Lora,serif", fontSize:"clamp(24px,4vw,44px)", fontWeight:700, color:"#fff", marginBottom:12 }}>We're Here to Help</h1>
          <p style={{ color:"rgba(255,255,255,.55)", fontSize:15, maxWidth:440, margin:"0 auto" }}>Product queries, bulk quotes, technical advice, or just say hello!</p>
        </div>
      </div>

      <div className="container" style={{ padding:"56px 24px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:40 }} className="grid-2">
          <div>
            <h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, marginBottom:22 }}>Contact Details</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:22 }}>
              {[
                {I:MapPin, t:"B-51, Lorong Padang Permai 40, Perumahan Padang Permai, Jalan Kuantan-Sungai Lembing, 25200 Kuantan, Pahang"},
                {I:Phone,  t:"012-988 9593"},
                {I:Mail,   t:"glektnsb@gmail.com"},
                {I:Clock,  t:"Mon–Sat: 9:00AM – 6:00PM\nSunday & PH: Closed"},
              ].map(({I,t},i)=>(
                <div key={i} style={{ display:"flex", gap:12, padding:"12px 14px", background:"#fff", border:"1.5px solid var(--border)", borderRadius:10 }}>
                  <div style={{ width:32, height:32, borderRadius:8, background:"var(--red-pale)", border:"1px solid var(--red-border)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <I size={13} style={{ color:"var(--red)" }}/>
                  </div>
                  <span style={{ color:"var(--ink-secondary)", fontSize:13, lineHeight:1.7, whiteSpace:"pre-line" }}>{t}</span>
                </div>
              ))}
            </div>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
              <button className="btn-wa" style={{ width:"100%", justifyContent:"center" }}>💬 Chat on WhatsApp</button>
            </a>
            <a href={`tel:+${WA}`} style={{ display:"block", marginTop:10 }}>
              <button className="btn-outline" style={{ width:"100%", justifyContent:"center" }}>📞 Call 012-988 9593</button>
            </a>
            <div style={{ marginTop:14, padding:"12px 14px", background:"var(--red-pale)", border:"1.5px solid var(--red-border)", borderRadius:10 }}>
              <p style={{ color:"var(--red)", fontSize:12, fontWeight:700, marginBottom:3 }}>🏢 SSM Reg: 202601002987</p>
              <p style={{ color:"var(--ink-secondary)", fontSize:12 }}>Grand Lighting Electrical (KTN) Sdn Bhd</p>
            </div>
          </div>

          <div>
            {sent ? (
              <div style={{ background:"#fff", border:"1.5px solid var(--green)", borderRadius:18, padding:"52px 36px", textAlign:"center" }}>
                <CheckCircle size={52} style={{ color:"var(--green)", margin:"0 auto 18px" }}/>
                <h3 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, marginBottom:10 }}>Message Sent!</h3>
                <p style={{ color:"var(--ink-secondary)", fontSize:14 }}>We'll get back to you within 1 business day.</p>
              </div>
            ) : (
              <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:18, padding:"32px" }}>
                <h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, marginBottom:22 }}>Send a Message</h2>
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    {[{k:"name",l:"Full Name",t:"text",p:"Your name"},{k:"phone",l:"Phone",t:"tel",p:"012-XXX XXXX"}].map(({k,l,t,p})=>(
                      <div key={k}><label className="form-label">{l}</label><input type={t} value={form[k]} onChange={set(k)} placeholder={p} className="input"/></div>
                    ))}
                  </div>
                  {[{k:"email",l:"Email",t:"email",p:"you@example.com"},{k:"subject",l:"Subject",t:"text",p:"Product enquiry / Bulk quote"}].map(({k,l,t,p})=>(
                    <div key={k}><label className="form-label">{l}</label><input type={t} value={form[k]} onChange={set(k)} placeholder={p} className="input"/></div>
                  ))}
                  <div><label className="form-label">Message</label><textarea value={form.message} onChange={set("message")} placeholder="How can we help?" rows={5} className="input" style={{ resize:"vertical" }}/></div>
                  <button onClick={()=>setSent(true)} className="btn-primary" style={{ justifyContent:"center", padding:"14px" }}>Send Message</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
