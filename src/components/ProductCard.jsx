import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, MessageCircle } from "lucide-react";
import { getBadgeClass, PLACEHOLDER } from "../context/StoreContext";

const WA = "60129889593";

export default function ProductCard({ product }) {
  const [hover, setHover] = useState(false);
  const disc    = product.orig ? Math.round((1 - product.price / product.orig) * 100) : null;
  const mainImg = (product.images && product.images[0]) || PLACEHOLDER;
  const waMsg   = encodeURIComponent(
    `Hi Grand Lighting, I'm interested in:\n\n*${product.name}*\nPrice: RM ${product.price.toFixed(2)}\n\nPlease provide more info. Thank you!`
  );
  const slug = product.slug || String(product.id);

  return (
    <Link to={`/product/${slug}`}>
      <div
        className="card"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ overflow:"hidden" }}
      >
        {/* Square image — objectFit:contain so full product is always visible */}
        <div style={{ width:"100%", paddingTop:"100%", position:"relative", background:"var(--bg-subtle)" }}>
          <img
            src={mainImg}
            alt={product.name}
            style={{
              position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"contain", padding:12,
              transition:"transform .4s ease",
              transform: hover ? "scale(1.04)" : "scale(1)"
            }}
            onError={e => { e.target.src = PLACEHOLDER; }}
          />
          {/* Badges */}
          <div style={{ position:"absolute", top:10, left:10, display:"flex", flexDirection:"column", gap:5 }}>
            {product.badge && <span className={`badge ${getBadgeClass(product.badge)}`}>{product.badge}</span>}
            {disc && <span className="badge badge-sale">-{disc}%</span>}
          </div>
          {/* Multiple photos indicator */}
          {product.images && product.images.length > 1 && (
            <div style={{ position:"absolute", bottom:8, right:8, background:"rgba(0,0,0,.5)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:100 }}>
              +{product.images.length - 1} photos
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding:"13px 15px 15px", borderTop:"1px solid var(--border)" }}>
          <p style={{ color:"var(--ink-muted)", fontSize:10, textTransform:"uppercase", letterSpacing:".1em", marginBottom:4, fontWeight:700 }}>
            {product.category}{product.brand ? ` · ${product.brand}` : ""}
          </p>
          <h3 style={{
            fontFamily:"Montserrat,sans-serif", fontSize:13, fontWeight:700, color:"var(--ink)",
            marginBottom:7, lineHeight:1.4,
            display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden"
          }}>{product.name}</h3>

          {product.variations && product.variations.length > 0 && (
            <p style={{ color:"var(--ink-muted)", fontSize:11, marginBottom:7 }}>
              {product.variations.map(v => v.name).join(" · ")} available
            </p>
          )}

          <div style={{ display:"flex", gap:3, marginBottom:9 }}>
            {[...Array(5)].map((_,i) => (
              <Star key={i} size={11}
                fill={i < Math.round(product.rating) ? "var(--red)" : "none"}
                style={{ color: i < Math.round(product.rating) ? "var(--red)" : "var(--border-strong)" }}
              />
            ))}
            <span style={{ color:"var(--ink-muted)", fontSize:11, marginLeft:3 }}>
              {product.rating} ({product.reviews})
            </span>
          </div>

          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", gap:8 }}>
            <div>
              <div style={{ fontFamily:"Lora,serif", fontSize:18, fontWeight:700, color:"var(--ink)" }}>
                RM {product.price.toFixed(2)}
              </div>
              {product.orig && (
                <div style={{ color:"var(--ink-light)", fontSize:11, textDecoration:"line-through" }}>
                  RM {product.orig.toFixed(2)}
                </div>
              )}
            </div>
            <a href={`https://wa.me/${WA}?text=${waMsg}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
              <button style={{
                display:"flex", alignItems:"center", gap:5, padding:"7px 11px",
                background: hover ? "#25D366" : "rgba(37,211,102,.1)",
                color: hover ? "#fff" : "#1a9e52",
                border:"1.5px solid", borderColor: hover ? "#25D366" : "rgba(37,211,102,.3)",
                borderRadius:9, fontSize:12, fontWeight:700, transition:"all .2s", flexShrink:0
              }}>
                <MessageCircle size={13}/>Chat
              </button>
            </a>
          </div>
        </div>
      </div>
    </Link>
  );
}
