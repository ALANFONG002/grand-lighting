import { useRef, useState } from "react";
import { Upload, X, ImageIcon } from "lucide-react";
import { readFileAsDataURL, readMultipleFiles } from "../hooks/useImageUpload";
import { PLACEHOLDER } from "../context/StoreContext";

// ── Single image uploader ─────────────────────────────────────────────────────
export function SingleImageUpload({ value, onChange, label = "Upload Image", hint = "", size = 120 }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const data = await readFileAsDataURL(file);
    onChange(data);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const isReal = value && value !== PLACEHOLDER && !value.includes("No Image");

  return (
    <div>
      {label && <label className="form-label">{label}</label>}
      <div style={{ display:"flex", gap:14, alignItems:"center", flexWrap:"wrap" }}>
        {/* Preview */}
        <div style={{ width:size, height:size, borderRadius:12, overflow:"hidden", border:"1.5px solid var(--border)", flexShrink:0, background:"var(--bg-subtle)" }}>
          {isReal
            ? <img src={value} alt="preview" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
            : <div className="img-placeholder"><ImageIcon size={24}/></div>
          }
        </div>

        {/* Drop zone */}
        <div
          className={`img-upload-zone ${drag ? "drag-over" : ""}`}
          style={{ flex:1, minWidth:140, minHeight:80 }}
          onDragOver={(e)=>{ e.preventDefault(); setDrag(true); }}
          onDragLeave={()=>setDrag(false)}
          onDrop={handleDrop}
          onClick={()=>ref.current.click()}
        >
          <Upload size={18} style={{ color:"var(--ink-muted)", margin:"0 auto 6px" }}/>
          <p style={{ color:"var(--ink-muted)", fontSize:12 }}>Click or drag image here</p>
          <p style={{ color:"var(--ink-light)", fontSize:11, marginTop:3 }}>JPG, PNG, WEBP</p>
          {hint && <p style={{ color:"var(--ink-light)", fontSize:11, marginTop:2 }}>{hint}</p>}
        </div>
      </div>
      <input ref={ref} type="file" accept="image/*" style={{ display:"none" }} onChange={async (e)=>{ if(e.target.files[0]) await handleFile(e.target.files[0]); e.target.value=""; }}/>
      {isReal && (
        <button onClick={()=>onChange(PLACEHOLDER)} style={{ marginTop:8, background:"none", color:"var(--ink-muted)", fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
          <X size={12}/> Remove image
        </button>
      )}
    </div>
  );
}

// ── Multi image uploader ──────────────────────────────────────────────────────
export function MultiImageUpload({ images = [], onChange, max = 9, label = "Product Images" }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);

  const addFiles = async (files) => {
    const arr = Array.from(files).filter(f => f.type.startsWith("image/")).slice(0, max - images.length);
    if (!arr.length) return;
    const newData = await readMultipleFiles(arr);
    onChange([...images, ...newData].slice(0, max));
  };

  const remove = (idx) => onChange(images.filter((_, i) => i !== idx));
  const setPrimary = (idx) => {
    const reordered = [...images];
    const [item] = reordered.splice(idx, 1);
    reordered.unshift(item);
    onChange(reordered);
  };

  return (
    <div>
      <label className="form-label">{label} <span style={{ color:"var(--ink-light)", fontWeight:400, textTransform:"none" }}>({images.length}/{max} — first image is primary)</span></label>

      {/* Thumbs */}
      <div className="img-thumb-grid">
        {images.map((src, i) => (
          <div key={i} className={`img-thumb ${i===0?"img-thumb-primary":""}`} title={i===0?"Primary image":"Click to set as primary"}>
            <img src={src} alt={`img-${i}`} onClick={()=>setPrimary(i)} style={{ cursor:"pointer" }}/>
            <button className="img-thumb-remove" onClick={()=>remove(i)}><X size={10}/></button>
            {i===0 && <div style={{ position:"absolute", bottom:2, left:2, background:"var(--red)", color:"#fff", fontSize:8, fontWeight:700, padding:"1px 5px", borderRadius:4 }}>MAIN</div>}
          </div>
        ))}

        {/* Add tile */}
        {images.length < max && (
          <div
            className={`img-thumb ${drag?"drag-over":""}`}
            style={{ background:"var(--bg-subtle)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:4, border:"2px dashed var(--border-strong)" }}
            onDragOver={(e)=>{ e.preventDefault(); setDrag(true); }}
            onDragLeave={()=>setDrag(false)}
            onDrop={(e)=>{ e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
            onClick={()=>ref.current.click()}
          >
            <Upload size={16} style={{ color:"var(--ink-muted)" }}/>
            <span style={{ color:"var(--ink-muted)", fontSize:10 }}>Add</span>
          </div>
        )}
      </div>

      <p className="form-hint">Click thumbnail to set as primary. Supports JPG, PNG, WEBP.</p>
      <input ref={ref} type="file" accept="image/*" multiple style={{ display:"none" }} onChange={async(e)=>{ await addFiles(e.target.files); e.target.value=""; }}/>
    </div>
  );
}

export default SingleImageUpload;
