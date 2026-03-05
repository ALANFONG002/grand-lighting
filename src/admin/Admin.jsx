import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard, Tag, Layers, Package, Plus, Pencil, Trash2,
  X, ArrowLeft, Search, AlertTriangle, CheckCircle, LogOut, ImageIcon
} from "lucide-react";
import { useStore, getBadgeClass, PLACEHOLDER } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";
import { useToast, Toasts } from "../components/Toast";
import { SingleImageUpload, MultiImageUpload } from "../components/ImageUpload";
import Pagination from "../components/Pagination";
import { LOGO_B64 } from "../assets/logo";

const BADGES = ["","Bestseller","Premium","New","Sale","Smart","Industrial","Popular"];

// ── Shared UI helpers ────────────────────────────────────────────────────────
function Modal({ title, onClose, children, footer, large }) {
  return (
    <div className="modal-overlay">
      <div className={`modal-box ${large ? "modal-box-lg" : ""}`}>
        <div className="modal-header">
          <h3 style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700, fontSize:16, color:"var(--ink)" }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none", color:"var(--ink-muted)", padding:4 }}><X size={18}/></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

function ConfirmDelete({ name, onConfirm, onCancel }) {
  return (
    <Modal title="Confirm Delete" onClose={onCancel} footer={
      <><button className="btn-outline btn-sm" onClick={onCancel}>Cancel</button>
        <button className="btn-danger btn-sm" style={{ padding:"8px 18px" }} onClick={onConfirm}><Trash2 size={13}/> Delete</button></>
    }>
      <div style={{ textAlign:"center", padding:"12px 0" }}>
        <AlertTriangle size={40} style={{ color:"var(--red)", margin:"0 auto 14px" }}/>
        <p style={{ color:"var(--ink-secondary)", fontSize:14, lineHeight:1.6 }}>
          Delete <strong style={{ color:"var(--ink)" }}>"{name}"</strong>?<br/>This cannot be undone.
        </p>
      </div>
    </Modal>
  );
}

function ActionBtns({ onEdit, onDel }) {
  return (
    <div style={{ display:"flex", gap:6 }}>
      <button onClick={onEdit} style={{ width:30, height:30, borderRadius:7, background:"var(--red-pale)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--red)", cursor:"pointer" }}><Pencil size={13}/></button>
      <button onClick={onDel}  style={{ width:30, height:30, borderRadius:7, background:"var(--red-pale)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--red)", cursor:"pointer" }}><Trash2 size={13}/></button>
    </div>
  );
}

function ImgCell({ src, size=36 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:8, overflow:"hidden", border:"1.5px solid var(--border)", background:"var(--bg-subtle)", flexShrink:0 }}>
      {src && src !== PLACEHOLDER
        ? <img src={src} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={e => e.target.src=PLACEHOLDER}/>
        : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}><ImageIcon size={14} style={{ color:"var(--ink-light)" }}/></div>
      }
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// DASHBOARD
// ═════════════════════════════════════════════════════════════
function Dashboard() {
  const { products, categories, brands } = useStore();
  return (
    <div>
      <h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700, marginBottom:24 }}>Dashboard</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:32 }}>
        {[
          { label:"Total Products", value:products.length, color:"var(--ink)", bg:"var(--red-pale)" },
          { label:"Categories",     value:categories.length, color:"var(--red)", bg:"var(--red-pale)" },
          { label:"Brands",         value:brands.length, color:"var(--green)", bg:"var(--green-pale)" },
          { label:"Featured",       value:products.filter(p=>["Bestseller","Premium","New"].includes(p.badge)).length, color:"#6b3fcc", bg:"#f5f0ff" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} style={{ background:bg, border:"1.5px solid var(--border)", borderRadius:14, padding:"20px 18px" }}>
            <div style={{ fontFamily:"Lora,serif", fontSize:30, fontWeight:700, color, marginBottom:4 }}>{value}</div>
            <div style={{ color:"var(--ink-muted)", fontSize:12, fontWeight:600 }}>{label}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontFamily:"Lora,serif", fontSize:18, fontWeight:700, marginBottom:14 }}>Products by Category</h3>
      <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:14, overflow:"hidden" }}>
        {categories.map((c, i) => {
          const count = products.filter(p => p.category === c.id).length;
          return (
            <div key={c.id} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 18px", borderBottom:i<categories.length-1?"1px solid var(--border)":"none" }}>
              <ImgCell src={c.image} size={32}/>
              <span style={{ flex:1, fontWeight:600, fontSize:14, color:"var(--ink)" }}>{c.name}</span>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:80, height:5, background:"var(--bg-muted)", borderRadius:3, overflow:"hidden" }}>
                  <div style={{ width:`${Math.min(100, (count/Math.max(products.length,1))*400)}%`, height:"100%", background:"var(--red)", borderRadius:3 }}/>
                </div>
                <span style={{ fontWeight:700, fontSize:13, color:"var(--ink)", minWidth:18 }}>{count}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop:20, background:"var(--red-pale)", border:"1.5px solid var(--red-border)", borderRadius:14, padding:"16px 20px" }}>
        <p style={{ fontWeight:700, fontSize:14, color:"var(--red)", marginBottom:4 }}>ℹ️ Data Persistence</p>
        <p style={{ color:"#8a5200", fontSize:13, lineHeight:1.6 }}>
          Changes are stored in-memory and reset on page refresh. Connect Firebase or Supabase for permanent storage. See README for details.
        </p>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// CATEGORIES
// ═════════════════════════════════════════════════════════════
function CategoriesPanel() {
  const { categories, addCategory, updateCategory, deleteCategory } = useStore();
  const { toasts, show: toast } = useToast();
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({ id:"", name:"", image:PLACEHOLDER, desc:"" });
  const [page, setPage]   = useState(1);
  const CAT_PER_PAGE = 8;
  const set = k => e => setForm(f => ({ ...f, [k]:e.target.value }));

  const openAdd  = () => { setForm({ id:"", name:"", image:PLACEHOLDER, desc:"" }); setModal("add"); };
  const openEdit = c  => { setForm({ ...c }); setModal({ edit:c }); };
  const openDel  = c  => setModal({ del:c });

  const handleSave = () => {
    if (!form.name.trim()) return;
    const item = { ...form, id: form.id || form.name.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"") };
    if (modal === "add") { addCategory(item); toast("Category added!"); }
    else { updateCategory(item); toast("Category updated!"); }
    setModal(null);
  };

  const handleDel = (id, name) => { deleteCategory(id); toast(`"${name}" deleted`, "error"); setModal(null); };
  const pageSlice = categories.slice((page-1)*CAT_PER_PAGE, page*CAT_PER_PAGE);

  const FormContent = (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      <SingleImageUpload label="Category Image" value={form.image} onChange={v => setForm(f=>({...f,image:v}))} hint="Recommended: 600×400px" size={100}/>
      <div><label className="form-label">Category Name *</label><input value={form.name} onChange={set("name")} className="input" placeholder="e.g. Outdoor Lighting"/></div>
      <div><label className="form-label">ID (auto-generated if blank)</label><input value={form.id} onChange={set("id")} className="input" placeholder="e.g. outdoor-lighting"/></div>
      <div><label className="form-label">Description</label><input value={form.desc} onChange={set("desc")} className="input" placeholder="Short description shown on homepage"/></div>
    </div>
  );

  return (
    <div>
      <Toasts toasts={toasts}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div><h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700 }}>Categories</h2><p style={{ color:"var(--ink-muted)", fontSize:13 }}>{categories.length} categories</p></div>
        <button className="btn-primary btn-sm" style={{ padding:"10px 20px" }} onClick={openAdd}><Plus size={14}/> Add Category</button>
      </div>

      <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
        <table className="data-table">
          <thead><tr><th style={{width:52}}>Image</th><th>Name</th><th className="hide-sm">ID</th><th className="hide-md">Description</th><th style={{width:90}}>Actions</th></tr></thead>
          <tbody>
            {pageSlice.map(c => (
              <tr key={c.id}>
                <td><ImgCell src={c.image} size={40}/></td>
                <td style={{ fontWeight:700, color:"var(--ink)" }}>{c.name}</td>
                <td className="hide-sm"><code style={{ background:"var(--bg-subtle)", padding:"2px 8px", borderRadius:5, fontSize:11 }}>{c.id}</code></td>
                <td className="hide-md" style={{ maxWidth:200, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.desc}</td>
                <td><ActionBtns onEdit={() => openEdit(c)} onDel={() => openDel(c)}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} total={categories.length} perPage={CAT_PER_PAGE} onChange={setPage}/>

      {(modal === "add" || modal?.edit) && (
        <Modal title={modal === "add" ? "Add Category" : "Edit Category"} onClose={() => setModal(null)}
          footer={<><button className="btn-outline btn-sm" onClick={() => setModal(null)}>Cancel</button><button className="btn-primary btn-sm" style={{padding:"8px 20px"}} onClick={handleSave}><CheckCircle size={13}/> Save</button></>}
        >{FormContent}</Modal>
      )}
      {modal?.del && <ConfirmDelete name={modal.del.name} onConfirm={() => handleDel(modal.del.id, modal.del.name)} onCancel={() => setModal(null)}/>}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// BRANDS
// ═════════════════════════════════════════════════════════════
function BrandsPanel() {
  const { brands, addBrand, updateBrand, deleteBrand } = useStore();
  const { toasts, show: toast } = useToast();
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({ name:"", image:PLACEHOLDER });
  const [page, setPage]   = useState(1);
  const BRAND_PER_PAGE = 12;

  const openAdd  = () => { setForm({ name:"", image:PLACEHOLDER }); setModal("add"); };
  const openEdit = b  => { setForm({ ...b }); setModal({ edit:b }); };
  const openDel  = b  => setModal({ del:b });

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (modal === "add") { addBrand(form); toast("Brand added!"); }
    else { updateBrand(form); toast("Brand updated!"); }
    setModal(null);
  };
  const handleDel = (id, name) => { deleteBrand(id); toast(`"${name}" deleted`, "error"); setModal(null); };
  const pageSlice = brands.slice((page-1)*BRAND_PER_PAGE, page*BRAND_PER_PAGE);

  const FormContent = (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      <SingleImageUpload label="Brand Logo" value={form.image} onChange={v => setForm(f=>({...f,image:v}))} hint="Transparent PNG or white bg recommended" size={90}/>
      <div><label className="form-label">Brand Name *</label><input value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} className="input" placeholder="e.g. Samsung"/></div>
    </div>
  );

  return (
    <div>
      <Toasts toasts={toasts}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div><h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700 }}>Brands</h2><p style={{ color:"var(--ink-muted)", fontSize:13 }}>{brands.length} brands</p></div>
        <button className="btn-primary btn-sm" style={{ padding:"10px 20px" }} onClick={openAdd}><Plus size={14}/> Add Brand</button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:12 }}>
        {pageSlice.map(b => (
          <div key={b.id} style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:12, padding:"14px 16px", display:"flex", alignItems:"center", gap:12 }}>
            <ImgCell src={b.image} size={44}/>
            <span style={{ fontWeight:700, fontSize:14, color:"var(--ink)", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{b.name}</span>
            <ActionBtns onEdit={() => openEdit(b)} onDel={() => openDel(b)}/>
          </div>
        ))}
      </div>
      <Pagination page={page} total={brands.length} perPage={BRAND_PER_PAGE} onChange={setPage}/>

      {(modal === "add" || modal?.edit) && (
        <Modal title={modal === "add" ? "Add Brand" : "Edit Brand"} onClose={() => setModal(null)}
          footer={<><button className="btn-outline btn-sm" onClick={() => setModal(null)}>Cancel</button><button className="btn-primary btn-sm" style={{padding:"8px 20px"}} onClick={handleSave}><CheckCircle size={13}/> Save</button></>}
        >{FormContent}</Modal>
      )}
      {modal?.del && <ConfirmDelete name={modal.del.name} onConfirm={() => handleDel(modal.del.id, modal.del.name)} onCancel={() => setModal(null)}/>}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// VARIATIONS EDITOR (sub-component for ProductForm)
// ═════════════════════════════════════════════════════════════
function VariationsEditor({ variations, onChange }) {
  const addVar = () => {
    if (variations.length >= 2) return;
    onChange([...variations, { name:"", options:[{ label:"", value:"" }] }]);
  };
  const removeVar = i => onChange(variations.filter((_,idx) => idx !== i));
  const updateVar = (i, key, val) => onChange(variations.map((v,idx) => idx===i ? {...v,[key]:val} : v));
  const addOpt    = i => onChange(variations.map((v,idx) => idx===i ? {...v, options:[...v.options,{label:"",value:"",price:null}]} : v));
  const removeOpt = (vi,oi) => onChange(variations.map((v,idx) => idx===vi ? {...v,options:v.options.filter((_,j)=>j!==oi)} : v));
  const updateOpt = (vi,oi,key,val) => onChange(variations.map((v,idx) => idx===vi ? {...v,options:v.options.map((o,j)=>j===oi?{...o,[key]:val}:o)} : v));

  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
        <div>
          <label className="form-label" style={{ marginBottom:2 }}>Product Variations</label>
          <p className="form-hint" style={{ marginTop:0 }}>Min 1, max 2 variations (e.g. Colour, Size)</p>
        </div>
        {variations.length < 2 && (
          <button type="button" onClick={addVar} className="btn-ghost btn-sm"><Plus size={12}/> Add Variation</button>
        )}
      </div>

      {variations.map((v, vi) => (
        <div key={vi} style={{ background:"var(--bg-subtle)", border:"1.5px solid var(--border)", borderRadius:12, padding:"16px", marginBottom:12 }}>
          <div style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:12 }}>
            <div style={{ flex:1 }}>
              <label className="form-label">Variation Name</label>
              <input value={v.name} onChange={e => updateVar(vi,"name",e.target.value)} className="input" placeholder="e.g. Colour, Size, Wattage" style={{ height:38 }}/>
            </div>
            <button type="button" onClick={() => removeVar(vi)} style={{ marginTop:22, width:32, height:32, background:"var(--red-pale)", border:"1.5px solid #ffc5c5", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:"var(--red)", cursor:"pointer", flexShrink:0 }}>
              <X size={13}/>
            </button>
          </div>

          <label className="form-label">Options <span style={{ fontWeight:400, textTransform:"none", color:"var(--ink-light)" }}>(Label · Value · Price override — leave Price blank to use base price)</span></label>
          {v.options.map((opt, oi) => (
            <div key={oi} style={{ display:"flex", gap:8, marginBottom:8, alignItems:"center" }}>
              <input value={opt.label} onChange={e => updateOpt(vi,oi,"label",e.target.value)} className="input" placeholder="Label (e.g. White)" style={{ height:36, flex:2 }}/>
              <input value={opt.value} onChange={e => updateOpt(vi,oi,"value",e.target.value)} className="input" placeholder="Value (e.g. white)" style={{ height:36, flex:1, fontFamily:"monospace", fontSize:12 }}/>
              <div style={{ position:"relative", flex:"0 0 110px" }}>
                <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", fontSize:12, color:"var(--ink-muted)", fontWeight:600, pointerEvents:"none" }}>RM</span>
                <input
                  type="number"
                  value={opt.price === null || opt.price === undefined ? "" : opt.price}
                  onChange={e => updateOpt(vi,oi,"price", e.target.value === "" ? null : parseFloat(e.target.value))}
                  className="input"
                  placeholder="—"
                  title="Price override for this option"
                  style={{ height:36, paddingLeft:30, fontSize:12 }}
                  step="0.01" min="0"
                />
              </div>
              {v.options.length > 1 && (
                <button type="button" onClick={() => removeOpt(vi,oi)} style={{ width:28, height:28, background:"var(--red-pale)", border:"1px solid #ffc5c5", borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", color:"var(--red)", cursor:"pointer", flexShrink:0 }}>
                  <X size={11}/>
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => addOpt(vi)} className="btn-ghost btn-sm" style={{ marginTop:4 }}><Plus size={11}/> Add Option</button>
        </div>
      ))}

      {variations.length === 0 && (
        <div style={{ border:"2px dashed var(--border-strong)", borderRadius:12, padding:"20px", textAlign:"center", color:"var(--ink-muted)", fontSize:13 }}>
          No variations yet. Click "Add Variation" above.<br/>
          <span style={{ fontSize:11 }}>At least 1 variation is recommended.</span>
        </div>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// PRODUCTS
// ═════════════════════════════════════════════════════════════
const EMPTY_PRODUCT = { name:"", category:"lighting", brand:"", price:"", orig:"", badge:"", images:[], specText:"", specImages:[], desc:"", rating:"4.5", reviews:"0", variations:[{ name:"", options:[{label:"",value:"",price:null}] }] };

function ProductsPanel() {
  const { products, categories, brands, addProduct, updateProduct, deleteProduct } = useStore();
  const { toasts, show: toast } = useToast();
  const [modal, setModal]       = useState(null);
  const [search, setSearch]     = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [page, setPage]         = useState(1);
  const [form, setForm]         = useState(EMPTY_PRODUCT);
  const set = k => e => setForm(f => ({ ...f, [k]:e.target.value }));
  const PROD_PER_PAGE = 10;

  const filtered = products
    .filter(p => filterCat === "all" || p.category === filterCat)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()));

  // Reset page on filter change
  const handleSearch = (v) => { setSearch(v); setPage(1); };
  const handleCat    = (v) => { setFilterCat(v); setPage(1); };

  const pageSlice = filtered.slice((page-1)*PROD_PER_PAGE, page*PROD_PER_PAGE);

  const openAdd = () => {
    setForm({ ...EMPTY_PRODUCT, category: categories[0]?.id || "lighting", variations:[{name:"",options:[{label:"",value:""}]}] });
    setModal("add");
  };
  const openEdit = p => {
    setForm({ ...p, price:String(p.price), orig:p.orig ? String(p.orig) : "", badge:p.badge||"", rating:String(p.rating), reviews:String(p.reviews), images:p.images||[], specImages:p.specImages||[], variations:(p.variations||[{name:"",options:[{label:"",value:"",price:null}]}]).map(v => ({ ...v, options: v.options.map(o => ({ label:o.label||"", value:o.value||"", price: o.price !== undefined ? o.price : null })) })) });
    setModal({ edit:p });
  };
  const openDel = p => setModal({ del:p });

  const handleSave = () => {
    if (!form.name.trim() || !form.price) return;
    // Clean up empty variation options, preserve price
    const cleanVars = form.variations
      .filter(v => v.name.trim())
      .map(v => ({ ...v, options: v.options.filter(o => o.label.trim()).map(o => ({ label:o.label, value:o.value||o.label.toLowerCase().replace(/\s+/g,"-"), price: (o.price !== null && o.price !== undefined && o.price !== "") ? parseFloat(o.price) : null })) }))
      .filter(v => v.options.length > 0)
      .slice(0, 2);

    const item = {
      ...form,
      price:      parseFloat(form.price) || 0,
      orig:       form.orig ? parseFloat(form.orig) : null,
      badge:      form.badge || null,
      rating:     parseFloat(form.rating) || 4.5,
      reviews:    parseInt(form.reviews) || 0,
      images:     form.images || [],
      specImages: (form.specImages || []).slice(0, 3),
      variations: cleanVars,
    };

    if (modal === "add") { addProduct(item); toast("Product added!"); }
    else { updateProduct({ ...modal.edit, ...item }); toast("Product updated!"); }
    setModal(null);
  };

  const handleDel = (id, name) => { deleteProduct(id); toast(`"${name}" deleted`,"error"); setModal(null); };

  const ProductForm = (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      {/* Product images */}
      <MultiImageUpload images={form.images||[]} onChange={imgs => setForm(f=>({...f,images:imgs}))} max={9} label="Product Images (max 9 — first is main photo)"/>

      {/* Name */}
      <div><label className="form-label">Product Name *</label><input value={form.name} onChange={set("name")} className="input" placeholder="e.g. LED Panel Light 60×60cm"/></div>

      {/* Category + Brand */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        <div>
          <label className="form-label">Category *</label>
          <select value={form.category} onChange={set("category")} className="input">
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Brand</label>
          <select value={form.brand} onChange={set("brand")} className="input">
            <option value="">— Select Brand —</option>
            {brands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
          </select>
        </div>
      </div>

      {/* Price */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        <div>
          <label className="form-label">Price (RM) *</label>
          <input type="number" value={form.price} onChange={set("price")} className="input" placeholder="0.00" step="0.01" min="0"/>
        </div>
        <div>
          <label className="form-label">Original Price (for sale badge)</label>
          <input type="number" value={form.orig} onChange={set("orig")} className="input" placeholder="Leave blank if no discount" step="0.01" min="0"/>
        </div>
      </div>

      {/* Badge */}
      <div>
        <label className="form-label">Badge</label>
        <select value={form.badge} onChange={set("badge")} className="input">
          {BADGES.map(b => <option key={b} value={b}>{b || "— No Badge —"}</option>)}
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="form-label">Short Description</label>
        <textarea value={form.desc} onChange={set("desc")} className="input" rows={3} placeholder="Brief product description shown on listing cards" style={{ resize:"vertical" }}/>
      </div>

      {/* Specifications */}
      <div>
        <label className="form-label">Product Specifications <span style={{ fontWeight:400, textTransform:"none", color:"var(--ink-light)" }}>(max 3000 characters)</span></label>
        <textarea
          value={form.specText}
          onChange={e => { if (e.target.value.length <= 3000) set("specText")(e); }}
          className="input" rows={8}
          placeholder={"Write full product specs, features, and details here...\n\nExample:\nWattage: 40W\nLumens: 4000lm\nColour Temperature: 4000K Neutral White\nSize: 600×600mm\nIP Rating: IP40\nLifespan: 50,000 hours\nWarranty: 2 Years"}
          style={{ resize:"vertical", fontFamily:"Montserrat,sans-serif", lineHeight:1.6 }}
        />
        <p className="form-hint">{(form.specText||"").length}/3000 characters</p>
      </div>

      {/* Spec images */}
      <div>
        <label className="form-label">Specification Images <span style={{ fontWeight:400, textTransform:"none", color:"var(--ink-light)" }}>(max 3)</span></label>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          {(form.specImages||[]).map((src, i) => (
            <div key={i} className="spec-img-item">
              <img src={src} alt={`spec-${i}`} onError={e => e.target.src=PLACEHOLDER}/>
              <button className="spec-img-remove" onClick={() => setForm(f => ({ ...f, specImages:f.specImages.filter((_,j)=>j!==i) }))}><X size={10}/></button>
            </div>
          ))}
          {(form.specImages||[]).length < 3 && (
            <label style={{ width:120, height:90, borderRadius:10, border:"2px dashed var(--border-strong)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", cursor:"pointer", background:"var(--bg-subtle)", gap:4 }}>
              <Plus size={16} style={{ color:"var(--ink-muted)" }}/>
              <span style={{ color:"var(--ink-muted)", fontSize:11 }}>Add image</span>
              <input type="file" accept="image/*" style={{ display:"none" }} onChange={async e => {
                const file = e.target.files[0]; if (!file) return;
                const reader = new FileReader();
                reader.onload = ev => setForm(f => ({ ...f, specImages:[...(f.specImages||[]),ev.target.result].slice(0,3) }));
                reader.readAsDataURL(file); e.target.value="";
              }}/>
            </label>
          )}
        </div>
        <p className="form-hint">Technical diagrams, dimension charts, certification images</p>
      </div>

      {/* Variations */}
      <VariationsEditor variations={form.variations||[]} onChange={v => setForm(f=>({...f,variations:v}))}/>

      {/* Rating / Reviews */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        <div><label className="form-label">Rating (0–5)</label><input type="number" value={form.rating} onChange={set("rating")} className="input" step="0.1" min="0" max="5"/></div>
        <div><label className="form-label">Review Count</label><input type="number" value={form.reviews} onChange={set("reviews")} className="input" min="0"/></div>
      </div>
    </div>
  );

  return (
    <div>
      <Toasts toasts={toasts}/>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div><h2 style={{ fontFamily:"Lora,serif", fontSize:22, fontWeight:700 }}>Products</h2><p style={{ color:"var(--ink-muted)", fontSize:13 }}>{filtered.length} of {products.length} products</p></div>
        <button className="btn-primary btn-sm" style={{ padding:"10px 20px" }} onClick={openAdd}><Plus size={14}/> Add Product</button>
      </div>

      <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
        <div style={{ position:"relative", flex:1, minWidth:180 }}>
          <Search style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"var(--ink-muted)" }} size={14}/>
          <input value={search} onChange={e => handleSearch(e.target.value)} placeholder="Search products…" className="input" style={{ paddingLeft:36, height:38 }}/>
        </div>
        <select value={filterCat} onChange={e => handleCat(e.target.value)} className="input" style={{ width:"auto", height:38 }}>
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{width:48}}>Image</th>
              <th>Name</th>
              <th className="hide-sm">Category</th>
              <th className="hide-sm">Brand</th>
              <th>Price</th>
              <th className="hide-md">Variations</th>
              <th className="hide-md">Badge</th>
              <th style={{width:90}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={8} style={{ textAlign:"center", padding:"40px", color:"var(--ink-muted)" }}>No products found</td></tr>
            ) : pageSlice.map(p => (
              <tr key={p.id}>
                <td>
                  <ImgCell src={p.images?.[0]} size={40}/>
                </td>
                <td style={{ fontWeight:700, color:"var(--ink)", maxWidth:200 }}>
                  <div style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.name}</div>
                  <div style={{ color:"var(--ink-muted)", fontSize:11, fontWeight:400 }}>RM {p.price.toFixed(2)}</div>
                </td>
                <td className="hide-sm"><span style={{ background:"var(--red-pale)", color:"var(--red)", padding:"2px 9px", borderRadius:100, fontSize:11, fontWeight:700 }}>{p.category}</span></td>
                <td className="hide-sm" style={{ color:"var(--ink-secondary)", fontSize:13 }}>{p.brand||"—"}</td>
                <td style={{ fontWeight:700, color:"var(--ink)", fontFamily:"Lora,serif" }}>RM {p.price.toFixed(2)}</td>
                <td className="hide-md" style={{ color:"var(--ink-secondary)", fontSize:12 }}>
                  {p.variations?.filter(v=>v.name).map(v=>v.name).join(", ") || <span style={{ color:"var(--ink-light)" }}>—</span>}
                </td>
                <td className="hide-md">
                  {p.badge ? <span className={`badge ${getBadgeClass(p.badge)}`}>{p.badge}</span> : <span style={{ color:"var(--ink-light)", fontSize:12 }}>—</span>}
                </td>
                <td><ActionBtns onEdit={() => openEdit(p)} onDel={() => openDel(p)}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} total={filtered.length} perPage={PROD_PER_PAGE} onChange={setPage}/>      {(modal === "add" || modal?.edit) && (
        <Modal title={modal === "add" ? "Add New Product" : "Edit Product"} onClose={() => setModal(null)} large
          footer={<><button className="btn-outline btn-sm" onClick={() => setModal(null)}>Cancel</button><button className="btn-primary btn-sm" style={{padding:"8px 20px"}} onClick={handleSave}><CheckCircle size={13}/> Save Product</button></>}
        >{ProductForm}</Modal>
      )}
      {modal?.del && <ConfirmDelete name={modal.del.name} onConfirm={() => handleDel(modal.del.id, modal.del.name)} onCancel={() => setModal(null)}/>}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// MAIN ADMIN LAYOUT
// ═════════════════════════════════════════════════════════════
const TABS = [
  { id:"dashboard",  label:"Dashboard",  Icon:LayoutDashboard },
  { id:"products",   label:"Products",   Icon:Package },
  { id:"categories", label:"Categories", Icon:Layers },
  { id:"brands",     label:"Brands",     Icon:Tag },
];

export default function Admin() {
  const [tab, setTab] = useState("dashboard");
  const { logout }    = useAuth();

  return (
    <div style={{ background:"var(--bg-subtle)", minHeight:"100vh" }}>
      {/* Admin header */}
      <div style={{ background:"var(--ink)", padding:"14px 0", borderBottom:"2px solid var(--red)" }}>
        <div className="container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:36, height:36, borderRadius:9, background:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <img src={LOGO_B64} alt="GL" style={{ width:28, height:28, objectFit:"contain" }}/>
            </div>
            <div>
              <div style={{ fontFamily:"Lora,serif", fontWeight:700, fontSize:15, color:"#fff" }}>Grand Lighting — Admin</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,.4)", letterSpacing:".1em" }}>CATALOGUE MANAGEMENT</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <Link to="/" style={{ display:"flex", alignItems:"center", gap:6, color:"rgba(255,255,255,.6)", fontSize:13, fontWeight:600 }}>
              <ArrowLeft size={14}/> Website
            </Link>
            <button onClick={logout} style={{ display:"flex", alignItems:"center", gap:6, color:"rgba(255,255,255,.5)", fontSize:13, fontWeight:600, background:"none", padding:"6px 12px", border:"1px solid rgba(255,255,255,.15)", borderRadius:8, transition:"all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.color="#fff"; e.currentTarget.style.borderColor="rgba(255,255,255,.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.color="rgba(255,255,255,.5)"; e.currentTarget.style.borderColor="rgba(255,255,255,.15)"; }}
            >
              <LogOut size={14}/> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding:"24px 16px 60px" }}>
        {/* Mobile tab bar */}
        <div style={{ display:"none", gap:6, marginBottom:16, overflowX:"auto", paddingBottom:4 }} className="show-mobile-flex">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)} style={{
              display:"flex", flexDirection:"column", alignItems:"center", gap:4, padding:"8px 14px", borderRadius:10, flexShrink:0,
              background: tab===id ? "var(--red-pale)" : "var(--bg-subtle)",
              color: tab===id ? "var(--red)" : "var(--ink-secondary)",
              border: tab===id ? "1.5px solid var(--red-border)" : "1.5px solid var(--border)",
              fontSize:11, fontWeight:700, cursor:"pointer"
            }}>
              <Icon size={18}/>{label}
            </button>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", gap:24, alignItems:"start" }} className="admin-layout">
          {/* Sidebar - desktop */}
          <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, padding:"14px 12px", position:"sticky", top:24 }} className="hide-md">
            {TABS.map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setTab(id)} className={`admin-sidebar-link ${tab===id?"active":""}`}>
                <Icon size={16}/> {label}
              </button>
            ))}
            <div style={{ margin:"14px 0", borderTop:"1px solid var(--border)" }}/>
            <Link to="/shop">
              <button className="admin-sidebar-link"><Package size={16}/> View Shop</button>
            </Link>
          </div>

          {/* Content */}
          <div style={{ background:"#fff", border:"1.5px solid var(--border)", borderRadius:16, padding:"28px 20px" }}>
            {tab === "dashboard"  && <Dashboard/>}
            {tab === "products"   && <ProductsPanel/>}
            {tab === "categories" && <CategoriesPanel/>}
            {tab === "brands"     && <BrandsPanel/>}
          </div>
        </div>
      </div>
    </div>
  );
}
