import { useState, useMemo, useCallback, useEffect, useRef } from "react";

// ─── THEME & STYLES ───────────────────────────────────────────────────────────
const G = {
  bg: "#f7f5f0", surface: "#ffffff", surface2: "#f0ede6",
  text: "#1a1814", text2: "#6b6760", text3: "#9e9b96",
  accent: "#c9410a", accent2: "#e85d1a", accentLight: "#fdf0ea",
  border: "#e4e0d8", border2: "#ccc9c0",
  success: "#1a7a4a", successLight: "#e8f5ee",
  gold: "#c8a045", dark: "#2a2620",
};

const css = (obj) => Object.entries(obj).reduce((s,[k,v]) => s + k.replace(/([A-Z])/g,"-$1").toLowerCase() + ":" + v + ";", "");

// ─── DATA ────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id:1,  name:"ProSound Wireless Headphones ANC 40h",        brand:"SoundWave",   cat:"Electronics", price:89.99,  orig:149.99, rating:4.7, reviews:4821,  emoji:"🎧", badge:"deal", freeShip:true  },
  { id:2,  name:"UltraView 4K Monitor 27\" IPS 144Hz",          brand:"ClearVision", cat:"Electronics", price:329.00, orig:449.99, rating:4.8, reviews:2103,  emoji:"🖥️", badge:"hot",  freeShip:true  },
  { id:3,  name:"SlimBook Pro 15 Laptop 16GB RAM 512GB SSD",    brand:"TechBook",    cat:"Electronics", price:799.00, orig:999.00, rating:4.6, reviews:1562,  emoji:"💻", badge:"",     freeShip:true  },
  { id:4,  name:"Smart Watch Series X Health Monitor GPS",      brand:"FitTech",     cat:"Electronics", price:199.99, orig:279.99, rating:4.5, reviews:8930,  emoji:"⌚", badge:"deal", freeShip:true  },
  { id:5,  name:"Portable Bluetooth Speaker 360° Waterproof",   brand:"BassBox",     cat:"Electronics", price:49.99,  orig:79.99,  rating:4.4, reviews:3412,  emoji:"🔊", badge:"",     freeShip:false },
  { id:6,  name:"Mechanical Keyboard RGB Backlit TKL",          brand:"KeyMaster",   cat:"Electronics", price:79.99,  orig:109.99, rating:4.7, reviews:2890,  emoji:"⌨️", badge:"new",  freeShip:true  },
  { id:7,  name:"Wireless Gaming Mouse 25600 DPI Programmable", brand:"ProGamer",    cat:"Electronics", price:54.99,  orig:74.99,  rating:4.6, reviews:1780,  emoji:"🖱️", badge:"",     freeShip:true  },
  { id:8,  name:"True Wireless Earbuds Noise Cancelling 32h",   brand:"EarPods Pro", cat:"Electronics", price:69.99,  orig:109.99, rating:4.6, reviews:12043, emoji:"🎵", badge:"hot",  freeShip:true  },
  { id:9,  name:"Action Camera 4K 60fps Waterproof 30m Bundle", brand:"GoShot",      cat:"Electronics", price:149.99, orig:199.99, rating:4.5, reviews:987,   emoji:"📷", badge:"deal", freeShip:true  },
  { id:10, name:"Smart Home Hub Voice Control WiFi Matter",     brand:"HomeIQ",      cat:"Electronics", price:59.99,  orig:89.99,  rating:4.4, reviews:3210,  emoji:"🏠", badge:"",     freeShip:true  },
  { id:11, name:"Classic Fit Oxford Shirt 100% Cotton Premium", brand:"StyleCo",     cat:"Fashion",     price:34.99,  orig:59.99,  rating:4.4, reviews:3210,  emoji:"👔", badge:"",     freeShip:true  },
  { id:12, name:"Slim Chino Trousers Stretch Comfort Waist",    brand:"UrbanFit",    cat:"Fashion",     price:44.99,  orig:69.99,  rating:4.3, reviews:1890,  emoji:"👖", badge:"",     freeShip:false },
  { id:13, name:"Premium Leather Sneakers White Casual",        brand:"StepStyle",   cat:"Fashion",     price:89.99,  orig:129.99, rating:4.7, reviews:5621,  emoji:"👟", badge:"hot",  freeShip:true  },
  { id:14, name:"Women Floral Midi Dress Summer Elegant",       brand:"FashionFwd",  cat:"Fashion",     price:39.99,  orig:64.99,  rating:4.5, reviews:2340,  emoji:"👗", badge:"new",  freeShip:true  },
  { id:15, name:"Winter Puffer Jacket Insulated Waterproof",    brand:"NorthEdge",   cat:"Fashion",     price:119.99, orig:179.99, rating:4.8, reviews:892,   emoji:"🧥", badge:"",     freeShip:true  },
  { id:16, name:"Luxury Wool Scarf Cashmere Blend Soft",        brand:"WoolLux",     cat:"Fashion",     price:54.99,  orig:89.99,  rating:4.6, reviews:780,   emoji:"🧣", badge:"deal", freeShip:true  },
  { id:17, name:"Robot Vacuum Cleaner Mapping LiDAR Auto-Empty",brand:"CleanBot",    cat:"Home",        price:299.99, orig:449.99, rating:4.7, reviews:7821,  emoji:"🤖", badge:"hot",  freeShip:true  },
  { id:18, name:"Air Fryer XL 6L Digital Smart Preset Modes",  brand:"CrispAir",    cat:"Home",        price:89.99,  orig:139.99, rating:4.8, reviews:15320, emoji:"🍳", badge:"deal", freeShip:true  },
  { id:19, name:"Memory Foam Mattress Topper Queen Cooling Gel",brand:"DreamRest",   cat:"Home",        price:79.99,  orig:129.99, rating:4.6, reviews:4230,  emoji:"🛏️", badge:"",     freeShip:true  },
  { id:20, name:"Cast Iron Skillet 12\" Pre-Seasoned Oven Safe", brand:"IronChef",    cat:"Home",        price:44.99,  orig:69.99,  rating:4.9, reviews:9870,  emoji:"🍳", badge:"",     freeShip:true  },
  { id:21, name:"Smart LED Bulb 4-Pack RGB 16M Colors WiFi",    brand:"GlowSmart",   cat:"Home",        price:34.99,  orig:49.99,  rating:4.5, reviews:3450,  emoji:"💡", badge:"",     freeShip:true  },
  { id:22, name:"Indoor Plant Set 5 Pack Low Maintenance",      brand:"GreenHome",   cat:"Home",        price:39.99,  orig:59.99,  rating:4.5, reviews:2890,  emoji:"🪴", badge:"new",  freeShip:false },
  { id:23, name:"Yoga Mat Premium Thick 8mm Non-Slip Cork",     brand:"ZenFit",      cat:"Sports",      price:49.99,  orig:74.99,  rating:4.7, reviews:12430, emoji:"🧘", badge:"",     freeShip:true  },
  { id:24, name:"Adjustable Dumbbell Set 5-52.5 lbs Selectable",brand:"PowerLift",   cat:"Sports",      price:249.99, orig:399.99, rating:4.8, reviews:4320,  emoji:"🏋️", badge:"deal", freeShip:true  },
  { id:25, name:"Running Shoes Lightweight Breathable Cushion", brand:"TrailRun",    cat:"Sports",      price:79.99,  orig:119.99, rating:4.6, reviews:8901,  emoji:"👟", badge:"hot",  freeShip:true  },
  { id:26, name:"Resistance Bands Set 11 Piece Heavy Duty",     brand:"FlexBand",    cat:"Sports",      price:19.99,  orig:34.99,  rating:4.5, reviews:23100, emoji:"💪", badge:"",     freeShip:false },
  { id:27, name:"Cycling Helmet MIPS Safety Aero Design",       brand:"SafeRide",    cat:"Sports",      price:69.99,  orig:99.99,  rating:4.7, reviews:2340,  emoji:"⛑️", badge:"new",  freeShip:true  },
  { id:28, name:"Atomic Habits: Tiny Changes, Remarkable Results",brand:"Book",      cat:"Books",       price:12.99,  orig:18.99,  rating:4.9, reviews:89432, emoji:"📗", badge:"hot",  freeShip:false },
  { id:29, name:"The Psychology of Money: Timeless Lessons",    brand:"Book",        cat:"Books",       price:10.99,  orig:16.99,  rating:4.8, reviews:45230, emoji:"📘", badge:"",     freeShip:false },
  { id:30, name:"Deep Work: Rules for Focused Success",         brand:"Book",        cat:"Books",       price:11.99,  orig:17.99,  rating:4.8, reviews:28900, emoji:"📕", badge:"",     freeShip:false },
  { id:31, name:"Vitamin C Serum 20% Premium Anti-Aging 30ml",  brand:"GlowLab",     cat:"Beauty",      price:24.99,  orig:44.99,  rating:4.7, reviews:15670, emoji:"✨", badge:"deal", freeShip:true  },
  { id:32, name:"Electric Face Cleansing Brush Silicone Sonic", brand:"PureFace",    cat:"Beauty",      price:39.99,  orig:64.99,  rating:4.5, reviews:7890,  emoji:"💆", badge:"",     freeShip:true  },
  { id:33, name:"Hair Dryer Professional Ionic 1875W Diffuser", brand:"SilkDry",     cat:"Beauty",      price:54.99,  orig:84.99,  rating:4.8, reviews:9870,  emoji:"💨", badge:"new",  freeShip:true  },
  { id:34, name:"LEGO City Police Station Building Set 668pcs", brand:"LEGO",        cat:"Toys",        price:59.99,  orig:79.99,  rating:4.9, reviews:12340, emoji:"🧱", badge:"",     freeShip:true  },
  { id:35, name:"Remote Control Car 4WD Off-Road 45km/h",       brand:"SpeedBot",    cat:"Toys",        price:44.99,  orig:69.99,  rating:4.6, reviews:5670,  emoji:"🚗", badge:"hot",  freeShip:false },
  { id:36, name:"Premium Ground Coffee Colombian 1kg",          brand:"BeanCraft",   cat:"Grocery",     price:18.99,  orig:24.99,  rating:4.8, reviews:6780,  emoji:"☕", badge:"",     freeShip:true  },
  { id:37, name:"Organic Mixed Nuts Premium Selection 500g",    brand:"NutHarvest",  cat:"Grocery",     price:14.99,  orig:19.99,  rating:4.7, reviews:4320,  emoji:"🥜", badge:"deal", freeShip:true  },
  { id:38, name:"Matcha Green Tea Powder Ceremonial Grade 100g",brand:"TeaZen",      cat:"Grocery",     price:22.99,  orig:32.99,  rating:4.8, reviews:3450,  emoji:"🍵", badge:"",     freeShip:false },
];

const CATS = [
  { key:"all",         icon:"🏠", label:"All" },
  { key:"Electronics", icon:"📱", label:"Electronics" },
  { key:"Fashion",     icon:"👗", label:"Fashion" },
  { key:"Home",        icon:"🛋️", label:"Home" },
  { key:"Sports",      icon:"⚽", label:"Sports" },
  { key:"Books",       icon:"📚", label:"Books" },
  { key:"Beauty",      icon:"💄", label:"Beauty" },
  { key:"Toys",        icon:"🧸", label:"Toys" },
  { key:"Grocery",     icon:"🛒", label:"Grocery" },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Stars({ rating }) {
  return (
    <span style={{ color: G.gold, fontSize: 12, letterSpacing: 1 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function Badge({ type }) {
  if (!type) return null;
  const cfg = { deal:["🔥 Deal", G.accent2], hot:["⚡ Hot", "#b83c00"], new:["✨ New", G.success] };
  const [label, bg] = cfg[type] || [];
  return (
    <span style={{ position:"absolute", top:10, left:10, background:bg, color:"#fff",
      padding:"3px 8px", borderRadius:4, fontSize:11, fontWeight:700, zIndex:2 }}>
      {label}
    </span>
  );
}

function Toast({ msg, type, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2600); return () => clearTimeout(t); }, []);
  const bg = type === "success" ? G.success : type === "error" ? "#c0392b" : G.text;
  return (
    <div style={{ background:bg, color:"#fff", padding:"12px 18px", borderRadius:6,
      fontSize:14, maxWidth:280, boxShadow:"0 4px 20px rgba(0,0,0,0.2)",
      animation:"slideUp 0.3s ease" }}>
      {msg}
    </div>
  );
}

function ProductCard({ product, onAddToCart, wishlist, onToggleWishlist }) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const disc = product.orig ? Math.round((1 - product.price / product.orig) * 100) : 0;
  const inWish = wishlist.has(product.id);

  function handleAdd(e) {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: G.surface, border: `1px solid ${hovered ? G.border2 : G.border}`,
        borderRadius: 12, overflow: "hidden", cursor: "pointer", position: "relative",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 8px 40px rgba(0,0,0,0.12)" : "none",
        transition: "all 0.25s",
      }}
    >
      <Badge type={product.badge} />
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        style={{
          position:"absolute", top:8, right:8, background:G.surface,
          border:`1px solid ${G.border}`, borderRadius:"50%", width:32, height:32,
          display:"flex", alignItems:"center", justifyContent:"center",
          cursor:"pointer", fontSize:16, zIndex:2, opacity: hovered || inWish ? 1 : 0,
          transition:"opacity 0.2s",
        }}
      >
        {inWish ? "❤️" : "🤍"}
      </button>

      <div style={{ width:"100%", aspectRatio:"1", background:G.surface2,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:64, overflow:"hidden",
        transform: hovered ? "scale(1.05)" : "none", transition:"transform 0.3s" }}>
        {product.emoji}
      </div>

      <div style={{ padding:14 }}>
        <div style={{ fontSize:11, textTransform:"uppercase", color:G.accent,
          fontWeight:700, letterSpacing:"0.5px", marginBottom:4 }}>{product.brand}</div>
        <div style={{ fontSize:14, fontWeight:500, lineHeight:1.4, marginBottom:8,
          color:G.text, display:"-webkit-box", WebkitLineClamp:2,
          WebkitBoxOrient:"vertical", overflow:"hidden" }}>{product.name}</div>
        <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:8 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize:11, color:G.accent, textDecoration:"underline" }}>
            {product.reviews.toLocaleString()}
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:12, flexWrap:"wrap" }}>
          <span style={{ fontSize:20, fontWeight:700, color:G.text }}>${product.price.toFixed(2)}</span>
          {product.orig && <span style={{ fontSize:13, color:G.text3, textDecoration:"line-through" }}>${product.orig.toFixed(2)}</span>}
          {disc > 0 && <span style={{ fontSize:12, color:G.accent, fontWeight:600 }}>-{disc}%</span>}
        </div>
        <button
          onClick={handleAdd}
          style={{
            width:"100%", padding:"9px 0",
            background: added ? G.success : G.accent2, color:"#fff",
            border:"none", borderRadius:6, fontSize:13, fontWeight:600,
            cursor:"pointer", fontFamily:"inherit", transition:"background 0.2s",
          }}
        >
          {added ? "✓ Added!" : "🛒 Add to Cart"}
        </button>
        <div style={{ fontSize:11, color:G.success, marginTop:6 }}>
          📦 {product.freeShip ? "Free delivery" : "$3.99 delivery"}
        </div>
      </div>
    </div>
  );
}

function CartItem({ item, onQty, onRemove }) {
  return (
    <div style={{ display:"flex", gap:12, padding:"14px 0", borderBottom:`1px solid ${G.border}` }}>
      <div style={{ width:64, height:64, borderRadius:6, background:G.surface2,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:28, flexShrink:0 }}>{item.emoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:11, color:G.accent, fontWeight:600, marginBottom:2 }}>{item.brand}</div>
        <div style={{ fontSize:13, fontWeight:500, lineHeight:1.3, marginBottom:8 }}>
          {item.name.slice(0, 50)}{item.name.length > 50 ? "…" : ""}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          {[-1, null, 1].map((d, i) =>
            d !== null ? (
              <button key={d} onClick={() => onQty(item.id, d)}
                style={{ width:26, height:26, border:`1px solid ${G.border}`, borderRadius:4,
                  background:G.surface2, cursor:"pointer", fontSize:14, display:"flex",
                  alignItems:"center", justifyContent:"center" }}>{d < 0 ? "−" : "+"}</button>
            ) : (
              <span key="qty" style={{ fontSize:14, fontWeight:600, minWidth:20, textAlign:"center" }}>{item.qty}</span>
            )
          )}
          <button onClick={() => onRemove(item.id)}
            style={{ background:"none", border:"none", color:G.text3, cursor:"pointer", fontSize:18, marginLeft:4 }}>
            🗑
          </button>
        </div>
      </div>
      <div style={{ fontSize:15, fontWeight:700, whiteSpace:"nowrap" }}>${(item.price * item.qty).toFixed(2)}</div>
    </div>
  );
}

function CartPanel({ cart, open, onClose, onQty, onRemove, subtotal, total, discount, promoApplied, onApplyPromo, onCheckout }) {
  const [promo, setPromo] = useState("");
  const freeShip = subtotal > 35;

  return (
    <>
      <div onClick={onClose} style={{
        position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:200,
        opacity: open ? 1 : 0, pointerEvents: open ? "all" : "none", transition:"opacity 0.3s",
      }} />
      <div style={{
        position:"fixed", right:0, top:0, bottom:0, width:420, maxWidth:"100vw",
        background:G.surface, zIndex:201, display:"flex", flexDirection:"column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow:"-8px 0 40px rgba(0,0,0,0.15)",
      }}>
        <div style={{ padding:"20px 24px", borderBottom:`1px solid ${G.border}`,
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <h2 style={{ fontWeight:800, fontSize:20 }}>Your Cart 🛒</h2>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:24, cursor:"pointer", color:G.text2 }}>✕</button>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign:"center", padding:"60px 20px", color:G.text2 }}>
              <div style={{ fontSize:56, marginBottom:16, opacity:0.4 }}>🛒</div>
              <p>Your cart is empty</p>
              <p style={{ fontSize:13, marginTop:8 }}>Add items to get started!</p>
            </div>
          ) : cart.map(item => (
            <CartItem key={item.id} item={item} onQty={onQty} onRemove={onRemove} />
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{ borderTop:`1px solid ${G.border}`, padding:"20px 24px" }}>
            <div style={{ display:"flex", gap:8, marginBottom:12 }}>
              <input value={promo} onChange={e => setPromo(e.target.value)}
                placeholder="Promo code (try SALAS10)"
                style={{ flex:1, padding:"9px 12px", border:`1px solid ${G.border}`,
                  borderRadius:6, fontSize:13, fontFamily:"inherit", outline:"none" }} />
              <button onClick={() => onApplyPromo(promo)}
                style={{ padding:"9px 16px", background:G.surface2, border:`1px solid ${G.border}`,
                  borderRadius:6, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>
                Apply
              </button>
            </div>
            {[["Subtotal", `$${subtotal.toFixed(2)}`],
              ...(discount > 0 ? [["Discount (10%)", `-$${discount.toFixed(2)}`, G.success]] : []),
              ["Shipping", freeShip ? "FREE" : "$4.99", freeShip ? G.success : null],
            ].map(([k, v, color]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:14, color: color || G.text }}>
                <span>{k}</span><span style={{ color: color || G.text }}>{v}</span>
              </div>
            ))}
            <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700, fontSize:18,
              marginTop:12, paddingTop:12, borderTop:`1px solid ${G.border}` }}>
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
            <button onClick={onCheckout}
              style={{ width:"100%", marginTop:12, padding:13, background:G.accent2, color:"#fff",
                border:"none", borderRadius:6, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
              Proceed to Checkout →
            </button>
            <button onClick={onCheckout}
              style={{ width:"100%", marginTop:8, padding:13, background:"#003087", color:"#fff",
                border:"none", borderRadius:6, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"inherit",
                display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
              <span style={{ fontStyle:"italic", fontWeight:800 }}>Pay<span style={{ color:"#009cde" }}>Pal</span></span>
              <span>Pay with PayPal</span>
            </button>
            <div style={{ textAlign:"center", fontSize:11, color:G.text3, marginTop:10 }}>🔒 Secure & encrypted payment</div>
          </div>
        )}
      </div>
    </>
  );
}

function PayPalModal({ open, cart, total, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("buyer@demo.com");
  const [card, setCard] = useState("4111 1111 1111 1111");

  function formatCard(val) {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  }

  function handlePay() {
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 2500);
  }

  if (!open) return null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:300,
      display:"flex", alignItems:"center", justifyContent:"center" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background:"#fff", borderRadius:16, padding:32, width:420,
        maxWidth:"95vw", boxShadow:"0 20px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <div style={{ fontStyle:"italic", fontWeight:800, fontSize:26, color:"#003087" }}>
            Pay<span style={{ color:"#009cde" }}>Pal</span>
            <span style={{ fontSize:13, fontStyle:"normal", fontWeight:400, color:"#666", marginLeft:10 }}>Checkout</span>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer", color:"#666" }}>✕</button>
        </div>

        <div style={{ background:"#fff3cd", border:"1px solid #ffc107", borderRadius:8,
          padding:"10px 14px", fontSize:12, color:"#856404", marginBottom:20 }}>
          ⚠️ <strong>Demo integration.</strong> No real payment processed. Add your PayPal client-id from developer.paypal.com to go live.
        </div>

        <div style={{ background:"#f7f9fb", borderRadius:8, padding:14, marginBottom:20 }}>
          <div style={{ fontSize:13, color:"#666", marginBottom:10, fontWeight:600 }}>ORDER SUMMARY</div>
          {cart.map(item => (
            <div key={item.id} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
              <span>{item.emoji} {item.name.slice(0,30)}… ×{item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700,
            paddingTop:8, borderTop:"1px solid #e0e0e0", marginTop:6, fontSize:15 }}>
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>

        {[
          { label:"Email address", el: <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
              style={inputStyle} placeholder="you@example.com" /> },
          { label:"Card number", el: <input value={card} onChange={e=>setCard(formatCard(e.target.value))}
              style={inputStyle} placeholder="4111 1111 1111 1111" maxLength={19} /> },
        ].map(({ label, el }) => (
          <div key={label} style={{ marginBottom:16 }}>
            <label style={{ display:"block", fontSize:13, color:"#444", marginBottom:6, fontWeight:500 }}>{label}</label>
            {el}
          </div>
        ))}

        <div style={{ display:"flex", gap:12, marginBottom:20 }}>
          {[["Expiry date","MM/YY","12/28",5],["CVV","123","123",3]].map(([label,ph,val,max]) => (
            <div key={label} style={{ flex:1 }}>
              <label style={{ display:"block", fontSize:13, color:"#444", marginBottom:6, fontWeight:500 }}>{label}</label>
              <input defaultValue={val} placeholder={ph} maxLength={max} style={inputStyle} />
            </div>
          ))}
        </div>

        <button onClick={handlePay} disabled={loading}
          style={{ width:"100%", padding:14, background: loading ? "#6080b0" : "#003087",
            color:"#fff", border:"none", borderRadius:8, fontSize:16, fontWeight:700,
            cursor: loading ? "not-allowed" : "pointer", fontFamily:"inherit",
            display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          <span>🔒</span>
          <span>{loading ? "Processing…" : `Pay $${total.toFixed(2)}`}</span>
        </button>

        <div style={{ display:"flex", gap:8, justifyContent:"center", marginTop:12 }}>
          {["VISA","Mastercard","Amex","PayPal"].map(pm => (
            <span key={pm} style={{ background:"#f0f0f0", borderRadius:4, padding:"4px 10px",
              fontSize:11, color:"#555", fontWeight:700 }}>{pm}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width:"100%", padding:"11px 14px", border:"1px solid #d4d4d4", borderRadius:8,
  fontSize:15, fontFamily:"inherit", outline:"none", boxSizing:"border-box",
};

function SuccessModal({ open, orderId, onClose }) {
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:400,
      display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", borderRadius:16, padding:40, width:360,
        maxWidth:"95vw", textAlign:"center", boxShadow:"0 20px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ fontSize:60, marginBottom:16 }}>✅</div>
        <h2 style={{ fontWeight:800, fontSize:24, marginBottom:8, color:G.success }}>Order Confirmed!</h2>
        <p style={{ color:G.text2, fontSize:15, marginBottom:8 }}>
          Thank you! Your items are being prepared for shipment.
        </p>
        <p style={{ fontSize:12, color:G.text3, marginBottom:24 }}>
          Order ID: <strong style={{ color:G.text2 }}>{orderId}</strong>
        </p>
        <button onClick={onClose}
          style={{ width:"100%", padding:14, background:G.accent2, color:"#fff",
            border:"none", borderRadius:8, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function SalasShopping() {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [visibleCount, setVisibleCount] = useState(16);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [paypalOpen, setPaypalOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((msg, type = "") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
  }, []);

  const filtered = useMemo(() => {
    let p = [...PRODUCTS];
    if (search) {
      const q = search.toLowerCase();
      p = p.filter(x => x.name.toLowerCase().includes(q) || x.brand.toLowerCase().includes(q) || x.cat.toLowerCase().includes(q));
    } else if (cat === "deals") {
      p = p.filter(x => x.orig && x.orig > x.price);
    } else if (cat !== "all") {
      p = p.filter(x => x.cat === cat);
    }
    p = p.filter(x => x.price <= maxPrice && x.rating >= minRating);
    if (sort === "price-asc") p.sort((a,b) => a.price - b.price);
    else if (sort === "price-desc") p.sort((a,b) => b.price - a.price);
    else if (sort === "rating") p.sort((a,b) => b.rating - a.rating);
    else if (sort === "newest") p.sort((a,b) => (b.badge==="new"?1:0)-(a.badge==="new"?1:0));
    else if (sort === "discount") p.sort((a,b) => (b.orig-b.price)/b.orig - (a.orig-a.price)/a.orig);
    return p;
  }, [cat, sort, search, maxPrice, minRating]);

  const cartTotal = useMemo(() => cart.reduce((s,i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s,i) => s + i.price * i.qty, 0), [cart]);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const addToCart = useCallback((product) => {
    setCart(c => {
      const ex = c.find(x => x.id === product.id);
      if (ex) return c.map(x => x.id === product.id ? {...x, qty: x.qty+1} : x);
      return [...c, {...product, qty:1}];
    });
    showToast(`${product.name.slice(0,35)}… added to cart`, "success");
  }, [showToast]);

  const changeQty = useCallback((id, delta) => {
    setCart(c => {
      const updated = c.map(x => x.id === id ? {...x, qty: x.qty + delta} : x);
      return updated.filter(x => x.qty > 0);
    });
  }, []);

  const removeItem = useCallback((id) => {
    setCart(c => c.filter(x => x.id !== id));
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist(w => {
      const nw = new Set(w);
      if (nw.has(id)) { nw.delete(id); showToast("Removed from wishlist"); }
      else { nw.add(id); showToast("❤️ Added to wishlist"); }
      return nw;
    });
  }, [showToast]);

  const applyPromo = useCallback((code) => {
    if (code.trim().toUpperCase() === "SALAS10") {
      setPromoApplied(true);
      showToast("✅ 10% off applied!", "success");
    } else {
      showToast("❌ Invalid promo code", "error");
    }
  }, [showToast]);

  const openCheckout = useCallback(() => {
    if (cart.length === 0) { showToast("Your cart is empty!", "error"); return; }
    setCartOpen(false);
    setTimeout(() => setPaypalOpen(true), 300);
  }, [cart, showToast]);

  const handleSuccess = useCallback(() => {
    setPaypalOpen(false);
    const id = "#SALAS-" + Math.random().toString(36).substring(2,8).toUpperCase();
    setOrderId(id);
    setCart([]);
    setPromoApplied(false);
    setTimeout(() => setSuccessOpen(true), 200);
  }, []);

  return (
    <div style={{ fontFamily:"'DM Sans', system-ui, sans-serif", background:G.bg, color:G.text, minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
        @keyframes slideUp { from { transform:translateY(20px); opacity:0; } to { transform:translateY(0); opacity:1; } }
      `}</style>

      {/* HEADER */}
      <header style={{ background:G.text, color:"#fff", position:"sticky", top:0, zIndex:100, boxShadow:"0 2px 20px rgba(0,0,0,0.3)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:16, padding:"14px 24px", maxWidth:1400, margin:"0 auto" }}>
          <div style={{ fontFamily:"Syne, sans-serif", fontWeight:800, fontSize:26, color:"#fff", letterSpacing:-1, flexShrink:0 }}>
            Sala<span style={{ color:G.accent2 }}>s</span>
          </div>
          <div style={{ flex:1, display:"flex", borderRadius:6, overflow:"hidden",
            border:`2px solid ${G.accent2}`, maxWidth:680 }}>
            <select onChange={e => { if(e.target.value !== "All") setCat(e.target.value); }}
              style={{ background:G.surface2, border:"none", borderRight:`1px solid ${G.border}`,
                padding:"0 12px", fontSize:13, color:G.text2, cursor:"pointer", outline:"none",
                fontFamily:"inherit" }}>
              {["All","Electronics","Fashion","Home","Sports","Books","Beauty","Toys","Grocery"].map(c=>(
                <option key={c}>{c}</option>
              ))}
            </select>
            <input value={search} onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === "Enter" && setVisibleCount(24)}
              placeholder="Search products, brands and more…"
              style={{ flex:1, padding:"10px 16px", fontSize:15, border:"none", outline:"none",
                fontFamily:"inherit", background:"#fff", color:G.text }} />
            <button onClick={() => setVisibleCount(24)}
              style={{ background:G.accent2, color:"#fff", border:"none", padding:"0 20px",
                cursor:"pointer", fontSize:18, transition:"background 0.2s" }}>
              🔍
            </button>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:"auto" }}>
            {[["👤","Account"],["📋","Orders"]].map(([icon, label]) => (
              <button key={label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2,
                background:"none", border:"none", color:"#fff", cursor:"pointer",
                padding:"6px 10px", borderRadius:6, fontFamily:"inherit", minWidth:56 }}>
                <span style={{ fontSize:20 }}>{icon}</span>
                <span style={{ fontSize:11, opacity:0.85 }}>{label}</span>
              </button>
            ))}
            <button onClick={() => setCartOpen(true)}
              style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2,
                background:"none", border:"none", color:"#fff", cursor:"pointer",
                padding:"6px 10px", borderRadius:6, fontFamily:"inherit",
                position:"relative", minWidth:56 }}>
              <span style={{ fontSize:20 }}>🛒</span>
              <span style={{ fontSize:11, opacity:0.85 }}>Cart</span>
              {cartTotal > 0 && (
                <span style={{ position:"absolute", top:2, right:6, background:G.accent2, color:"#fff",
                  borderRadius:"50%", width:18, height:18, fontSize:11, fontWeight:700,
                  display:"flex", alignItems:"center", justifyContent:"center" }}>{cartTotal}</span>
              )}
            </button>
          </div>
        </div>
        <nav style={{ background:G.dark, padding:"0 24px", display:"flex", overflowX:"auto" }}>
          {[["deals","⚡ Today's Deals",true],["all","All"],["Electronics","Electronics"],
            ["Fashion","Fashion"],["Home","Home & Living"],["Sports","Sports"],
            ["Books","Books"],["Beauty","Beauty"],["Toys","Toys"],["Grocery","Grocery"]
          ].map(([key,label,isDeals]) => (
            <button key={key} onClick={() => { setCat(key); setSearch(""); setVisibleCount(16); }}
              style={{ color: isDeals ? G.accent2 : cat===key ? "#fff" : "#d4d0c8",
                background:"none", border:"none", borderBottom: cat===key ? `2px solid ${G.accent2}` : "2px solid transparent",
                padding:"10px 16px", fontSize:13, whiteSpace:"nowrap", cursor:"pointer",
                fontFamily:"inherit", fontWeight: isDeals ? 600 : 400, transition:"color 0.2s" }}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section style={{ background:"linear-gradient(135deg,#1a1814 0%,#2d2520 50%,#3d1f0a 100%)",
        color:"#fff", padding:"48px 24px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 70% 50%,rgba(201,65,10,0.3) 0%,transparent 60%)" }} />
        <div style={{ position:"relative", maxWidth:700, margin:"0 auto" }}>
          <h1 style={{ fontFamily:"Syne, sans-serif", fontSize:"clamp(32px,5vw,52px)", fontWeight:800,
            lineHeight:1.1, marginBottom:16 }}>
            Shop Smarter,<br /><span style={{ color:G.accent2 }}>Save Bigger.</span>
          </h1>
          <p style={{ fontSize:18, opacity:0.8, marginBottom:28 }}>
            Millions of products. Unbeatable prices. Fast delivery to your door.
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button onClick={() => setCat("deals")}
              style={{ background:G.accent2, color:"#fff", border:"none", padding:"14px 32px",
                borderRadius:6, fontSize:16, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
              Explore Deals
            </button>
            <button onClick={() => setCat("Electronics")}
              style={{ background:"transparent", color:"#fff", border:"1.5px solid rgba(255,255,255,0.4)",
                padding:"14px 32px", borderRadius:6, fontSize:16, cursor:"pointer", fontFamily:"inherit" }}>
              Shop Electronics
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <div style={{ display:"flex", gap:12, padding:"24px", overflowX:"auto", maxWidth:1400, margin:"0 auto" }}>
        {CATS.map(c => (
          <div key={c.key} onClick={() => { setCat(c.key); setSearch(""); setVisibleCount(16); }}
            style={{
              flexShrink:0, background: cat===c.key ? G.accentLight : G.surface,
              border: `1px solid ${cat===c.key ? G.accent2 : G.border}`,
              borderRadius:12, padding:"16px 20px", cursor:"pointer",
              transform: cat===c.key ? "translateY(-2px)" : "none",
              boxShadow: cat===c.key ? "0 4px 12px rgba(0,0,0,0.08)" : "none",
              transition:"all 0.2s", textAlign:"center", minWidth:100,
            }}>
            <div style={{ fontSize:28, marginBottom:6 }}>{c.icon}</div>
            <div style={{ fontSize:12, fontWeight:600, color: cat===c.key ? G.accent : G.text2 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* MAIN LAYOUT */}
      <div style={{ display:"flex", maxWidth:1400, margin:"0 auto", padding:"0 24px 48px", gap:0 }}>
        {/* SIDEBAR */}
        <aside style={{ width:220, flexShrink:0, marginRight:24, position:"sticky", top:100, height:"fit-content" }}>
          {[
            { title:"Price Range", children: (
              <div>
                <input type="range" min={0} max={2000} step={1} value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  style={{ width:"100%", accentColor:G.accent2 }} />
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:G.text3, marginTop:4 }}>
                  <span>$0</span><span>${maxPrice}</span>
                </div>
              </div>
            )},
            { title:"Rating", children: (
              <div>
                {[[4,"& up"],[3,"& up"],[0,"All ratings"]].map(([r,l]) => (
                  <div key={r} onClick={() => setMinRating(r)}
                    style={{ display:"flex", gap:4, cursor:"pointer", marginBottom:6,
                      color: minRating===r ? G.accent : G.text2, fontSize:14 }}>
                    <Stars rating={r || 1} />
                    <span style={{ fontSize:12 }}>{l}</span>
                  </div>
                ))}
              </div>
            )},
            { title:"Sort", children: (
              <div>
                {[["featured","Featured"],["price-asc","Price ↑"],["price-desc","Price ↓"],["rating","Top Rated"],["discount","Best Deal"]].map(([v,l]) => (
                  <div key={v} onClick={() => setSort(v)}
                    style={{ padding:"6px 0", cursor:"pointer", fontSize:13,
                      color: sort===v ? G.accent : G.text2, fontWeight: sort===v ? 600 : 400 }}>
                    {sort===v ? "● " : "○ "}{l}
                  </div>
                ))}
              </div>
            )},
          ].map(({ title, children }) => (
            <div key={title} style={{ background:G.surface, border:`1px solid ${G.border}`,
              borderRadius:12, padding:20, marginBottom:16 }}>
              <div style={{ fontFamily:"Syne, sans-serif", fontWeight:700, fontSize:14, marginBottom:14 }}>{title}</div>
              {children}
            </div>
          ))}
        </aside>

        {/* PRODUCTS */}
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
            marginBottom:16, gap:12, flexWrap:"wrap" }}>
            <div style={{ fontSize:14, color:G.text2 }}>
              Showing <strong style={{ color:G.text }}>{Math.min(visibleCount, filtered.length)}</strong> of{" "}
              <strong style={{ color:G.text }}>{filtered.length}</strong> results
              {search && <em style={{ marginLeft:8 }}>for "{search}"</em>}
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{ padding:"8px 12px", border:`1px solid ${G.border}`, borderRadius:6,
                background:G.surface, fontSize:13, fontFamily:"inherit", color:G.text, cursor:"pointer", outline:"none" }}>
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Avg. Customer Rating</option>
              <option value="newest">Newest Arrivals</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(210px, 1fr))", gap:16 }}>
            {filtered.slice(0, visibleCount).map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart}
                wishlist={wishlist} onToggleWishlist={toggleWishlist} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <button onClick={() => setVisibleCount(v => v + 12)}
              style={{ display:"block", margin:"32px auto 0", padding:"12px 40px",
                background:"transparent", border:`1.5px solid ${G.border2}`, borderRadius:6,
                fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"inherit",
                color:G.text2, transition:"all 0.2s" }}>
              Load more products
            </button>
          )}
          {filtered.length === 0 && (
            <div style={{ textAlign:"center", padding:"60px 20px", color:G.text2 }}>
              <div style={{ fontSize:48, marginBottom:16 }}>🔍</div>
              <p style={{ fontSize:18, fontWeight:500 }}>No products found</p>
              <p style={{ fontSize:14, marginTop:8 }}>Try a different search or category</p>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background:G.text, color:"rgba(255,255,255,0.7)", padding:"40px 24px", textAlign:"center" }}>
        <div style={{ fontFamily:"Syne, sans-serif", fontWeight:800, fontSize:28, color:"#fff", marginBottom:12 }}>
          Sala<span style={{ color:G.accent2 }}>s</span>
        </div>
        <p style={{ fontSize:13, marginBottom:8 }}>Your one-stop shop for everything you need.</p>
        <p style={{ fontSize:11, opacity:0.5 }}>© 2025 Salas Shopping. All rights reserved.</p>
        <div style={{ display:"flex", gap:24, justifyContent:"center", flexWrap:"wrap", marginTop:16 }}>
          {["About Us","Careers","Privacy","Terms","Help","Returns","Track Order"].map(l => (
            <a key={l} href="#" style={{ color:"rgba(255,255,255,0.5)", textDecoration:"none", fontSize:13 }}>{l}</a>
          ))}
        </div>
      </footer>

      {/* CART */}
      <CartPanel cart={cart} open={cartOpen} onClose={() => setCartOpen(false)}
        onQty={changeQty} onRemove={removeItem} subtotal={subtotal} total={total}
        discount={discount} promoApplied={promoApplied} onApplyPromo={applyPromo}
        onCheckout={openCheckout} />

      {/* PAYPAL */}
      <PayPalModal open={paypalOpen} cart={cart} total={total}
        onClose={() => setPaypalOpen(false)} onSuccess={handleSuccess} />

      {/* SUCCESS */}
      <SuccessModal open={successOpen} orderId={orderId} onClose={() => setSuccessOpen(false)} />

      {/* TOASTS */}
      <div style={{ position:"fixed", bottom:24, right:24, zIndex:500, display:"flex", flexDirection:"column", gap:8 }}>
        {toasts.map(t => (
          <Toast key={t.id} msg={t.msg} type={t.type} onDone={() => setToasts(ts => ts.filter(x => x.id !== t.id))} />
        ))}
      </div>
    </div>
  );
}