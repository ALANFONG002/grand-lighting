import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Headphones, Award, ChevronLeft, ChevronRight, Star, MessageCircle } from "lucide-react";
import { useStore, PLACEHOLDER } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const WA = "60129889593";
const CAT_PER_PAGE = 12;
const FEAT_PER_PAGE = 8;

const TESTIMONIALS = [
  { name:"Hafizi bin Musa",  role:"Electrical Contractor", body:"Grand Lighting is our go-to supplier. Stock always available and staff are very knowledgeable.", stars:5 },
  { name:"Ms. Jennifer Tan", role:"Interior Designer",      body:"Love the selection of premium light fixtures. Clients always love what I source from here.", stars:5 },
  { name:"Encik Roslan",     role:"Factory Manager",        body:"Bought our entire factory's distribution boards from them. Good price, fast service, genuine products.", stars:5 },
];

// ── Brand Slider with manual arrows ──────────────────────────────────────────
function BrandSlider({ brands }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const CARD_W = 140; // card width + gap

  const scroll = useCallback((dir) => {
    if (!trackRef.current) return;
    setPaused(true);
    const el = trackRef.current.parentElement;
    el.scrollBy({ left: dir * CARD_W * 3, behavior: "smooth" });
    setTimeout(() => setPaused(false), 1200);
  }, []);

  if (!brands.length) return null;
  const doubled = [...brands, ...brands, ...brands];

  return (
    <div style={{ position:"relative" }}>
      {/* Left arrow */}
      <button onClick={() => scroll(-1)} style={{
        position:"absolute", left:-18, top:"50%", transform:"translateY(-50%)",
        zIndex:10, width:36, height:36, borderRadius:"50%", background:"#fff",
        border:"1.5px solid var(--border)", boxShadow:"var(--shadow-sm)",
        display:"flex", alignItems:"center", justifyContent:"center",
        color:"var(--ink)", cursor:"pointer", transition:"all .2s"
      }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--red)";e.currentTarget.style.color="var(--red)";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.color="var(--ink)";}}>
        <ChevronLeft size={16}/>
      </button>

      {/* Slider track */}
      <div style={{
        overflow:"hidden",
        WebkitMaskImage:"linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)",
        maskImage:"linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)"
      }}>
        <div
          ref={trackRef}
          style={{
            display:"flex", gap:12, width:"max-content",
            animation: paused ? "none" : "marquee 32s linear infinite",
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {doubled.map((b, i) => (
            <Link key={i} to={`/shop?brand=${encodeURIComponent(b.name)}`} style={{ flexShrink:0 }}>
              <div style={{
                display:"flex", flexDirection:"column", alignItems:"center", gap:8,
                padding:"14px 16px", background:"var(--bg-subtle)", border:"1.5px solid var(--border)",
                borderRadius:14, transition:"all .2s", width:128
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--red)";e.currentTarget.style.boxShadow="var(--shadow-red)";e.currentTarget.style.background="#fff";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.background="var(--bg-subtle)";}}>
                <div style={{
                  width:80, height:80, borderRadius:10, overflow:"hidden",
                  background:"#fff", border:"1px solid var(--border)",
                  display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0
                }}>
                  <img src={b.image||PLACEHOLDER} alt={b.name}
                    style={{ width:"100%", height:"100%", objectFit:"contain", padding:6 }}
                    onError={e=>e.target.src=PLACEHOLDER}/>
                </div>
                <span style={{ fontWeight:700, fontSize:11, color:"var(--ink-secondary)", textAlign:"center", lineHeight:1.3 }}>{b.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Right arrow */}
      <button onClick={() => scroll(1)} style={{
        position:"absolute", right:-18, top:"50%", transform:"translateY(-50%)",
        zIndex:10, width:36, height:36, borderRadius:"50%", background:"#fff",
        border:"1.5px solid var(--border)", boxShadow:"var(--shadow-sm)",
        display:"flex", alignItems:"center", justifyContent:"center",
        color:"var(--ink)", cursor:"pointer", transition:"all .2s"
      }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--red)";e.currentTarget.style.color="var(--red)";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.color="var(--ink)";}}>
        <ChevronRight size={16}/>
      </button>
    </div>
  );
}

// ── Main Home page ────────────────────────────────────────────────────────────
export default function Home() {
  const { categories, brands, products } = useStore();
  const [catPage,  setCatPage]  = useState(1);
  const [featPage, setFeatPage] = useState(1);
  const catSectionRef = useRef(null);

  // Snapshot category list length when pagination was last reset — prevents growing bug
  const catList  = categories; // stable reference from store
  const catTotal = catList.length;
  // clamp page so it never exceeds actual total pages
  const catPages  = Math.max(1, Math.ceil(catTotal / CAT_PER_PAGE));
  const safeCatPage = Math.min(catPage, catPages);
  const catSlice  = catList.slice((safeCatPage - 1) * CAT_PER_PAGE, safeCatPage * CAT_PER_PAGE);

  // Featured = Bestseller badge, sorted by rating desc then reviews desc
  const featured  = products
    .filter(p => p.badge === "Bestseller")
    .sort((a,b) => b.rating - a.rating || b.reviews - a.reviews);
  const featTotal = featured.length;
  const featSlice = featured.slice((featPage - 1) * FEAT_PER_PAGE, featPage * FEAT_PER_PAGE);

  const handleCatPage = (p) => {
    setCatPage(p);
    catSectionRef.current?.scrollIntoView({ behavior:"smooth", block:"start" });
  };

  return (
    <div style={{ background:"var(--bg)" }}>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{ background:"#fff", borderBottom:"1px solid var(--border)", overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", top:0, right:0, width:"45%", height:"100%", background:"linear-gradient(160deg,var(--red-pale) 0%,var(--bg-subtle) 100%)", clipPath:"polygon(10% 0,100% 0,100% 100%,0 100%)", zIndex:0 }}/>
        <div className="container" style={{ position:"relative", zIndex:1, paddingTop:60, paddingBottom:70 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"center" }} className="grid-2">
            {/* Left: copy */}
            <div style={{ animation:"fadeUp .6s ease both" }}>
              <div className="section-label">Kuantan's Trusted Electrical Specialist</div>
              <h1 style={{ fontFamily:"Lora,serif", fontSize:"clamp(28px,5vw,54px)", fontWeight:700, color:"var(--ink)", lineHeight:1.1, marginBottom:18 }}>
                Premium <span style={{ color:"var(--red)" }}>Lighting</span> &amp;<br/>Electrical Supplies
              </h1>
              <p style={{ color:"var(--ink-secondary)", fontSize:15, maxWidth:440, lineHeight:1.78, marginBottom:32 }}>
                Everything for your home, project, and business — lights, fans, cables, smart home &amp; industrial supplies.
              </p>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                <Link to="/shop"><button className="btn-primary" style={{ padding:"14px 30px", fontSize:15 }}>Browse Products <ArrowRight size={16}/></button></Link>
                <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi, I'd like to enquire about your products.")}`} target="_blank" rel="noreferrer">
                  <button className="btn-wa" style={{ padding:"14px 22px", fontSize:15 }}><MessageCircle size={16}/>WhatsApp Us</button>
                </a>
              </div>
              <div style={{ display:"flex", gap:28, marginTop:40, paddingTop:32, borderTop:"1px solid var(--border)", flexWrap:"wrap" }}>
                {[["500+","Products"],[brands.length+"+","Brands"],["18+","Yrs Exp"],["5,000+","Customers"]].map(([n,l])=>(
                  <div key={l}>
                    <div style={{ fontFamily:"Lora,serif", fontSize:24, fontWeight:700, color:"var(--red)" }}>{n}</div>
                    <div style={{ color:"var(--ink-muted)", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".08em" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 2×2 category preview — square tiles, contain full image */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, animation:"fadeUp .7s .1s ease both", animationFillMode:"both" }}>
              {categories.slice(0,4).map(c=>(
                <Link key={c.id} to={`/shop?category=${c.id}`}>
                  <div style={{ borderRadius:14, overflow:"hidden", border:"1.5px solid var(--border)", transition:"all .22s", background:"var(--bg-subtle)", aspectRatio:"1" }}
                    onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="var(--shadow-md)";e.currentTarget.style.borderColor="var(--red-border)";}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor="var(--border)";}}>
                    {/* image takes 75% of tile, objectFit contain to show full image */}
                    <div style={{ width:"100%", paddingTop:"70%", position:"relative", background:"#fff" }}>
                      <img src={c.image||PLACEHOLDER} alt={c.name}
                        style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"contain", padding:8 }}
                        onError={e=>e.target.src=PLACEHOLDER}/>
                    </div>
                    <div style={{ padding:"8px 10px", background:"#fff", borderTop:"1px solid var(--border)" }}>
                      <div style={{ fontWeight:700, fontSize:11, color:"var(--ink)", lineHeight:1.3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{c.name}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ─────────────────────────────────────────────── */}
      <section style={{ background:"var(--red)", padding:"14px 0" }}>
        <div className="container">
          <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
            {[{I:Truck,t:"Free delivery above RM300"},{I:ShieldCheck,t:"100% genuine products"},{I:Headphones,t:"Expert technical advice"},{I:Award,t:"Authorized dealer — 50+ brands"}].map(({I,t})=>(
              <div key={t} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 16px", borderRadius:9, background:"rgba(255,255,255,.12)", border:"1px solid rgba(255,255,255,.18)" }}>
                <I size={13} color="#fff"/>
                <span style={{ color:"rgba(255,255,255,.88)", fontSize:12, fontWeight:600, whiteSpace:"nowrap" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────────── */}
      <section style={{ padding:"72px 0" }} ref={catSectionRef}>
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:40 }}>
            <div className="section-label" style={{ margin:"0 auto 14px" }}>Shop by Category</div>
            <h2 className="section-title" style={{ textAlign:"center" }}>Everything You Need</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:14 }}>
            {catSlice.map(c=>(
              <Link key={c.id} to={`/shop?category=${c.id}`}>
                <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, overflow:"hidden", transition:"all .24s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--red)";e.currentTarget.style.boxShadow="var(--shadow-md)";e.currentTarget.style.transform="translateY(-4px)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="none";}}>
                  {/* Square image container — objectFit:contain shows full image */}
                  <div style={{ width:"100%", paddingTop:"100%", position:"relative", background:"var(--bg-subtle)" }}>
                    <img src={c.image||PLACEHOLDER} alt={c.name}
                      style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"contain", padding:12 }}
                      onError={e=>e.target.src=PLACEHOLDER}/>
                  </div>
                  <div style={{ padding:"12px 14px", borderTop:"1px solid var(--border)" }}>
                    <div style={{ fontWeight:700, fontSize:12, color:"var(--ink)", marginBottom:3 }}>{c.name}</div>
                    <div style={{ color:"var(--ink-muted)", fontSize:11 }}>{c.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {/* Fix: pass stable catTotal, use safeCatPage to avoid overflow */}
          <Pagination page={safeCatPage} total={catTotal} perPage={CAT_PER_PAGE} onChange={handleCatPage}/>
        </div>
      </section>

      {/* ── Featured / Bestsellers ────────────────────────────────── */}
      {featured.length > 0 && (
        <section style={{ padding:"0 0 72px", background:"var(--bg-subtle)", borderTop:"1px solid var(--border)" }}>
          <div className="container" style={{ paddingTop:72 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:36, flexWrap:"wrap", gap:12 }}>
              <div>
                <div className="section-label">Bestsellers</div>
                <h2 className="section-title" style={{ marginBottom:0 }}>Our Top-Rated Products</h2>
                <p style={{ color:"var(--ink-secondary)", fontSize:13, marginTop:6 }}>Sorted by highest rating &amp; most reviewed</p>
              </div>
              <Link to="/shop" style={{ display:"flex", alignItems:"center", gap:5, color:"var(--red)", fontSize:13, fontWeight:700 }}>View all <ChevronRight size={15}/></Link>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16 }}>
              {featSlice.map(p=><ProductCard key={p.id} product={p}/>)}
            </div>
            <Pagination page={featPage} total={featTotal} perPage={FEAT_PER_PAGE} onChange={p=>setFeatPage(p)}/>
          </div>
        </section>
      )}

      {/* ── Brand Slider ──────────────────────────────────────────── */}
      <section style={{ padding:"52px 0", background:"#fff", borderTop:"1px solid var(--border)", borderBottom:"1px solid var(--border)" }}>
        <div className="container" style={{ marginBottom:28 }}>
          <p style={{ textAlign:"center", color:"var(--ink-muted)", fontSize:10, fontWeight:700, letterSpacing:".14em", textTransform:"uppercase", marginBottom:6 }}>Authorized Dealer For</p>
          <p style={{ textAlign:"center", color:"var(--ink-muted)", fontSize:12 }}>Click any brand to browse its products</p>
        </div>
        <div className="container" style={{ paddingLeft:32, paddingRight:32 }}>
          <BrandSlider brands={brands}/>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────── */}
      <section style={{ padding:"72px 0" }}>
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:44 }}>
            <div className="section-label" style={{ margin:"0 auto 14px" }}>Reviews</div>
            <h2 className="section-title" style={{ textAlign:"center" }}>Trusted by Thousands</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", gap:16 }}>
            {TESTIMONIALS.map(({name,role,body,stars})=>(
              <div key={name} style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, padding:"24px 22px" }}>
                <div style={{ display:"flex", gap:3, marginBottom:12 }}>
                  {[...Array(stars)].map((_,i)=><Star key={i} size={13} fill="var(--red)" style={{ color:"var(--red)" }}/>)}
                </div>
                <p style={{ color:"var(--ink-secondary)", fontSize:14, lineHeight:1.7, marginBottom:16, fontStyle:"italic" }}>"{body}"</p>
                <div style={{ borderTop:"1px solid var(--border)", paddingTop:12 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"var(--ink)" }}>{name}</div>
                  <div style={{ color:"var(--ink-muted)", fontSize:11 }}>{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section style={{ padding:"0 0 72px" }}>
        <div className="container">
          <div style={{ background:"linear-gradient(135deg,var(--ink),var(--ink-mid))", borderRadius:22, padding:"48px 44px", display:"grid", gridTemplateColumns:"1fr auto", gap:36, alignItems:"center", position:"relative", overflow:"hidden" }} className="grid-2">
            <div style={{ position:"absolute", top:-60, right:160, width:260, height:260, borderRadius:"50%", background:"rgba(192,57,43,.1)", pointerEvents:"none" }}/>
            <div style={{ position:"relative", zIndex:1 }}>
              <h2 style={{ fontFamily:"Lora,serif", fontSize:"clamp(18px,3vw,30px)", fontWeight:700, color:"#fff", marginBottom:10 }}>Need a Quote for Your Project?</h2>
              <p style={{ color:"rgba(255,255,255,.55)", fontSize:14, maxWidth:440 }}>Contractors &amp; businesses enjoy preferential pricing. Contact us for bulk orders and technical consultation.</p>
            </div>
            <div style={{ display:"flex", gap:12, flexShrink:0, flexWrap:"wrap", position:"relative", zIndex:1 }}>
              <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi, I'd like a project quote.")}`} target="_blank" rel="noreferrer">
                <button className="btn-wa">💬 WhatsApp Quote</button>
              </a>
              <Link to="/contact">
                <button style={{ padding:"13px 22px", background:"rgba(255,255,255,.1)", color:"#fff", border:"1.5px solid rgba(255,255,255,.25)", borderRadius:12, fontWeight:600, fontSize:14, transition:"all .2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.18)"}
                  onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.1)"}>
                  Contact Form
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
