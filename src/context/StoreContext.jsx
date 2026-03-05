import { createContext, useContext, useReducer } from "react";

// Placeholder image (grey box SVG data URL)
export const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f0f2f8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%23b0bad4'%3ENo Image%3C/text%3E%3C/svg%3E";

// ── BADGE MAP ──────────────────────────────────────────────────────────────────
const BADGE_MAP = { Bestseller:"amber", Premium:"amber", New:"new", Sale:"sale", Smart:"smart", Industrial:"ind", Popular:"pop" };
export const getBadgeClass = (b) => b ? `badge-${BADGE_MAP[b] || "amber"}` : "";

// ── INITIAL DATA ───────────────────────────────────────────────────────────────
const INIT_CATEGORIES = [
  { id:"lighting",   name:"Light Fixtures & Lamps",  image:PLACEHOLDER, desc:"LED panels, pendants, downlights & more" },
  { id:"cables",     name:"Cables & Wiring",          image:PLACEHOLDER, desc:"PVC, armoured & data cables" },
  { id:"switches",   name:"Switches & Sockets",       image:PLACEHOLDER, desc:"Modular, smart & weatherproof" },
  { id:"fans",       name:"Ceiling Fans",              image:PLACEHOLDER, desc:"DC motor, remote & LED combo fans" },
  { id:"smart",      name:"Smart Home",                image:PLACEHOLDER, desc:"Automation, sensors & LED strips" },
  { id:"industrial", name:"Industrial Supplies",       image:PLACEHOLDER, desc:"MCBs, contactors & distribution boards" },
];

const INIT_BRANDS = [
  { id:1, name:"Legrand",    image:PLACEHOLDER },
  { id:2, name:"Schneider",  image:PLACEHOLDER },
  { id:3, name:"Philips",    image:PLACEHOLDER },
  { id:4, name:"KDK",        image:PLACEHOLDER },
  { id:5, name:"Fanco",      image:PLACEHOLDER },
  { id:6, name:"Panasonic",  image:PLACEHOLDER },
  { id:7, name:"Osram",      image:PLACEHOLDER },
  { id:8, name:"3M",         image:PLACEHOLDER },
];

// variations: array of {
//   name: "Colour",
//   options: [{label:"White", value:"white", price: null}, {label:"Black", value:"black", price: 5.00}]
// }
// price on option: if set, overrides the base product price when that option is selected
// images: array of base64 strings (first is primary, max 9)
// specImages: array of base64 strings (max 3)
const INIT_PRODUCTS = [
  {
    id:1, slug:"aurora-slim-led-panel-60x60-1", category:"lighting", name:"Aurora Slim LED Panel 60×60", price:85.00, orig:110.00, rating:4.6, reviews:203, badge:"Sale",
    brand:"Philips", desc:"Ultra-slim recessed LED panel for offices. High CRI, flicker-free, 4000K neutral white. Energy-efficient design for commercial spaces.",
    images:[PLACEHOLDER,PLACEHOLDER], specText:"The Aurora Slim LED Panel delivers exceptional uniform illumination with a high colour rendering index (CRI>80), ensuring true colours are faithfully reproduced.\n\nKey Performance:\n- Wattage: 40W\n- Lumens: 4000lm\n- Colour Temperature: 4000K\n- Size: 600×600mm\n- IP Rating: IP40\n- Lifespan: 50,000 hours\n- Warranty: 2 Years",
    specImages:[],
    variations:[
      { name:"Colour Temperature", options:[{label:"Cool White 6500K",value:"6500k",price:null},{label:"Neutral White 4000K",value:"4000k",price:null},{label:"Warm White 3000K",value:"3000k",price:null}] }
    ]
  },
  {
    id:2, slug:"crystal-chandelier-8-arm-gold-2", category:"lighting", name:"Crystal Chandelier 8-Arm Gold", price:1299.00, orig:null, rating:4.9, reviews:56, badge:"Premium",
    brand:"Osram", desc:"K9 crystal chandelier with 8 arms & brass finish. Transforms any dining room into a statement piece.",
    images:[PLACEHOLDER], specText:"Premium K9 crystal chandelier with polished brass hardware.\n\nSpecifications:\n- Wattage: 8×E14 40W\n- Material: K9 Crystal + Brass\n- Finish: Gold\n- Diameter: 80cm\n- Height: Adjustable\n- Warranty: 3 Years",
    specImages:[],
    variations:[
      { name:"Size", options:[{label:"60cm Diameter",value:"60cm",price:1099.00},{label:"80cm Diameter",value:"80cm",price:1299.00}] }
    ]
  },
  {
    id:3, slug:"brushed-aluminum-pendant-light-3", category:"lighting", name:"Brushed Aluminum Pendant Light", price:289.00, orig:350.00, rating:4.8, reviews:124, badge:"Bestseller",
    brand:"Philips", desc:"Minimalist brushed aluminum pendant with warm 3000K LED — perfect over dining tables or kitchen islands.",
    images:[PLACEHOLDER,PLACEHOLDER],
    specText:"Wattage: 18W\nLumens: 1800lm\nColour Temp: 3000K\nMaterial: Brushed Aluminum\nCord Length: Adjustable 60–150cm\nWarranty: 2 Years",
    specImages:[],
    variations:[
      { name:"Finish", options:[{label:"Brushed Silver",value:"silver",price:289.00},{label:"Matte Black",value:"black",price:299.00},{label:"Rose Gold",value:"rose-gold",price:319.00}] },
      { name:"Cord Length", options:[{label:"60cm",value:"60cm",price:null},{label:"100cm",value:"100cm",price:null},{label:"150cm",value:"150cm",price:null}] }
    ]
  },
  {
    id:4, slug:"pvc-twin-earth-cable-25mm-4", category:"cables", name:"PVC Twin & Earth Cable 2.5mm", price:3.50, orig:null, rating:4.7, reviews:312, badge:"Popular",
    brand:"3M", desc:"Standard 2.5mm² PVC twin and earth cable for ring main circuits. BS6004 certified. Sold per metre.",
    images:[PLACEHOLDER],
    specText:"Size: 2.5mm²\nStandard: BS6004\nVoltage: 300/500V\nColour: Grey\nSold As: Per metre",
    specImages:[],
    variations:[
      { name:"Length", options:[{label:"1 metre",value:"1m",price:3.50},{label:"10 metres",value:"10m",price:32.00},{label:"100 metres (roll)",value:"100m",price:290.00}] }
    ]
  },
  {
    id:5, slug:"legrand-13a-dual-usb-socket-5", category:"switches", name:"Legrand 13A Dual USB Socket", price:28.00, orig:null, rating:4.9, reviews:445, badge:"Bestseller",
    brand:"Legrand", desc:"Premium 13A switched socket with USB-A + USB-C charging ports. Screwless design for easy installation.",
    images:[PLACEHOLDER,PLACEHOLDER],
    specText:"Rating: 13A 250V\nUSB: USB-A (5V/2.4A) + USB-C (5V/3A)\nFinish: White Gloss\nStandard: BS1363\nWarranty: 5 Years",
    specImages:[],
    variations:[
      { name:"Colour", options:[{label:"White",value:"white",price:28.00},{label:"Brushed Steel",value:"steel",price:35.00},{label:"Gold",value:"gold",price:42.00}] }
    ]
  },
  {
    id:6, slug:"kdk-56-dc-ceiling-fan-remote-6", category:"fans", name:"KDK 56\" DC Ceiling Fan + Remote", price:599.00, orig:699.00, rating:4.8, reviews:267, badge:"Sale",
    brand:"KDK", desc:"56-inch DC motor fan. Ultra-quiet operation (<35dB), 6-speed remote control, saves up to 70% energy vs AC motor fans.",
    images:[PLACEHOLDER,PLACEHOLDER,PLACEHOLDER],
    specText:"Blade Size: 56 inches\nMotor: DC 35W\nSpeeds: 6-speed (remote control)\nNoise Level: <35dB\nAir Volume: 230 m³/min\nWarranty: 5 Years",
    specImages:[],
    variations:[
      { name:"Blade Colour", options:[{label:"White",value:"white",price:null},{label:"Wooden Brown",value:"wood",price:null},{label:"Black",value:"black",price:null}] }
    ]
  },
  {
    id:7, slug:"smart-home-gateway-hub-7", category:"smart", name:"Smart Home Gateway Hub", price:349.00, orig:null, rating:4.6, reviews:93, badge:"New",
    brand:"Schneider", desc:"Central hub supporting Zigbee, Z-Wave & WiFi. Controls up to 100+ smart devices from one app.",
    images:[PLACEHOLDER],
    specText:"Protocols: Zigbee 3.0 / Z-Wave / WiFi 2.4GHz\nMax Devices: 100+\nConnectivity: WiFi + LAN\nCompatibility: Alexa / Google Home / HomeKit\nPower: 12V DC adapter\nWarranty: 2 Years",
    specImages:[],
    variations:[
      { name:"Package", options:[{label:"Hub Only",value:"hub",price:349.00},{label:"Hub + 2 Smart Plugs",value:"hub-plugs",price:459.00}] }
    ]
  },
  {
    id:8, slug:"3-phase-63a-distribution-board-8", category:"industrial", name:"3-Phase 63A Distribution Board", price:890.00, orig:null, rating:4.9, reviews:67, badge:"Industrial",
    brand:"Schneider", desc:"12-way 3-phase MCB distribution board. DIN rail mounted, powder-coated steel enclosure.",
    images:[PLACEHOLDER],
    specText:"Phases: 3-phase\nMain Rating: 63A\nWays: 12-way MCB slots\nStandard: IEC 61439\nEnclosure: Powder-coated steel\nWarranty: 3 Years",
    specImages:[],
    variations:[
      { name:"Mounting", options:[{label:"Surface Mount",value:"surface",price:890.00},{label:"Flush Mount",value:"flush",price:950.00}] }
    ]
  },
];

// ── REDUCER ────────────────────────────────────────────────────────────────────
function reducer(state, { type, item, id }) {
  switch (type) {
    case "ADD_CAT":    return { ...state, categories: [...state.categories, item] };
    case "UPD_CAT":    return { ...state, categories: state.categories.map(c => c.id === item.id ? item : c) };
    case "DEL_CAT":    return { ...state, categories: state.categories.filter(c => c.id !== id) };
    case "ADD_BRAND":  return { ...state, brands: [...state.brands, item] };
    case "UPD_BRAND":  return { ...state, brands: state.brands.map(b => b.id === item.id ? item : b) };
    case "DEL_BRAND":  return { ...state, brands: state.brands.filter(b => b.id !== id) };
    case "ADD_PROD":   return { ...state, products: [...state.products, item] };
    case "UPD_PROD":   return { ...state, products: state.products.map(p => p.id === item.id ? item : p) };
    case "DEL_PROD":   return { ...state, products: state.products.filter(p => p.id !== id) };
    default:           return state;
  }
}

// ── CONTEXT ────────────────────────────────────────────────────────────────────
const Ctx = createContext();

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    categories: INIT_CATEGORIES,
    brands: INIT_BRANDS,
    products: INIT_PRODUCTS,
  });

  const nextId = (arr) => Math.max(0, ...arr.map(x => x.id || 0)) + 1;

  const makeSlug = (name, id) => {
    const base = name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 48);
    return `${base}-${id}`;
  };

  const addCategory    = (i) => dispatch({ type:"ADD_CAT",   item: { ...i, id: i.id || i.name.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"") } });
  const updateCategory = (i) => dispatch({ type:"UPD_CAT",   item: i });
  const deleteCategory = (id) => dispatch({ type:"DEL_CAT",  id });
  const addBrand       = (i) => dispatch({ type:"ADD_BRAND", item: { ...i, id: nextId(state.brands) } });
  const updateBrand    = (i) => dispatch({ type:"UPD_BRAND", item: i });
  const deleteBrand    = (id) => dispatch({ type:"DEL_BRAND", id });
  const addProduct     = (i) => {
    const id = nextId(state.products);
    dispatch({ type:"ADD_PROD", item: { ...i, id, slug: makeSlug(i.name, id) } });
  };
  const updateProduct  = (i) => {
    const slug = i.slug || makeSlug(i.name, i.id);
    dispatch({ type:"UPD_PROD", item: { ...i, slug } });
  };
  const deleteProduct  = (id) => dispatch({ type:"DEL_PROD",  id });

  const getBySlug   = (slug) => state.products.find(p => p.slug === slug) || state.products.find(p => String(p.id) === String(slug));
  const getById     = (id) => state.products.find(p => p.id === parseInt(id));
  const getByCat    = (cat) => cat === "all" ? state.products : state.products.filter(p => p.category === cat);
  const getFeatured = () => state.products.filter(p => ["Bestseller","Premium","New"].includes(p.badge)).slice(0,6);

  return (
    <Ctx.Provider value={{
      categories: state.categories, brands: state.brands, products: state.products,
      addCategory, updateCategory, deleteCategory,
      addBrand, updateBrand, deleteBrand,
      addProduct, updateProduct, deleteProduct,
      getById, getBySlug, getByCat, getFeatured,
    }}>{children}</Ctx.Provider>
  );
}

export const useStore = () => useContext(Ctx);
