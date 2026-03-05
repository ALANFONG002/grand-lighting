import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, ChevronRight, MessageCircle, Phone, ShieldCheck, Truck, ZoomIn, X } from "lucide-react";
import { useStore, getBadgeClass, PLACEHOLDER } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const WA = "60129889593";

// Image Lightbox
function Lightbox({ src, onClose }) {
  return (
    <div className="lightbox" onClick={onClose}>
      <button onClick={onClose} style={{ position:"fixed", top:20, right:24, background:"rgba(255,255,255,.15)", border:"none", color:"#fff", width:42, height:42, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", zIndex:1 }}>
        <X size={20}/>
      </button>
      <img src={src} alt="Full view" onClick={e => e.stopPropagation()}/>
    </div>
  );
}

// Image Gallery
function Gallery({ images }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const imgs = images && images.length > 0 ? images : [PLACEHOLDER];

  return (
    <div>
      {/* Main image */}
      <div style={{ position:"relative", borderRadius:20, overflow:"hidden", border:"1.5px solid var(--border)", background:"var(--bg-subtle)" }}>
        <img
          src={imgs[active]}
          alt="product"
          style={{ width:"100%", aspectRatio:"1", objectFit:"contain", cursor:"zoom-in", display:"block" }}
          onError={e => e.target.src = PLACEHOLDER}
          onClick={() => setLightbox(imgs[active])}
        />
        <button onClick={() => setLightbox(imgs[active])} style={{ position:"absolute", bottom:12, right:12, background:"rgba(255,255,255,.85)", backdropFilter:"blur(4px)", border:"1px solid var(--border)", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:600, color:"var(--ink)", display:"flex", alignItems:"center", gap:5, cursor:"pointer" }}>
          <ZoomIn size={13}/> Zoom
        </button>
        {/* Nav arrows if multiple */}
        {imgs.length > 1 && (
          <>
            <button onClick={() => setActive(i => (i - 1 + imgs.length) % imgs.length)}
              style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", background:"rgba(255,255,255,.85)", border:"1px solid var(--border)", borderRadius:"50%", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16, color:"var(--ink)" }}>‹</button>
            <button onClick={() => setActive(i => (i + 1) % imgs.length)}
              style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"rgba(255,255,255,.85)", border:"1px solid var(--border)", borderRadius:"50%", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16, color:"var(--ink)" }}>›</button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {imgs.length > 1 && (
        <div className="gallery-thumbs">
          {imgs.map((src, i) => (
            <img key={i} src={src} alt={`thumb-${i}`}
              className={`gallery-thumb ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              onError={e => e.target.src = PLACEHOLDER}
            />
          ))}
        </div>
      )}

      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)}/>}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { getBySlug, products } = useStore();
  const product = getBySlug(slug);

  // Variation selections: { [variationIndex]: optionValue }
  const [selections, setSelections] = useState({});

  if (!product) return (
    <div style={{ paddingTop:120, textAlign:"center" }}>
      <h2>Product not found</h2>
      <Link to="/shop" className="btn-primary" style={{ display:"inline-flex", marginTop:20 }}>Back to Shop</Link>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const disc = product.orig ? Math.round((1 - product.price / product.orig) * 100) : null;

  // Compute displayed price: last selected option that has a price override wins
  const activePrice = (() => {
    if (!product.variations) return product.price;
    let overridePrice = null;
    product.variations.forEach((v, vi) => {
      const sel = selections[vi];
      if (!sel) return;
      const opt = v.options.find(o => o.value === sel);
      if (opt && opt.price !== null && opt.price !== undefined) {
        overridePrice = opt.price;
      }
    });
    return overridePrice !== null ? overridePrice : product.price;
  })();

  // Build WhatsApp message with selected variations and active price
  const varText = product.variations && product.variations.length > 0
    ? "\n" + product.variations.map((v, i) => {
        const sel = selections[i];
        const opt = sel ? v.options.find(o => o.value === sel) : null;
        return `${v.name}: ${opt ? opt.label : "Not selected"}`;
      }).join("\n")
    : "";

  const waMsg = encodeURIComponent(
    `Hi Grand Lighting, I'm interested in:\n\n*${product.name}*\nPrice: RM ${activePrice.toFixed(2)}${varText}\n\nPlease provide more info. Thank you!`
  );
  const waLink = `https://wa.me/${WA}?text=${waMsg}`;

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ background:"#fff", borderBottom:"1px solid var(--border)", padding:"13px 0" }}>
        <div className="container" style={{ display:"flex", alignItems:"center", gap:8, fontSize:13 }}>
          <Link to="/shop" style={{ display:"flex", alignItems:"center", gap:5, color:"var(--ink-muted)", fontWeight:500, transition:"color .2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--red)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--ink-muted)"}
          ><ArrowLeft size={13}/> Shop</Link>
          <ChevronRight size={13} style={{ color:"var(--border-strong)" }}/>
          <Link to={`/shop?category=${product.category}`} style={{ color:"var(--ink-muted)", fontWeight:500, transition:"color .2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--red)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--ink-muted)"}
          >{product.category}</Link>
          <ChevronRight size={13} style={{ color:"var(--border-strong)" }}/>
          <span style={{ color:"var(--ink-secondary)", fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:200 }}>{product.name}</span>
        </div>
      </div>

      <div className="container" style={{ padding:"40px 28px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, alignItems:"start" }} className="grid-2">

          {/* Gallery */}
          <Gallery images={product.images}/>

          {/* Details */}
          <div>
            <p style={{ color:"var(--ink-muted)", fontSize:11, textTransform:"uppercase", letterSpacing:".12em", fontWeight:700, marginBottom:6 }}>
              {product.category}{product.brand ? ` · ${product.brand}` : ""}
            </p>
            <h1 style={{ fontFamily:"Lora,serif", fontSize:"clamp(22px,3vw,34px)", fontWeight:700, marginBottom:14, lineHeight:1.2 }}>{product.name}</h1>

            {/* Rating */}
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:18, paddingBottom:18, borderBottom:"1px solid var(--border)" }}>
              <div style={{ display:"flex", gap:3 }}>
                {[...Array(5)].map((_,i) => (
                  <Star key={i} size={15} fill={i < Math.round(product.rating) ? "var(--red)" : "none"}
                    style={{ color: i < Math.round(product.rating) ? "var(--red)" : "var(--border-strong)" }}/>
                ))}
              </div>
              <span style={{ fontWeight:700, fontSize:14, color:"var(--red)" }}>{product.rating}</span>
              <span style={{ color:"var(--ink-muted)", fontSize:13 }}>({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:10 }}>
                <div style={{ fontFamily:"Lora,serif", fontSize:38, fontWeight:700, color:"var(--ink)", transition:"all .2s" }}>
                  RM {activePrice.toFixed(2)}
                </div>
                {activePrice !== product.price && (
                  <div style={{ fontSize:13, color:"var(--ink-muted)", fontStyle:"italic" }}>
                    (base: RM {product.price.toFixed(2)})
                  </div>
                )}
              </div>
              {product.orig && (
                <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:4 }}>
                  <span style={{ color:"var(--ink-light)", fontSize:14, textDecoration:"line-through" }}>RM {product.orig.toFixed(2)}</span>
                  <span className="badge badge-sale">Save {disc}%</span>
                </div>
              )}
              {product.badge && <span className={`badge ${getBadgeClass(product.badge)}`} style={{ marginTop:8, display:"inline-block" }}>{product.badge}</span>}
            </div>

            <p style={{ color:"var(--ink-secondary)", fontSize:14, lineHeight:1.8, marginBottom:24 }}>{product.desc}</p>

            {/* Variations */}
            {product.variations && product.variations.length > 0 && (
              <div style={{ marginBottom:24 }}>
                {product.variations.slice(0, 2).map((variation, vi) => (
                  <div key={vi} style={{ marginBottom:18 }}>
                    <div style={{ fontWeight:700, fontSize:13, color:"var(--ink)", marginBottom:10 }}>
                      {variation.name}
                      {selections[vi] && (
                        <span style={{ fontWeight:400, color:"var(--red)", marginLeft:8 }}>
                          — {variation.options.find(o => o.value === selections[vi])?.label}
                        </span>
                      )}
                    </div>
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      {variation.options.map(opt => {
                        const hasPrice = opt.price !== null && opt.price !== undefined;
                        const isActive = selections[vi] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => setSelections(s => ({ ...s, [vi]: opt.value }))}
                            style={{
                              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                              padding:"8px 14px", borderRadius:9, border:"1.5px solid",
                              borderColor: isActive ? "var(--ink)" : "var(--border)",
                              background: isActive ? "var(--ink)" : "#fff",
                              color: isActive ? "#fff" : "var(--ink-secondary)",
                              cursor:"pointer", transition:"all .18s", gap:2, minWidth:64
                            }}
                          >
                            <span style={{ fontSize:13, fontWeight:700, lineHeight:1.2 }}>{opt.label}</span>
                            {hasPrice && (
                              <span style={{ fontSize:10, fontWeight:600, opacity:isActive ? 0.8 : 0.65, color: isActive ? "#fff" : "var(--red)" }}>
                                RM {opt.price.toFixed(2)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:24 }}>
              <a href={waLink} target="_blank" rel="noreferrer">
                <button className="btn-wa" style={{ width:"100%", justifyContent:"center", padding:"15px", fontSize:15 }}>
                  <MessageCircle size={18}/>Chat to Seller on WhatsApp
                </button>
              </a>
              <a href={`tel:+${WA}`}>
                <button className="btn-outline" style={{ width:"100%", justifyContent:"center", padding:"13px" }}>
                  <Phone size={15}/>Call: 012-988 9593
                </button>
              </a>
            </div>

            {/* Guarantees */}
            <div style={{ display:"flex", gap:20, paddingTop:16, borderTop:"1px solid var(--border)", flexWrap:"wrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <Truck size={14} style={{ color:"var(--red)" }}/><span style={{ color:"var(--ink-muted)", fontSize:12 }}>Free delivery above RM300</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <ShieldCheck size={14} style={{ color:"var(--red)" }}/><span style={{ color:"var(--ink-muted)", fontSize:12 }}>Genuine product guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {(product.specText || (product.specImages && product.specImages.length > 0)) && (
          <div style={{ marginTop:56, background:"#fff", border:"1.5px solid var(--border)", borderRadius:20, overflow:"hidden" }}>
            <div style={{ padding:"18px 28px", borderBottom:"1px solid var(--border)", background:"var(--bg-subtle)" }}>
              <h2 style={{ fontFamily:"Lora,serif", fontSize:20, fontWeight:700 }}>Product Specifications</h2>
            </div>
            <div style={{ padding:"28px" }}>
              {product.specText && (
                <div style={{ color:"var(--ink-secondary)", fontSize:14, lineHeight:1.9, whiteSpace:"pre-wrap", marginBottom: product.specImages?.length > 0 ? 28 : 0 }}>
                  {product.specText}
                </div>
              )}
              {product.specImages && product.specImages.length > 0 && (
                <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                  {product.specImages.map((src, i) => (
                    <div key={i} style={{ flex:"1 1 240px", maxWidth:380, borderRadius:12, overflow:"hidden", border:"1.5px solid var(--border)" }}>
                      <img src={src} alt={`spec-${i+1}`} style={{ width:"100%", display:"block" }} onError={e => e.target.src = PLACEHOLDER}/>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop:64 }}>
            <h2 style={{ fontFamily:"Lora,serif", fontSize:26, fontWeight:700, marginBottom:28 }}>You May Also Like</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:18 }}>
              {related.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
