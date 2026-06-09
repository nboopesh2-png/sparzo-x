import { useState } from "react";

const categories = [
  { id: "bike", label: "Bike", icon: "🏍️", count: "2,400+ Parts", color: "#FF6B35" },
  { id: "car", label: "Car", icon: "🚗", count: "5,800+ Parts", color: "#F7C59F" },
  { id: "auto", label: "Auto", icon: "🛺", count: "1,200+ Parts", color: "#EFEFD0" },
  { id: "lorry", label: "Lorry", icon: "🚛", count: "3,100+ Parts", color: "#FF6B35" },
  { id: "jcb", label: "JCB", icon: "🚧", count: "900+ Parts", color: "#F7C59F" },
  { id: "harvester", label: "Harvester", icon: "🌾", count: "700+ Parts", color: "#EFEFD0" },
];

const featuredParts = [
  { id: 1, name: "Brake Pad Set", vehicle: "Car / SUV", price: "₹850", original: "₹1,200", img: "🔩", brand: "Bosch", rating: 4.8, reviews: 234 },
  { id: 2, name: "Engine Oil Filter", vehicle: "Bike", price: "₹180", original: "₹250", img: "⚙️", brand: "K&N", rating: 4.7, reviews: 189 },
  { id: 3, name: "Clutch Plate", vehicle: "Auto", price: "₹1,200", original: "₹1,800", img: "🔧", brand: "LUK", rating: 4.9, reviews: 156 },
  { id: 4, name: "Air Filter", vehicle: "Lorry", price: "₹650", original: "₹900", img: "💨", brand: "Mann", rating: 4.6, reviews: 98 },
  { id: 5, name: "Shock Absorber", vehicle: "Car", price: "₹2,400", original: "₹3,200", img: "🛠️", brand: "Gabriel", rating: 4.8, reviews: 312 },
  { id: 6, name: "Hydraulic Pump", vehicle: "JCB", price: "₹8,500", original: "₹12,000", img: "🔨", brand: "Parker", rating: 4.7, reviews: 67 },
];

const steps = [
  { step: "01", title: "Select Vehicle", desc: "Choose your vehicle type — Bike, Car, Auto, Lorry, JCB, or Harvester", icon: "🚗" },
  { step: "02", title: "Search Part", desc: "Enter part name or number. Browse thousands of genuine spare parts", icon: "🔍" },
  { step: "03", title: "Order Instantly", desc: "Add to cart and pay securely online or via Cash on Delivery", icon: "🛒" },
  { step: "04", title: "Fast Delivery", desc: "Get your parts delivered to your doorstep within 24–48 hours", icon: "🚚" },
];

const testimonials = [
  { name: "Ravi Kumar", role: "Mechanic, Chennai", text: "Best platform for spare parts! Got genuine Bosch brake pads within one day. My workshop runs on this app now.", stars: 5 },
  { name: "Sundar Auto Works", role: "Auto Dealer, Coimbatore", text: "JCB and harvester parts were always hard to find. This app solved that problem completely for us.", stars: 5 },
  { name: "Priya Transport", role: "Lorry Fleet Owner", text: "Managing parts for 12 lorries was a nightmare. Now I order everything from one place. Saved lakhs!", stars: 5 },
];

export default function SparePartsApp() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [page, setPage] = useState("home");
  const [addedParts, setAddedParts] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAddToCart = (id) => {
    setCartCount((c) => c + 1);
    setAddedParts((p) => ({ ...p, [id]: true }));
    setTimeout(() => setAddedParts((p) => ({ ...p, [id]: false })), 1500);
  };

  const filtered = featuredParts.filter((p) => {
    const matchCat = activeCategory === "all" || p.vehicle.toLowerCase().includes(activeCategory);
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ fontFamily: "'Trebuchet MS', sans-serif", background: "#0A0A0A", color: "#F5F5F5", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #FF6B35; border-radius: 3px; }
        .nav-link { color: #aaa; text-decoration: none; font-family: 'Rajdhani', sans-serif; font-weight: 600; font-size: 15px; letter-spacing: 1px; text-transform: uppercase; transition: color 0.2s; cursor: pointer; }
        .nav-link:hover { color: #FF6B35; }
        .cat-card { background: #151515; border: 1px solid #222; border-radius: 16px; padding: 28px 20px; cursor: pointer; transition: all 0.3s; text-align: center; }
        .cat-card:hover, .cat-card.active { border-color: #FF6B35; background: #1a1a1a; transform: translateY(-4px); box-shadow: 0 12px 40px rgba(255,107,53,0.2); }
        .part-card { background: #111; border: 1px solid #1e1e1e; border-radius: 16px; overflow: hidden; transition: all 0.3s; }
        .part-card:hover { border-color: #FF6B35; transform: translateY(-5px); box-shadow: 0 16px 48px rgba(255,107,53,0.15); }
        .btn-primary { background: linear-gradient(135deg, #FF6B35, #e85d2c); color: white; border: none; padding: 12px 28px; border-radius: 8px; font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 15px; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
        .btn-primary:hover { background: linear-gradient(135deg, #e85d2c, #d44d20); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(255,107,53,0.4); }
        .btn-outline { background: transparent; color: #FF6B35; border: 2px solid #FF6B35; padding: 10px 24px; border-radius: 8px; font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 14px; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
        .btn-outline:hover { background: #FF6B35; color: white; }
        .search-input { background: #1a1a1a; border: 2px solid #2a2a2a; border-radius: 12px; padding: 16px 24px; color: white; font-family: 'Rajdhani', sans-serif; font-size: 17px; outline: none; transition: border-color 0.2s; width: 100%; }
        .search-input:focus { border-color: #FF6B35; }
        .search-input::placeholder { color: #555; }
        .step-card { background: #111; border: 1px solid #1e1e1e; border-radius: 16px; padding: 36px 28px; position: relative; overflow: hidden; transition: all 0.3s; }
        .step-card:hover { border-color: #FF6B35; }
        .step-num { font-family: 'Bebas Neue', sans-serif; font-size: 80px; color: #1e1e1e; position: absolute; top: -10px; right: 16px; line-height: 1; }
        .badge { background: linear-gradient(135deg, #FF6B35, #e85d2c); color: white; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-family: 'Rajdhani', sans-serif; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; }
        .star { color: #FF6B35; }
        .whatsapp-btn { position: fixed; bottom: 28px; right: 28px; background: #25D366; color: white; border: none; width: 60px; height: 60px; border-radius: 50%; font-size: 28px; cursor: pointer; box-shadow: 0 8px 24px rgba(37,211,102,0.5); transition: all 0.3s; z-index: 999; display: flex; align-items: center; justify-content: center; }
        .whatsapp-btn:hover { transform: scale(1.1); box-shadow: 0 12px 32px rgba(37,211,102,0.6); }
        .cart-badge { background: #FF6B35; color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 11px; display: flex; align-items: center; justify-content: center; position: absolute; top: -6px; right: -6px; font-weight: bold; }
        .section-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(36px, 5vw, 56px); letter-spacing: 3px; line-height: 1; }
        .orange { color: #FF6B35; }
        .tag { background: #1e1e1e; color: #888; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-family: 'Rajdhani', sans-serif; font-weight: 600; }
        .ticker-wrap { background: #FF6B35; padding: 10px 0; overflow: hidden; white-space: nowrap; }
        .ticker { display: inline-block; animation: ticker 20s linear infinite; }
        @keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
        @media (max-width: 768px) { .hero-grid { grid-template-columns: 1fr; } .parts-grid { grid-template-columns: 1fr 1fr !important; } .cat-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 480px) { .parts-grid { grid-template-columns: 1fr !important; } .cat-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        .fade-in { animation: fadeIn 0.6s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .pulse { animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
      `}</style>

      {/* TICKER */}
      <div className="ticker-wrap">
        <span className="ticker" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2, color: "white" }}>
          {Array(4).fill("🚗 FREE DELIVERY on orders above ₹999  •  🏍️ GENUINE PARTS GUARANTEED  •  🚛 SAME DAY DISPATCH  •  🔧 EASY RETURNS  •  🌾 ALL VEHICLES COVERED  •  ⚡ 24/7 SUPPORT  ").join("")}
        </span>
      </div>

      {/* NAVBAR */}
      <nav style={{ background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)", padding: "0 24px", position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #1e1e1e" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 28 }}>⚙️</span>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: 3, lineHeight: 1 }}>SPAREZO</div>
              <div style={{ fontSize: 9, color: "#FF6B35", letterSpacing: 2, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>ALL VEHICLE SPARE PARTS</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 32 }} className="nav-links">
            {["Home", "Shop", "Categories", "Brands", "Contact"].map(n => (
              <span key={n} className="nav-link" onClick={() => n === "Shop" ? setPage("shop") : setPage("home")}>{n}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setPage("cart")}>
              <span style={{ fontSize: 22 }}>🛒</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>Login</button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      {page === "home" && (
        <>
          {/* HERO */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px 60px" }}>
            <div className="hero-grid">
              <div className="fade-in">
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <span className="badge">🔥 India's #1 Parts Platform</span>
                  <span className="tag">2 Lakh+ Parts</span>
                </div>
                <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 8vw, 96px)", lineHeight: 0.9, letterSpacing: 3, marginBottom: 24 }}>
                  EVERY PART.<br /><span className="orange">EVERY</span><br />VEHICLE.
                </h1>
                <p style={{ color: "#999", fontFamily: "'Rajdhani', sans-serif", fontSize: 18, lineHeight: 1.7, marginBottom: 32, maxWidth: 460 }}>
                  Genuine spare parts for Bikes, Cars, Autos, Lorries, JCBs, Harvesters & more — delivered to your doorstep across India.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }} onClick={() => setPage("shop")}>Shop Now →</button>
                  <button className="btn-outline" style={{ fontSize: 15 }}>📞 Call Us</button>
                </div>
                <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
                  {[["2L+", "Parts Listed"], ["50K+", "Happy Customers"], ["24hr", "Delivery"]].map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: "#FF6B35", letterSpacing: 2 }}>{n}</div>
                      <div style={{ color: "#666", fontSize: 13, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: 1 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {categories.slice(0, 4).map((c, i) => (
                  <div key={c.id} className="cat-card" style={{ animationDelay: `${i * 0.1}s` }} onClick={() => { setPage("shop"); setActiveCategory(c.id); }}>
                    <div style={{ fontSize: 40, marginBottom: 10 }}>{c.icon}</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 2 }}>{c.label}</div>
                    <div style={{ color: "#FF6B35", fontSize: 12, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, marginTop: 4 }}>{c.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section style={{ background: "#0d0d0d", padding: "60px 24px", borderTop: "1px solid #1a1a1a", borderBottom: "1px solid #1a1a1a" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <div style={{ color: "#FF6B35", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: 3, fontSize: 13, textTransform: "uppercase", marginBottom: 8 }}>Browse by Vehicle</div>
                <h2 className="section-title">ALL VEHICLE <span className="orange">TYPES</span></h2>
              </div>
              <div className="cat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
                {categories.map((c) => (
                  <div key={c.id} className={`cat-card ${activeCategory === c.id ? "active" : ""}`} onClick={() => { setPage("shop"); setActiveCategory(c.id); }}>
                    <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 2 }}>{c.label}</div>
                    <div style={{ color: "#FF6B35", fontSize: 11, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, marginTop: 6 }}>{c.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURED PARTS */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ color: "#FF6B35", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: 3, fontSize: 13, marginBottom: 8 }}>HANDPICKED FOR YOU</div>
                <h2 className="section-title">FEATURED <span className="orange">PARTS</span></h2>
              </div>
              <button className="btn-outline" onClick={() => setPage("shop")}>View All Parts →</button>
            </div>
            <div className="parts-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {featuredParts.map((part) => (
                <div key={part.id} className="part-card">
                  <div style={{ background: "#181818", padding: "32px", textAlign: "center", fontSize: 60, borderBottom: "1px solid #1e1e1e" }}>{part.img}</div>
                  <div style={{ padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <span className="tag">{part.vehicle}</span>
                      <span style={{ color: "#FF6B35", fontSize: 11, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>★ {part.rating} ({part.reviews})</span>
                    </div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 1, marginBottom: 4 }}>{part.name}</div>
                    <div style={{ color: "#666", fontSize: 13, fontFamily: "'Rajdhani', sans-serif", marginBottom: 16 }}>Brand: {part.brand}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: "#FF6B35" }}>{part.price}</span>
                        <span style={{ color: "#444", textDecoration: "line-through", fontSize: 13, marginLeft: 8, fontFamily: "'Rajdhani', sans-serif" }}>{part.original}</span>
                      </div>
                      <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 12, background: addedParts[part.id] ? "#25D366" : undefined }} onClick={() => handleAddToCart(part.id)}>
                        {addedParts[part.id] ? "✓ Added!" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section style={{ background: "#0d0d0d", padding: "80px 24px", borderTop: "1px solid #1a1a1a" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 56 }}>
                <div style={{ color: "#FF6B35", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: 3, fontSize: 13, marginBottom: 8 }}>SIMPLE PROCESS</div>
                <h2 className="section-title">HOW IT <span className="orange">WORKS</span></h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
                {steps.map((s) => (
                  <div key={s.step} className="step-card">
                    <div className="step-num">{s.step}</div>
                    <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: 2, marginBottom: 10 }}>{s.title}</div>
                    <div style={{ color: "#777", fontFamily: "'Rajdhani', sans-serif", fontSize: 15, lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px" }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ color: "#FF6B35", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: 3, fontSize: 13, marginBottom: 8 }}>CUSTOMER STORIES</div>
              <h2 className="section-title">WHAT THEY <span className="orange">SAY</span></h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {testimonials.map((t, i) => (
                <div key={i} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 16, padding: "28px" }}>
                  <div style={{ color: "#FF6B35", fontSize: 20, marginBottom: 12 }}>{"★".repeat(t.stars)}</div>
                  <p style={{ color: "#bbb", fontFamily: "'Rajdhani', sans-serif", fontSize: 16, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                  <div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 1 }}>{t.name}</div>
                    <div style={{ color: "#FF6B35", fontSize: 12, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* BANNER CTA */}
          <section style={{ background: "linear-gradient(135deg, #FF6B35 0%, #e85d2c 50%, #cc4a1a 100%)", padding: "60px 24px", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 6vw, 72px)", letterSpacing: 3, color: "white", marginBottom: 16 }}>NEED HELP FINDING A PART?</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontFamily: "'Rajdhani', sans-serif", fontSize: 18, marginBottom: 32 }}>Our experts are available 24/7 — Call or WhatsApp us anytime!</p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{ background: "white", color: "#FF6B35", border: "none", padding: "14px 32px", borderRadius: 8, fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 2, cursor: "pointer" }}>📞 Call Now</button>
              <button style={{ background: "#25D366", color: "white", border: "none", padding: "14px 32px", borderRadius: 8, fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 2, cursor: "pointer" }}>💬 WhatsApp</button>
            </div>
          </section>
        </>
      )}

      {/* SHOP PAGE */}
      {page === "shop" && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>
          <div style={{ marginBottom: 40 }}>
            <h1 className="section-title" style={{ marginBottom: 24 }}>SHOP <span className="orange">PARTS</span></h1>
            <input
              className="search-input"
              placeholder="🔍  Search by part name, vehicle, or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {/* Filter Pills */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 36 }}>
            {[{ id: "all", label: "All Parts", icon: "🔧" }, ...categories].map((c) => (
              <button key={c.id} onClick={() => setActiveCategory(c.id)}
                style={{ background: activeCategory === c.id ? "#FF6B35" : "#151515", color: activeCategory === c.id ? "white" : "#888", border: `1px solid ${activeCategory === c.id ? "#FF6B35" : "#2a2a2a"}`, padding: "8px 18px", borderRadius: 24, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>
                {c.icon} {c.label}
              </button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#555" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2 }}>NO PARTS FOUND</div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", marginTop: 8, fontSize: 16 }}>Try a different search or category</div>
            </div>
          ) : (
            <div className="parts-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {filtered.map((part) => (
                <div key={part.id} className="part-card">
                  <div style={{ background: "#181818", padding: "32px", textAlign: "center", fontSize: 60, borderBottom: "1px solid #1e1e1e" }}>{part.img}</div>
                  <div style={{ padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span className="tag">{part.vehicle}</span>
                      <span style={{ color: "#FF6B35", fontSize: 11, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>★ {part.rating} ({part.reviews})</span>
                    </div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 1, marginBottom: 4 }}>{part.name}</div>
                    <div style={{ color: "#666", fontSize: 13, fontFamily: "'Rajdhani', sans-serif", marginBottom: 16 }}>Brand: {part.brand}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: "#FF6B35" }}>{part.price}</span>
                        <span style={{ color: "#444", textDecoration: "line-through", fontSize: 13, marginLeft: 8, fontFamily: "'Rajdhani', sans-serif" }}>{part.original}</span>
                      </div>
                      <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 12, background: addedParts[part.id] ? "#25D366" : undefined }} onClick={() => handleAddToCart(part.id)}>
                        {addedParts[part.id] ? "✓ Added!" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "60px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 24 }}>🛒</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>YOUR <span className="orange">CART</span></h2>
          {cartCount === 0 ? (
            <>
              <p style={{ color: "#666", fontFamily: "'Rajdhani', sans-serif", fontSize: 18, marginBottom: 32 }}>Your cart is empty. Start shopping!</p>
              <button className="btn-primary" onClick={() => setPage("shop")}>Shop Now →</button>
            </>
          ) : (
            <>
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 16, padding: 28, marginBottom: 24 }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", color: "#888", fontSize: 16, marginBottom: 12 }}>{cartCount} item(s) in your cart</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: "#FF6B35" }}>Ready to Checkout</div>
              </div>
              <button className="btn-primary" style={{ width: "100%", padding: "16px", fontSize: 18, marginBottom: 12 }}>✅ Place Order</button>
              <button className="btn-outline" style={{ width: "100%", padding: "14px" }} onClick={() => setPage("shop")}>← Continue Shopping</button>
            </>
          )}
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid #1a1a1a", padding: "48px 24px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 24 }}>⚙️</span>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 3 }}>SPAREZO</div>
              </div>
              <p style={{ color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: 14, lineHeight: 1.8 }}>India's most complete vehicle spare parts platform. Genuine parts, fast delivery, best prices.</p>
            </div>
            {[
              { title: "VEHICLES", links: ["Bike Parts", "Car Parts", "Auto Parts", "Lorry Parts", "JCB Parts", "Harvester Parts"] },
              { title: "COMPANY", links: ["About Us", "Careers", "Blog", "Partners", "Franchise"] },
              { title: "SUPPORT", links: ["Track Order", "Returns", "Warranty", "Contact Us", "FAQs"] },
            ].map((col) => (
              <div key={col.title}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 2, color: "#FF6B35", marginBottom: 16 }}>{col.title}</div>
                {col.links.map((l) => (
                  <div key={l} style={{ color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: 14, marginBottom: 8, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={(e) => e.target.style.color = "#FF6B35"}
                    onMouseLeave={(e) => e.target.style.color = "#555"}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ color: "#444", fontFamily: "'Rajdhani', sans-serif", fontSize: 13 }}>© 2025 Sparezo. All rights reserved.</div>
            <div style={{ display: "flex", gap: 16 }}>
              {["🔒 Secure Payment", "✅ Genuine Parts", "🚚 Fast Delivery"].map((b) => (
                <span key={b} style={{ color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: 12, fontWeight: 600 }}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <button className="whatsapp-btn" title="Chat on WhatsApp">💬</button>
    </div>
  );
}