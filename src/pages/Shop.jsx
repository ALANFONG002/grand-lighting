import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useStore, PLACEHOLDER } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const SORT = [
  { v:"default",  l:"Featured" },
  { v:"price-lo", l:"Price: Low → High" },
  { v:"price-hi", l:"Price: High → Low" },
  { v:"rating",   l:"Top Rated" },
];
const PER_PAGE = 12;

export default function Shop() {
  const { categories, products, brands } = useStore();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [cat,    setCat]    = useState(params.get("category") || "all");
  const [brand,  setBrand]  = useState(params.get("brand") || "all");
  const [sort,   setSort]   = useState("default");
  const [page,   setPage]   = useState(1);

  useEffect(() => {
    const c = params.get("category"), s = params.get("search"), b = params.get("brand");
    if (c) setCat(c); if (s) setSearch(s); if (b) setBrand(b);
  }, [params]);

  // Reset to page 1 on any filter change
  useEffect(() => setPage(1), [cat, brand, search, sort]);

  let list = products
    .filter(p => cat === "all" || p.category === cat)
    .filter(p => brand === "all" || p.brand === brand)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.desc||"").toLowerCase().includes(search.toLowerCase()));

  if (sort === "price-lo") list = [...list].sort((a,b) => a.price - b.price);
  if (sort === "price-hi") list = [...list].sort((a,b) => b.price - a.price);
  if (sort === "rating")   list = [...list].sort((a,b) => b.rating - a.rating);

  const total     = list.length;
  const pageSlice = list.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const hasFilter = cat !== "all" || brand !== "all" || search;
  const clear     = () => { setCat("all"); setBrand("all"); setSearch(""); setParams({}); };

  const catName  = cat === "all" ? "All Products" : (categories.find(c => c.id === cat)?.name || "Products");
  const activeCat = categories.find(c => c.id === cat);
  const visibleBrands = brands.filter(b => products.some(p => p.brand === b.name && (cat === "all" || p.category === cat)));

  const pill = (active) => ({
    display:"flex", alignItems:"center", gap:8, borderRadius:100,
    fontSize:12, fontWeight:600, cursor:"pointer", transition:"all .18s", border:"1.5px solid",
    background: active ? "var(--ink)" : "#fff",
    color: active ? "#fff" : "var(--ink-secondary)",
    borderColor: active ? "var(--ink)" : "var(--border)",
  });
  const brandPill = (active) => ({
    display:"flex", alignItems:"center", gap:8, borderRadius:100,
    fontSize:12, fontWeight:600, cursor:"pointer", transition:"all .18s", border:"1.5px solid",
    background: active ? "var(--red)" : "#fff",
    color: active ? "#fff" : "var(--ink-secondary)",
    borderColor: active ? "var(--red)" : "var(--border)",
  });

  const scrollTop = () => window.scrollTo({top:300,behavior:"smooth"});

  return (
    <div>
      {/* Header */}
      <div style={{ position:"relative", background:"var(--ink)", minHeight:130, display:"flex", alignItems:"flex-end", overflow:"hidden" }}>
        {activeCat?.image && activeCat.image !== PLACEHOLDER && (
          <img src={activeCat.image} alt={activeCat.name} style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", opacity:.2 }} onError={e=>e.target.style.display="none"}/>
        )}
        <div style={{ position:"relative", zIndex:1, padding:"36px 0 26px", width:"100%" }}>
          <div className="container">
            <h1 style={{ fontFamily:"Lora,serif", fontSize:"clamp(22px,4vw,40px)", fontWeight:700, color:"#fff", marginBottom:5 }}>
              {catName}{brand !== "all" ? " · " + brand : ""}
            </h1>
            <p style={{ color:"rgba(255,255,255,.45)", fontSize:13 }}>{total} product{total!==1?"s":""} · Page {page} of {Math.max(1,Math.ceil(total/PER_PAGE))}</p>
          </div>
        </div>
      </div>

      {/* Search + sort */}
      <div style={{ background:"#fff", borderBottom:"1px solid var(--border)", padding:"12px 0", position:"sticky", top:64, zIndex:50, boxShadow:"var(--shadow-xs)" }}>
        <div className="container" style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ position:"relative", flex:1, minWidth:160 }}>
            <Search style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--ink-muted)" }} size={14}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products…" className="input" style={{ paddingLeft:36, height:38 }}/>
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)} className="input" style={{ width:"auto", height:38, cursor:"pointer" }}>
            {SORT.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
          </select>
          {hasFilter && (
            <button onClick={clear} style={{ display:"flex", alignItems:"center", gap:5, height:38, padding:"0 12px", background:"var(--red-pale)", border:"1.5px solid var(--red-border)", borderRadius:9, color:"var(--red)", fontSize:12, fontWeight:700 }}>
              <X size={12}/> Clear
            </button>
          )}
        </div>
      </div>

      {/* Category pills */}
      <div style={{ background:"var(--bg-subtle)", borderBottom:"1px solid var(--border)", padding:"10px 0" }}>
        <div className="container">
          <p style={{ fontSize:9, fontWeight:700, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".12em", marginBottom:7 }}>Category</p>
          <div style={{ display:"flex", gap:7, flexWrap:"wrap", alignItems:"center" }}>
            <button onClick={()=>{setCat("all");setBrand("all");}} style={{...pill(cat==="all"),padding:"6px 14px"}}>All</button>
            {categories.map(c=>(
              <button key={c.id} onClick={()=>{setCat(c.id);setBrand("all");}} style={{...pill(cat===c.id),padding:"5px 12px 5px 5px"}}>
                <div style={{ width:24,height:24,borderRadius:"50%",overflow:"hidden",flexShrink:0,background:"var(--bg-muted)" }}>
                  <img src={c.image||PLACEHOLDER} alt={c.name} style={{ width:"100%",height:"100%",objectFit:"cover" }} onError={e=>e.target.src=PLACEHOLDER}/>
                </div>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Brand pills */}
      {visibleBrands.length > 0 && (
        <div style={{ background:"#fff", borderBottom:"1px solid var(--border)", padding:"10px 0" }}>
          <div className="container">
            <p style={{ fontSize:9, fontWeight:700, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".12em", marginBottom:7 }}>Brand</p>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap", alignItems:"center" }}>
              <button onClick={()=>setBrand("all")} style={{...brandPill(brand==="all"),padding:"6px 14px"}}>All Brands</button>
              {visibleBrands.map(b=>{
                const hasLogo = b.image && b.image !== PLACEHOLDER;
                return (
                  <button key={b.id} onClick={()=>setBrand(b.name)} style={{...brandPill(brand===b.name),padding:hasLogo?"5px 12px 5px 5px":"6px 14px"}}>
                    {hasLogo && (
                      <div style={{ width:24,height:24,borderRadius:"50%",overflow:"hidden",background:"#fff",border:"1px solid var(--border)" }}>
                        <img src={b.image} alt={b.name} style={{ width:"100%",height:"100%",objectFit:"contain",padding:2 }} onError={e=>e.target.src=PLACEHOLDER}/>
                      </div>
                    )}
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="container" style={{ padding:"28px 24px 72px" }}>
        {pageSlice.length === 0 ? (
          <div style={{ textAlign:"center", padding:"72px 0" }}>
            <div style={{ fontSize:52, marginBottom:14 }}>🔍</div>
            <h3 style={{ fontFamily:"Lora,serif", fontSize:22, marginBottom:8 }}>No products found</h3>
            <p style={{ color:"var(--ink-muted)", marginBottom:22 }}>Try adjusting your filters</p>
            <button onClick={clear} className="btn-primary">Clear All Filters</button>
          </div>
        ) : (
          <>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16 }}>
              {pageSlice.map(p=><ProductCard key={p.id} product={p}/>)}
            </div>
            <Pagination page={page} total={total} perPage={PER_PAGE} onChange={p=>{setPage(p);scrollTop();}}/>
          </>
        )}
      </div>
    </div>
  );
}
