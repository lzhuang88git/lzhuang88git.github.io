// Tenergy.com Static Migration Prototype Application
// Zero NetSuite runtime dependency: client-side routing, catalog filtering, basket, & RFQ intake.

(function () {
  "use strict";

  const DATA = window.TENERGY_DATA;
  const STORAGE_KEY = "tenergy_proto_state_v1";

  const state = loadState();
  let heroTimer = null;
  let activeSlide = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          basket: Array.isArray(parsed.basket) ? parsed.basket : [],
          user: parsed.user || null,
          rfqDraft: parsed.rfqDraft || null,
          proposals: Array.isArray(parsed.proposals) ? parsed.proposals : []
        };
      }
    } catch (_) {}
    return { basket: [], user: null, rfqDraft: null, proposals: [] };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    updateHeaderUI();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function updateHeaderUI() {
    const countEl = document.getElementById("basket-count");
    const totalQty = state.basket.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.textContent = String(totalQty);

    const loginEl = document.getElementById("util-login");
    const regEl = document.getElementById("util-register");
    if (loginEl && regEl) {
      if (state.user) {
        loginEl.textContent = "Signed in: " + state.user.name;
        loginEl.href = "#/account";
        regEl.textContent = "Logout";
        regEl.href = "#/logout";
      } else {
        loginEl.textContent = "Login";
        loginEl.href = "#/account?mode=login";
        regEl.textContent = "Register";
        regEl.href = "#/account?mode=register";
      }
    }
  }

  // ---------- Crisp Inline SVG Artwork ----------
  function heroSvg(type) {
    if (type === "rackmount") {
      return `<svg viewBox="0 0 320 200" width="290" height="182" role="img" aria-label="Rackmount battery power system">
        <rect x="24" y="42" width="265" height="96" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <rect x="34" y="54" width="245" height="32" rx="4" fill="#334155"/>
        <rect x="34" y="94" width="245" height="32" rx="4" fill="#0f172a"/>
        <circle cx="52" cy="70" r="6" fill="#7AC143"/>
        <circle cx="70" cy="70" r="6" fill="#38bdf8"/>
        <rect x="92" y="62" width="110" height="16" rx="3" fill="#0f172a"/>
        <text x="100" y="74" font-family="monospace" font-size="10" fill="#7AC143">48V 30Ah OK</text>
        <rect x="218" y="60" width="48" height="20" rx="3" fill="#475569"/>
        <rect x="44" y="102" width="16" height="16" rx="2" fill="#CF1F2E"/>
        <rect x="66" y="102" width="16" height="16" rx="2" fill="#111827" stroke="#64748b"/>
        <line x1="100" y1="104" x2="264" y2="104" stroke="#475569" stroke-width="4" stroke-dasharray="6 4"/>
        <line x1="100" y1="116" x2="264" y2="116" stroke="#475569" stroke-width="4" stroke-dasharray="6 4"/>
      </svg>`;
    }
    if (type === "pcb") {
      return `<svg viewBox="0 0 320 200" width="290" height="182" role="img" aria-label="BMS protection circuit module">
        <rect x="36" y="34" width="246" height="132" rx="8" fill="#15803d" stroke="#166534" stroke-width="2"/>
        <rect x="56" y="54" width="54" height="54" rx="4" fill="#1f2937" stroke="#9ca3af"/>
        <rect x="132" y="54" width="38" height="24" rx="2" fill="#111827"/>
        <rect x="132" y="88" width="38" height="24" rx="2" fill="#111827"/>
        <rect x="192" y="54" width="66" height="92" rx="4" fill="#1e3a8a" stroke="#93c5fd"/>
        <path d="M56 128 H175 M80 108 V146 M110 75 H132 M170 66 H192 M170 100 H192" stroke="#fde047" stroke-width="2.5" fill="none"/>
        <circle cx="50" cy="48" r="5" fill="#fbbf24"/>
        <circle cx="268" cy="48" r="5" fill="#fbbf24"/>
        <circle cx="50" cy="152" r="5" fill="#fbbf24"/>
        <circle cx="268" cy="152" r="5" fill="#fbbf24"/>
      </svg>`;
    }
    if (type === "charger") {
      return `<svg viewBox="0 0 320 200" width="290" height="182" role="img" aria-label="Tenergy smart LCD battery charger">
        <rect x="40" y="36" width="150" height="130" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="56" y="48" width="118" height="32" rx="4" fill="#0284c7"/>
        <text x="64" y="68" font-family="monospace" font-size="11" fill="#e0f2fe">CH1..4 100%</text>
        <rect x="56" y="92" width="22" height="60" rx="4" fill="#e2e8f0" stroke="#94a3b8"/>
        <rect x="88" y="92" width="22" height="60" rx="4" fill="#e2e8f0" stroke="#94a3b8"/>
        <rect x="120" y="92" width="22" height="60" rx="4" fill="#CF1F2E"/>
        <rect x="152" y="92" width="22" height="60" rx="4" fill="#7AC143"/>
        <rect x="212" y="72" width="76" height="80" rx="8" fill="#475569"/>
        <path d="M190 120 H212" stroke="#334155" stroke-width="5"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 320 200" width="290" height="182" role="img" aria-label="CAD battery enclosure engineering">
      <rect x="26" y="28" width="268" height="144" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="5 3"/>
      <rect x="52" y="54" width="212" height="92" rx="20" fill="#1f2937" stroke="#334155" stroke-width="2"/>
      <rect x="126" y="114" width="64" height="22" rx="4" fill="#38bdf8" stroke="#bae6fd"/>
      <circle cx="96" cy="125" r="7" fill="#94a3b8"/>
      <path d="M52 84 H264 M158 54 V146" stroke="rgba(122,193,67,0.55)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="62" y="46" font-family="monospace" font-size="10" fill="#64748b">CAD REV 4.2 • 14.8V PACK</text>
    </svg>`;
  }

  function categoryThumbSvg(type, bg) {
    const icons = {
      drone: `<path d="M35 45 L115 45 M50 35 L50 55 M100 35 L100 55" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/><rect x="64" y="42" width="22" height="26" rx="3" fill="#CF1F2E"/><ellipse cx="42" cy="34" rx="14" ry="3" fill="#1e293b"/><ellipse cx="108" cy="34" rx="14" ry="3" fill="#1e293b"/>`,
      server: `<rect x="26" y="20" width="98" height="58" rx="4" fill="#0f172a" stroke="#94a3b8"/><line x1="34" y1="34" x2="116" y2="34" stroke="#334155" stroke-width="6"/><line x1="34" y1="48" x2="116" y2="48" stroke="#334155" stroke-width="6"/><line x1="34" y1="62" x2="116" y2="62" stroke="#334155" stroke-width="6"/><circle cx="40" cy="34" r="2.5" fill="#7AC143"/><circle cx="40" cy="48" r="2.5" fill="#7AC143"/><circle cx="40" cy="62" r="2.5" fill="#38bdf8"/>`,
      medical: `<rect x="34" y="20" width="82" height="58" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2"/><rect x="44" y="28" width="62" height="34" rx="2" fill="#0f172a"/><polyline points="48,46 58,46 63,34 69,56 75,42 82,46 102,46" fill="none" stroke="#7AC143" stroke-width="2.2"/>`,
      consumer: `<rect x="38" y="24" width="24" height="50" rx="4" fill="#CF1F2E"/><rect x="45" y="19" width="10" height="5" fill="#9ca3af"/><rect x="70" y="24" width="24" height="50" rx="4" fill="#7AC143"/><rect x="77" y="19" width="10" height="5" fill="#9ca3af"/><rect x="102" y="34" width="16" height="40" rx="3" fill="#334155"/>`,
      backup: `<rect x="24" y="26" width="102" height="22" rx="3" fill="#1f2937"/><rect x="24" y="52" width="102" height="22" rx="3" fill="#1f2937"/><circle cx="36" cy="37" r="3" fill="#7AC143"/><circle cx="36" cy="63" r="3" fill="#7AC143"/><rect x="52" y="33" width="62" height="8" rx="2" fill="#4b5563"/><rect x="52" y="59" width="62" height="8" rx="2" fill="#4b5563"/>`,
      ev: `<path d="M30 62 L42 40 H96 L114 54 V66 H30 Z" fill="#CF1F2E"/><circle cx="48" cy="68" r="9" fill="#111827"/><circle cx="96" cy="68" r="9" fill="#111827"/><polygon points="74,20 82,20 79,30 85,30 73,44 76,33 70,33" fill="#7AC143"/>`
    };
    return `<div class="category-thumb" style="background:${bg}">
      <svg viewBox="0 0 150 98" width="150" height="98" aria-hidden="true">${icons[type] || ""}</svg>
    </div>`;
  }

  function productSvg(product) {
    const color = product.category === "Chargers" ? "#0284c7" : product.category === "BMS & PCM" ? "#15803d" : "#CF1F2E";
    return `<svg viewBox="0 0 160 100" width="150" height="94" aria-hidden="true">
      <rect x="26" y="18" width="108" height="64" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="38" y="30" width="44" height="40" rx="4" fill="${color}" opacity="0.9"/>
      <text x="45" y="54" font-family="Arial" font-weight="700" font-size="11" fill="#ffffff">${escapeHtml(product.chemistry)}</text>
      <text x="90" y="44" font-family="Arial" font-weight="700" font-size="11" fill="#111827">${escapeHtml(product.voltage)}</text>
      <text x="90" y="60" font-family="monospace" font-size="10" fill="#475569">${escapeHtml(product.sku)}</text>
    </svg>`;
  }

  // ---------- Basket Helpers ----------
  function addToBasket(sku, qty = 1) {
    const prod = DATA.products.find((p) => p.sku === sku);
    if (!prod) return;
    const existing = state.basket.find((b) => b.sku === sku);
    if (existing) existing.qty += qty;
    else state.basket.push({ sku: prod.sku, qty });
    saveState();
    showToast(`Added "${prod.name.slice(0, 36)}..." to basket.`);
  }

  function updateBasketQty(sku, delta) {
    const item = state.basket.find((b) => b.sku === sku);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.basket = state.basket.filter((b) => b.sku !== sku);
    }
    saveState();
    renderRoute();
  }

  // ---------- Views ----------
  function renderHome() {
    const slidesHtml = DATA.heroSlides
      .map(
        (s, idx) => `
      <div class="hero-slide ${idx === activeSlide ? "active" : ""}" data-slide-route="${s.route}">
        <div class="hero-visual">${heroSvg(s.visualType)}</div>
        <div class="hero-copy">
          <h1><span class="accent-green">${escapeHtml(s.accentWord)}</span> ${escapeHtml(s.restTitle)}</h1>
          <p>${escapeHtml(s.description)}</p>
          <span class="hero-cta">${escapeHtml(s.cta)}</span>
        </div>
      </div>`
      )
      .join("");

    const dotsHtml = DATA.heroSlides
      .map(
        (_, idx) =>
          `<button type="button" class="hero-dot ${idx === activeSlide ? "active" : ""}" data-slide-dot="${idx}" aria-label="Show slide ${idx + 1}"></button>`
      )
      .join("");

    const catsHtml = DATA.categories
      .map(
        (c) => `
      <article class="category-tile">
        <a href="#/market/${c.slug}">${categoryThumbSvg(c.thumbType, c.bg)}</a>
        <div class="category-info">
          <h3><a href="#/market/${c.slug}">${escapeHtml(c.title)}</a></h3>
          <p>${escapeHtml(c.description)}</p>
          <a href="#/market/${c.slug}" class="view-more-link">[ view more + ]</a>
        </div>
      </article>`
      )
      .join("");

    return `
      <section class="hero-carousel" aria-label="Featured Power Solutions">
        <div class="hero-slides">${slidesHtml}</div>
        <button type="button" class="hero-arrow prev" id="hero-prev" aria-label="Previous slide">&#8249;</button>
        <button type="button" class="hero-arrow next" id="hero-next" aria-label="Next slide">&#8250;</button>
        <div class="hero-dots">${dotsHtml}</div>
      </section>

      <section aria-label="Featured Categories">
        <h2 class="section-heading">Featured Categories</h2>
        <div class="home-body-grid">
          <div class="categories-grid">${catsHtml}</div>

          <aside class="network-card" aria-label="Tenergy Network">
            <h3>Tenergy Network</h3>
            <p class="network-sub">Shop directly on</p>
            <a href="#/shop" class="tenergy-power-badge" title="Browse simulated Tenergy Power catalog">
              <span style="font-weight:900;font-style:italic;color:#CF1F2E;letter-spacing:0.3px;">TENERGY</span>
              <span style="font-weight:900;font-style:italic;color:#666666;margin-left:4px;">POWER</span>
            </a>
            <div class="social-row">
              <span class="social-badge">in</span>
              <a href="https://www.linkedin.com/company/tenergycorporation" target="_blank" rel="noopener">Connect with us on LinkedIn</a>
            </div>
            <div class="social-row">
              <span class="social-badge">YT</span>
              <a href="https://www.youtube.com/user/thetenergybattery" target="_blank" rel="noopener">Watch us on YouTube</a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function bindHomeEvents() {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    if (!slides.length) return;

    function goTo(index) {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((el, i) => el.classList.toggle("active", i === activeSlide));
      dots.forEach((el, i) => el.classList.toggle("active", i === activeSlide));
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(Number(dot.dataset.slideDot));
      });
    });

    slides.forEach((slide) => {
      slide.addEventListener("click", () => {
        window.location.hash = slide.dataset.slideRoute;
      });
    });

    const prev = document.getElementById("hero-prev");
    const next = document.getElementById("hero-next");
    if (prev) prev.addEventListener("click", () => goTo(activeSlide - 1));
    if (next) next.addEventListener("click", () => goTo(activeSlide + 1));

    clearInterval(heroTimer);
    heroTimer = setInterval(() => goTo(activeSlide + 1), 5000);
  }

  function renderMarkets() {
    const cards = DATA.categories
      .map(
        (c) => `
      <div class="card-box">
        ${categoryThumbSvg(c.thumbType, c.bg)}
        <h3 style="margin-top:10px;">${escapeHtml(c.title)}</h3>
        <p style="margin-bottom:8px;">${escapeHtml(c.description)}</p>
        <ul class="clean-list" style="font-size:12px;margin-bottom:10px;">
          ${c.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
        <a href="#/market/${c.slug}" class="btn btn-outline btn-sm">Explore ${escapeHtml(c.title)}</a>
      </div>`
      )
      .join("");

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Markets &amp; Applications</div>
          <h1 class="page-title">Markets &amp; Applications</h1>
          <p class="page-subtitle">Engineered battery packs, BMS, and charging systems across 6 core verticals.</p>
        </div>
        <a href="#/request-proposal" class="btn btn-primary">Request Proposal</a>
      </div>
      <div class="three-col">${cards}</div>
    `;
  }

  function renderMarketDetail(slug) {
    const market = DATA.categories.find((c) => c.slug === slug);
    if (!market) return renderMarkets();
    const related = DATA.products.filter((p) => p.market === slug);

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / <a href="#/markets">Markets &amp; Applications</a> / ${escapeHtml(market.title)}</div>
          <h1 class="page-title">${escapeHtml(market.title)} Power Solutions</h1>
          <p class="page-subtitle">${escapeHtml(market.description)}</p>
        </div>
        <button type="button" class="btn btn-primary" id="market-rfq-btn">Request ${escapeHtml(market.title)} Proposal</button>
      </div>

      <div class="two-col" style="margin-bottom:22px;">
        <div class="card-box">
          <h2>Key Engineering Capabilities</h2>
          <ul class="clean-list">
            ${market.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
          <h3 style="margin-top:14px;">Compliance &amp; Certifications</h3>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
            ${market.certifications.map((cert) => `<span class="pill">${escapeHtml(cert)}</span>`).join("")}
          </div>
        </div>
        <div class="card-box tinted">
          <h2>Start an OEM / Custom Build</h2>
          <p style="margin-bottom:10px;">Need custom voltage, form factor, or smart telemetry for <strong>${escapeHtml(market.title)}</strong>? Send your target specs to our Fremont engineering team.</p>
          <a href="#/battery-design" class="btn btn-green btn-sm">Open Battery Pack Configurator</a>
        </div>
      </div>

      <h2 class="section-heading">Recommended ${escapeHtml(market.title)} Products</h2>
      <div class="products-grid">
        ${(related.length ? related : DATA.products.slice(0, 3)).map(renderProductCard).join("")}
      </div>
    `;
  }

  function renderPowerTech() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Power Technology</div>
          <h1 class="page-title">Power Technology &amp; BMS Architecture</h1>
          <p class="page-subtitle">Cell chemistries, Protection Circuit Modules (PCM), Smart BMS, and charging platforms.</p>
        </div>
        <a href="#/battery-design" class="btn btn-green">Design a Custom Pack</a>
      </div>

      <div class="card-box" style="margin-bottom:18px;">
        <h2>Battery Chemistry Comparison</h2>
        <table class="spec-table">
          <thead>
            <tr>
              <th>Chemistry</th>
              <th>Nominal Voltage</th>
              <th>Cycle Life</th>
              <th>Key Strength</th>
              <th>Best Fit Markets</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lithium-Ion (18650 / 21700)</strong></td>
              <td>3.6V – 3.7V / cell</td>
              <td>500 – 800 cycles</td>
              <td>High energy density &amp; proven safety record</td>
              <td>Medical, Consumer, Portable Instruments</td>
            </tr>
            <tr>
              <td><strong>LiFePO4 (Lithium Iron Phosphate)</strong></td>
              <td>3.2V / cell</td>
              <td>2,000 – 4,000+ cycles</td>
              <td>Thermal stability, long calendar life</td>
              <td>Data Management BBU, Power Backup, EV</td>
            </tr>
            <tr>
              <td><strong>LiPo (Lithium Polymer)</strong></td>
              <td>3.7V / cell</td>
              <td>300 – 500 cycles</td>
              <td>Ultra-high discharge rates (25C–60C) &amp; slim pouches</td>
              <td>Drone Power, UAV, Robotics</td>
            </tr>
            <tr>
              <td><strong>NiMH (Centura LSD)</strong></td>
              <td>1.2V / cell</td>
              <td>500 – 1,000 cycles</td>
              <td>Rugged, cost-effective, air-shippable</td>
              <td>Consumer Electronics, Emergency Lighting</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="three-col">
        <div class="card-box">
          <h3>Protection Circuit Modules (PCM)</h3>
          <p>Custom PCB layout for over-charge, over-discharge, over-current, short-circuit, and NTC thermal cutoffs.</p>
        </div>
        <div class="card-box">
          <h3>Smart BMS &amp; Fuel Gauging</h3>
          <p>TI bq-series fuel gauges with SMBus, I2C, CAN-Bus, and RS485 telemetry plus active cell balancing.</p>
        </div>
        <div class="card-box">
          <h3>Smart Charging Systems</h3>
          <p>Microprocessor CC/CV and Negative Delta-V chargers tailored to pack impedance and temperature profiles.</p>
        </div>
      </div>
    `;
  }

  function renderProductsServices() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Products &amp; Services</div>
          <h1 class="page-title">Products &amp; Engineering Services</h1>
          <p class="page-subtitle">End-to-end power manufacturing from prototyping to global supply chain fulfillment.</p>
        </div>
        <a href="#/shop" class="btn btn-primary">Browse Catalog</a>
      </div>
      <div class="three-col">
        <div class="card-box">
          <h3>Custom Battery Pack Assembly</h3>
          <p>Spot welding, ultrasonic enclosure sealing, custom wire harnesses, Molex/JST/XT connectors, and US assembly options.</p>
        </div>
        <div class="card-box">
          <h3>Safety &amp; Certification Lab</h3>
          <p>Pre-compliance and full certification coordination for UN38.3 transport, UL 2054, UL 1973, IEC 62133, and ISO 13485.</p>
        </div>
        <div class="card-box">
          <h3>Off-the-Shelf &amp; OEM Distribution</h3>
          <p>Immediate stock of cylindrical cells, NiMH packs, LiFePO4 modules, and microprocessor chargers with volume tier pricing.</p>
        </div>
      </div>
    `;
  }

  function renderBatteryDesign() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Battery Design</div>
          <h1 class="page-title">Custom Battery Design &amp; Configurator</h1>
          <p class="page-subtitle">Define your electrical &amp; mechanical requirements to generate an engineering RFQ.</p>
        </div>
      </div>

      <div class="two-col">
        <form id="designForm" class="card-box">
          <h2>Specify Target Pack Parameters</h2>
          <div class="form-grid" style="margin-top:10px;">
            <div class="form-field">
              <label for="des-market">Target Application</label>
              <select id="des-market">
                ${DATA.categories.map((c) => `<option value="${c.title}">${c.title}</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="des-chem">Preferred Chemistry</label>
              <select id="des-chem">
                <option value="Li-Ion (18650/21700)">Li-Ion (18650 / 21700)</option>
                <option value="LiFePO4">LiFePO4</option>
                <option value="LiPo (High-Discharge)">LiPo (High-Discharge)</option>
                <option value="NiMH">NiMH</option>
              </select>
            </div>
            <div class="form-field">
              <label for="des-volt">Nominal Voltage (e.g., 14.8V / 48V)</label>
              <input id="des-volt" type="text" value="14.8V (4S)" required />
            </div>
            <div class="form-field">
              <label for="des-cap">Target Capacity (e.g., 5200mAh / 30Ah)</label>
              <input id="des-cap" type="text" value="5200mAh" required />
            </div>
            <div class="form-field">
              <label for="des-bms">BMS / Telemetry</label>
              <select id="des-bms">
                <option value="Standard PCM Protection">Standard PCM Protection</option>
                <option value="Smart BMS (SMBus / I2C)">Smart BMS (SMBus / I2C)</option>
                <option value="CAN-Bus / RS485 Industrial BMS">CAN-Bus / RS485 Industrial BMS</option>
              </select>
            </div>
            <div class="form-field">
              <label for="des-qty">Estimated Annual Volume</label>
              <select id="des-qty">
                <option value="50 - 250 units">50 – 250 units</option>
                <option value="250 - 1,000 units">250 – 1,000 units</option>
                <option value="1,000 - 10,000+ units">1,000 – 10,000+ units</option>
              </select>
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary">Send Specs to Request Proposal →</button>
            </div>
          </div>
        </form>

        <div class="card-box tinted">
          <h2>4-Phase Engineering Process</h2>
          <ol class="clean-list">
            <li><strong>Feasibility &amp; Cell Selection:</strong> Match cell discharge curve, thermal window, and cycle life.</li>
            <li><strong>Electrical &amp; PCB Layout:</strong> Custom PCM/BMS firmware, fuel gauge calibration, and connector harness.</li>
            <li><strong>3D CAD &amp; Rapid Prototyping:</strong> Enclosure tooling and 5–20 sample validation packs.</li>
            <li><strong>Compliance &amp; Mass Production:</strong> UN38.3 / UL / IEC testing and scheduled blanket shipments.</li>
          </ol>
        </div>
      </div>
    `;
  }

  function renderProductCard(p) {
    return `
      <article class="product-card">
        <div class="product-visual">
          <span class="sku-tag">SKU: ${escapeHtml(p.sku)}</span>
          <span class="stock-tag">In Stock</span>
          ${productSvg(p)}
        </div>
        <div class="product-body">
          <div class="product-cat">${escapeHtml(p.category)} • ${escapeHtml(p.chemistry)}</div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-specs">${escapeHtml(p.specs)}</p>
        </div>
        <div class="product-footer">
          <div class="price-block">
            <strong>$${p.price.toFixed(2)}</strong>
            <span>${escapeHtml(p.bulkNote)}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-sm" data-qv="${escapeHtml(p.sku)}">View</button>
            <button type="button" class="btn btn-primary btn-sm" data-add="${escapeHtml(p.sku)}">Add</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderShop(queryParams) {
    const activeCat = queryParams.get("cat") || "All";
    const sortBy = queryParams.get("sort") || "featured";
    const cats = ["All", ...new Set(DATA.products.map((p) => p.category))];

    let items = DATA.products.filter((p) => activeCat === "All" || p.category === activeCat);
    if (sortBy === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") items = [...items].sort((a, b) => b.price - a.price);

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Shop (Tenergy Power Simulation)</div>
          <h1 class="page-title">Tenergy Power Storefront</h1>
          <p class="page-subtitle">Unified retail + B2B catalog simulation (replacing separate NetSuite &amp; power.tenergy.com split).</p>
        </div>
        <a href="#/basket" class="btn btn-green">View Basket (${state.basket.reduce((s, b) => s + b.qty, 0)})</a>
      </div>

      <div class="shop-toolbar">
        <div class="filter-pills">
          ${cats
            .map(
              (c) =>
                `<button type="button" class="pill ${c === activeCat ? "active" : ""}" data-shop-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
            )
            .join("")}
        </div>
        <div class="shop-controls">
          <label for="shop-sort" style="font-size:12px;">Sort:</label>
          <select id="shop-sort">
            <option value="featured" ${sortBy === "featured" ? "selected" : ""}>Featured</option>
            <option value="price-asc" ${sortBy === "price-asc" ? "selected" : ""}>Price: Low to High</option>
            <option value="price-desc" ${sortBy === "price-desc" ? "selected" : ""}>Price: High to Low</option>
          </select>
        </div>
      </div>

      <div class="products-grid">
        ${items.map(renderProductCard).join("")}
      </div>
    `;
  }

  function renderSearch(queryParams) {
    const q = (queryParams.get("q") || "").trim();
    const ql = q.toLowerCase();
    const matchedProducts = DATA.products.filter(
      (p) =>
        !ql ||
        p.name.toLowerCase().includes(ql) ||
        p.sku.toLowerCase().includes(ql) ||
        p.category.toLowerCase().includes(ql) ||
        p.chemistry.toLowerCase().includes(ql) ||
        p.specs.toLowerCase().includes(ql)
    );
    const matchedMarkets = DATA.categories.filter(
      (c) => !ql || c.title.toLowerCase().includes(ql) || c.description.toLowerCase().includes(ql)
    );

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Search</div>
          <h1 class="page-title">Search Results ${q ? `for "${escapeHtml(q)}"` : ""}</h1>
          <p class="page-subtitle">Found ${matchedProducts.length} products and ${matchedMarkets.length} market solutions.</p>
        </div>
      </div>
      ${
        matchedMarkets.length
          ? `<h2 class="section-heading">Matching Markets</h2>
             <div class="three-col" style="margin-bottom:20px;">
               ${matchedMarkets
                 .map(
                   (m) => `<div class="card-box">
                     <h3><a href="#/market/${m.slug}">${escapeHtml(m.title)}</a></h3>
                     <p>${escapeHtml(m.description)}</p>
                   </div>`
                 )
                 .join("")}
             </div>`
          : ""
      }
      <h2 class="section-heading">Matching Products</h2>
      ${
        matchedProducts.length
          ? `<div class="products-grid">${matchedProducts.map(renderProductCard).join("")}</div>`
          : `<div class="card-box"><p>No matching SKUs found. Try searching <code>LiFePO4</code>, <code>18650</code>, <code>charger</code>, or <code>drone</code>.</p></div>`
      }
    `;
  }

  function renderRequestProposal() {
    const draft = state.rfqDraft || {};
    const prefillNotes = draft.voltage
      ? `Target Application: ${draft.market}\nChemistry: ${draft.chem}\nVoltage: ${draft.voltage}\nCapacity: ${draft.cap}\nBMS: ${draft.bms}\nEst. Annual Volume: ${draft.qty}`
      : "";

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Request Proposal</div>
          <h1 class="page-title">Request OEM / Custom Proposal</h1>
          <p class="page-subtitle">Submit battery pack specifications, bulk SKU quotes, or NetSuite B2B RFQ inquiries.</p>
        </div>
      </div>

      <div class="two-col">
        <form id="rfqForm" class="card-box">
          <div class="form-grid">
            <div class="form-field">
              <label for="rfq-name">Full Name *</label>
              <input id="rfq-name" type="text" required placeholder="Alex Rivera" />
            </div>
            <div class="form-field">
              <label for="rfq-company">Company *</label>
              <input id="rfq-company" type="text" required placeholder="Acme Robotics Inc." />
            </div>
            <div class="form-field">
              <label for="rfq-email">Work Email *</label>
              <input id="rfq-email" type="email" required placeholder="engineering@company.com" />
            </div>
            <div class="form-field">
              <label for="rfq-phone">Phone</label>
              <input id="rfq-phone" type="tel" placeholder="(510) 555-0148" />
            </div>
            <div class="form-field full">
              <label for="rfq-specs">Technical Requirements / SKU List *</label>
              <textarea id="rfq-specs" required placeholder="Specify voltage, capacity, discharge current, dimensions, certifications, or SKU quantities...">${escapeHtml(prefillNotes)}</textarea>
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary">Submit Proposal Request</button>
            </div>
          </div>
          <div id="rfq-result"></div>
        </form>

        <div class="card-box tinted">
          <h2>Recent Submitted Proposals (${state.proposals.length})</h2>
          ${
            state.proposals.length
              ? state.proposals
                  .slice(-3)
                  .reverse()
                  .map(
                    (p) => `<div style="border-top:1px solid #ddd;padding:8px 0;font-size:12px;">
                      <strong>${escapeHtml(p.ref)}</strong> — ${escapeHtml(p.company)}<br/>
                      <span style="color:#666;">${escapeHtml(p.date)}</span>
                    </div>`
                  )
                  .join("")
              : `<p style="font-size:12px;color:#666;">No proposals submitted in this browser session yet.</p>`
          }
        </div>
      </div>
    `;
  }

  function renderBasket() {
    const rows = state.basket
      .map((item) => {
        const p = DATA.products.find((prod) => prod.sku === item.sku);
        if (!p) return null;
        return { ...p, qty: item.qty, lineTotal: p.price * item.qty };
      })
      .filter(Boolean);

    const subtotal = rows.reduce((s, r) => s + r.lineTotal, 0);

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Items in Basket</div>
          <h1 class="page-title">Items in Basket</h1>
          <p class="page-subtitle">Simulated shopping basket &amp; B2B quote export.</p>
        </div>
        <a href="#/shop" class="btn btn-outline">Continue Shopping</a>
      </div>

      ${
        rows.length
          ? `<div class="card-box">
              <table class="spec-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Product</th>
                    <th>Unit Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `<tr>
                        <td><code>${escapeHtml(r.sku)}</code></td>
                        <td><strong>${escapeHtml(r.name)}</strong></td>
                        <td>$${r.price.toFixed(2)}</td>
                        <td>
                          <div class="qty-control">
                            <button type="button" data-qty-sku="${escapeHtml(r.sku)}" data-qty-delta="-1">-</button>
                            <span>${r.qty}</span>
                            <button type="button" data-qty-sku="${escapeHtml(r.sku)}" data-qty-delta="1">+</button>
                          </div>
                        </td>
                        <td><strong>$${r.lineTotal.toFixed(2)}</strong></td>
                        <td><button type="button" class="btn btn-outline btn-sm" data-qty-sku="${escapeHtml(r.sku)}" data-qty-delta="${-r.qty}">Remove</button></td>
                      </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:12px;">
                <div style="font-size:16px;">Estimated Total: <strong style="color:#CF1F2E;">$${subtotal.toFixed(2)}</strong></div>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-outline" id="convert-to-rfq">Convert Basket to B2B Quote</button>
                  <button type="button" class="btn btn-primary" id="demo-checkout">Simulate Checkout</button>
                </div>
              </div>
              <div id="basket-status"></div>
            </div>`
          : `<div class="card-box tinted">
              <p style="margin-bottom:10px;">Your basket is currently empty.</p>
              <a href="#/shop" class="btn btn-primary">Browse Tenergy Catalog</a>
            </div>`
      }
    `;
  }

  function renderAccount(queryParams) {
    const mode = queryParams.get("mode") || "login";
    if (!state.user) {
      return `
        <div class="page-header">
          <div>
            <div class="breadcrumb"><a href="#/">Home</a> / ${mode === "register" ? "Register" : "Login"}</div>
            <h1 class="page-title">${mode === "register" ? "Create B2B / Retail Account" : "Customer Portal Login"}</h1>
            <p class="page-subtitle">Simulated customer portal replacing NetSuite securedcheckout login.</p>
          </div>
        </div>
        <form id="authForm" class="card-box" style="max-width:460px;">
          <div class="form-grid">
            <div class="form-field full">
              <label for="auth-name">Full Name / Contact</label>
              <input id="auth-name" type="text" required value="Demo Buyer" />
            </div>
            <div class="form-field full">
              <label for="auth-email">Email</label>
              <input id="auth-email" type="email" required value="buyer@example.com" />
            </div>
            <div class="form-field full">
              <label for="auth-company">Company (Optional)</label>
              <input id="auth-company" type="text" value="Tenergy Migration Test Co." />
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary">${mode === "register" ? "Register Demo Account" : "Sign In (Demo)"}</button>
            </div>
          </div>
        </form>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / My Account</div>
          <h1 class="page-title">Welcome, ${escapeHtml(state.user.name)}</h1>
          <p class="page-subtitle">${escapeHtml(state.user.company)} • ${escapeHtml(state.user.email)}</p>
        </div>
        <a href="#/logout" class="btn btn-outline">Sign Out</a>
      </div>
      <div class="two-col">
        <div class="card-box">
          <h2>Sample Order History (ERP Sync Simulation)</h2>
          <table class="spec-table">
            <thead><tr><th>Order #</th><th>Date</th><th>Items</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>SO-88412</td><td>2026-10-14</td><td>30005-0 (×100)</td><td>Shipped</td></tr>
              <tr><td>SO-88109</td><td>2026-09-02</td><td>33110-0 (×4)</td><td>Delivered</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-box tinted">
          <h2>Migration Notes</h2>
          <p>In a headless replacement for NetSuite SiteBuilder, this portal connects via REST/GraphQL to your new storefront &amp; ERP backend for live inventory, tier pricing, and NetSuite order sync.</p>
        </div>
      </div>
    `;
  }

  function renderAbout() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / About Tenergy</div>
          <h1 class="page-title">About Tenergy</h1>
          <p class="page-subtitle">The Leader in Total Power Solutions — Fremont, California.</p>
        </div>
      </div>
      <div class="two-col">
        <div class="card-box">
          <h2>Company Overview</h2>
          <p style="margin-bottom:10px;">Founded in Silicon Valley, Tenergy designs, manufactures, and distributes rechargeable batteries, custom battery packs, BMS/PCM protection circuits, and smart chargers for OEM and consumer applications worldwide.</p>
          <ul class="clean-list">
            <li>ISO 9001 &amp; ISO 13485 quality management capabilities</li>
            <li>In-house US engineering, prototyping, and pack assembly</li>
            <li>Dedicated support for Drone, Medical, Data Center, and EV markets</li>
          </ul>
        </div>
        <div class="card-box tinted">
          <h2>Why This Simulation Exists</h2>
          <p>This prototype faithfully models <code>tenergy.com</code> without legacy NetSuite SiteBuilder tables or jQuery 1.5—making it straightforward to port into Next.js, Shopify Hydrogen, WooCommerce, or BigCommerce.</p>
        </div>
      </div>
    `;
  }

  function renderContact() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Contact Us</div>
          <h1 class="page-title">Contact Tenergy</h1>
          <p class="page-subtitle">Corporate Headquarters &amp; Engineering Support.</p>
        </div>
      </div>
      <div class="two-col">
        <form id="contactForm" class="card-box">
          <div class="form-grid">
            <div class="form-field"><label for="c-name">Name</label><input id="c-name" required /></div>
            <div class="form-field"><label for="c-email">Email</label><input id="c-email" type="email" required /></div>
            <div class="form-field full"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
            <div class="form-field full"><button type="submit" class="btn btn-primary">Send Message</button></div>
          </div>
          <div id="contact-status"></div>
        </form>
        <div class="card-box tinted">
          <h2>Fremont Headquarters</h2>
          <p>436 Kato Terrace, Fremont, CA 94539</p>
          <p style="margin-top:6px;">Mon–Fri: 8:30 AM – 5:30 PM PT</p>
          <p style="margin-top:10px;"><a href="#/request-proposal" class="view-more-link">Need an OEM quote? Request Proposal →</a></p>
        </div>
      </div>
    `;
  }

  function renderSitemap() {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / Site map</div>
          <h1 class="page-title">Site Map</h1>
        </div>
      </div>
      <div class="three-col">
        <div class="card-box">
          <h3>Core Navigation</h3>
          <ul class="clean-list">
            <li><a href="#/">Home</a></li>
            <li><a href="#/markets">Markets &amp; Applications</a></li>
            <li><a href="#/power-technology">Power Technology</a></li>
            <li><a href="#/products-services">Products &amp; Services</a></li>
            <li><a href="#/battery-design">Battery Design</a></li>
            <li><a href="#/shop">Shop (Catalog)</a></li>
          </ul>
        </div>
        <div class="card-box">
          <h3>Market Verticals</h3>
          <ul class="clean-list">
            ${DATA.categories.map((c) => `<li><a href="#/market/${c.slug}">${escapeHtml(c.title)}</a></li>`).join("")}
          </ul>
        </div>
        <div class="card-box">
          <h3>Account &amp; B2B</h3>
          <ul class="clean-list">
            <li><a href="#/request-proposal">Request Proposal</a></li>
            <li><a href="#/account">My Account / Login</a></li>
            <li><a href="#/basket">Items in Basket</a></li>
            <li><a href="#/about">About Tenergy</a></li>
            <li><a href="#/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderBlogOrRss(kind) {
    return `
      <div class="page-header">
        <div>
          <div class="breadcrumb"><a href="#/">Home</a> / ${kind === "rss" ? "RSS Feed" : "Blog"}</div>
          <h1 class="page-title">${kind === "rss" ? "Tenergy Power Updates (RSS Simulation)" : "Tenergy Engineering Blog"}</h1>
        </div>
      </div>
      <div class="card-box">
        <h3>Migrating Legacy NetSuite Commerce to a Modern Headless Stack</h3>
        <p style="margin-top:6px;">Static HTML/JSON architectures eliminate table-based NetSuite templates, improve Lighthouse performance, and cleanly separate catalog data from presentation.</p>
      </div>
    `;
  }

  // ---------- Router & Event Binding ----------
  function renderRoute() {
    clearInterval(heroTimer);
    const main = document.getElementById("app-main");
    if (!main) return;

    const rawHash = window.location.hash || "#/";
    const [pathPart, queryStr = ""] = rawHash.slice(1).split("?");
    const path = pathPart || "/";
    const queryParams = new URLSearchParams(queryStr);

    if (path === "/logout") {
      state.user = null;
      saveState();
      window.location.hash = "#/";
      return;
    }

    let html = "";
    if (path === "/") html = renderHome();
    else if (path === "/markets") html = renderMarkets();
    else if (path.startsWith("/market/")) html = renderMarketDetail(path.replace("/market/", ""));
    else if (path === "/power-technology") html = renderPowerTech();
    else if (path === "/products-services") html = renderProductsServices();
    else if (path === "/battery-design") html = renderBatteryDesign();
    else if (path === "/shop") html = renderShop(queryParams);
    else if (path === "/search") html = renderSearch(queryParams);
    else if (path === "/request-proposal") html = renderRequestProposal();
    else if (path === "/basket") html = renderBasket();
    else if (path === "/account") html = renderAccount(queryParams);
    else if (path === "/about") html = renderAbout();
    else if (path === "/contact") html = renderContact();
    else if (path === "/sitemap") html = renderSitemap();
    else if (path === "/blog" || path === "/rss") html = renderBlogOrRss(path.slice(1));
    else html = renderHome();

    main.innerHTML = html;
    highlightNav(path);
    bindViewEvents(path, queryParams);
    window.scrollTo(0, 0);
  }

  function highlightNav(path) {
    document.querySelectorAll(".nav-list a[data-nav]").forEach((a) => {
      const target = "/" + a.dataset.nav;
      const isMatch = path === target || (target === "/markets" && path.startsWith("/market/"));
      a.classList.toggle("active", isMatch);
    });
  }

  function bindViewEvents(path, queryParams) {
    if (path === "/") bindHomeEvents();

    // Product Add & Quick View buttons
    document.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => addToBasket(btn.dataset.add, 1));
    });
    document.querySelectorAll("[data-qv]").forEach((btn) => {
      btn.addEventListener("click", () => openQuickView(btn.dataset.qv));
    });

    // Shop Filters & Sort
    document.querySelectorAll("[data-shop-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sort = queryParams.get("sort") || "featured";
        window.location.hash = `#/shop?cat=${encodeURIComponent(btn.dataset.shopCat)}&sort=${encodeURIComponent(sort)}`;
      });
    });
    const sortEl = document.getElementById("shop-sort");
    if (sortEl) {
      sortEl.addEventListener("change", () => {
        const cat = queryParams.get("cat") || "All";
        window.location.hash = `#/shop?cat=${encodeURIComponent(cat)}&sort=${encodeURIComponent(sortEl.value)}`;
      });
    }

    // Market detail RFQ button
    const mRfq = document.getElementById("market-rfq-btn");
    if (mRfq) {
      mRfq.addEventListener("click", () => {
        const slug = path.replace("/market/", "");
        const m = DATA.categories.find((c) => c.slug === slug);
        state.rfqDraft = { market: m ? m.title : slug, chem: "TBD", voltage: "TBD", cap: "TBD", bms: "Custom", qty: "Quote" };
        saveState();
        window.location.hash = "#/request-proposal";
      });
    }

    // Battery design configurator
    const designForm = document.getElementById("designForm");
    if (designForm) {
      designForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.rfqDraft = {
          market: document.getElementById("des-market").value,
          chem: document.getElementById("des-chem").value,
          voltage: document.getElementById("des-volt").value,
          cap: document.getElementById("des-cap").value,
          bms: document.getElementById("des-bms").value,
          qty: document.getElementById("des-qty").value
        };
        saveState();
        window.location.hash = "#/request-proposal";
      });
    }

    // RFQ Form
    const rfqForm = document.getElementById("rfqForm");
    if (rfqForm) {
      rfqForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const ref = "RFQ-" + Math.floor(10000 + Math.random() * 90000);
        state.proposals.push({
          ref,
          company: document.getElementById("rfq-company").value.trim(),
          date: new Date().toLocaleDateString()
        });
        state.rfqDraft = null;
        saveState();
        document.getElementById("rfq-result").innerHTML =
          `<div class="alert-success"><strong>Proposal Request Recorded (${ref})</strong> — In production, this posts to your CRM/ERP webhook instead of NetSuite.</div>`;
        rfqForm.reset();
      });
    }

    // Basket controls
    document.querySelectorAll("[data-qty-sku]").forEach((btn) => {
      btn.addEventListener("click", () => updateBasketQty(btn.dataset.qtySku, Number(btn.dataset.qtyDelta)));
    });
    const convertBtn = document.getElementById("convert-to-rfq");
    if (convertBtn) {
      convertBtn.addEventListener("click", () => {
        const summary = state.basket.map((b) => `${b.sku} x ${b.qty}`).join(", ");
        state.rfqDraft = { market: "Wholesale / Basket Quote", chem: "Catalog", voltage: "Various", cap: summary, bms: "Standard", qty: "Basket" };
        saveState();
        window.location.hash = "#/request-proposal";
      });
    }
    const checkoutBtn = document.getElementById("demo-checkout");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const statusEl = document.getElementById("basket-status");
        if (statusEl) {
          statusEl.innerHTML = `<div class="alert-success"><strong>Simulated Checkout Ready:</strong> Connect Stripe, Shopify Checkout, or PayPal here when migrating off NetSuite.</div>`;
        }
      });
    }

    // Auth Form
    const authForm = document.getElementById("authForm");
    if (authForm) {
      authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.user = {
          name: document.getElementById("auth-name").value.trim(),
          email: document.getElementById("auth-email").value.trim(),
          company: document.getElementById("auth-company").value.trim() || "Retail Customer"
        };
        saveState();
        window.location.hash = "#/account";
      });
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("contact-status").innerHTML =
          `<div class="alert-success">Message captured in prototype mode. Connect Formspree, Resend, or your API endpoint for live delivery.</div>`;
        contactForm.reset();
      });
    }
  }

  function openQuickView(sku) {
    const p = DATA.products.find((prod) => prod.sku === sku);
    const modal = document.getElementById("quickview-modal");
    const body = document.getElementById("qv-body");
    if (!p || !modal || !body) return;

    body.innerHTML = `
      <h2 id="qv-title" style="margin-bottom:6px;">${escapeHtml(p.name)}</h2>
      <p style="font-size:12px;color:#666;margin-bottom:12px;">SKU: <code>${escapeHtml(p.sku)}</code> • ${escapeHtml(p.category)} • ${escapeHtml(p.chemistry)}</p>
      <div class="two-col">
        <div class="product-visual" style="height:170px;border:1px solid #eee;border-radius:6px;">${productSvg(p)}</div>
        <div>
          <p style="margin-bottom:8px;"><strong>Voltage:</strong> ${escapeHtml(p.voltage)}</p>
          <p style="margin-bottom:8px;"><strong>Capacity / Rating:</strong> ${escapeHtml(p.capacity)}</p>
          <p style="margin-bottom:10px;">${escapeHtml(p.specs)}</p>
          <p style="font-size:18px;font-weight:700;color:#CF1F2E;margin-bottom:4px;">$${p.price.toFixed(2)}</p>
          <p style="font-size:11.5px;color:#666;margin-bottom:12px;">${escapeHtml(p.bulkNote)}</p>
          <button type="button" class="btn btn-primary" id="qv-add-btn">Add to Basket</button>
        </div>
      </div>
    `;
    modal.hidden = false;
    document.getElementById("qv-add-btn").addEventListener("click", () => {
      addToBasket(p.sku, 1);
      modal.hidden = true;
    });
  }

  // ---------- Bootstrap ----------
  window.addEventListener("DOMContentLoaded", () => {
    updateHeaderUI();

    const searchForm = document.getElementById("searchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("txtSearch").value.trim();
        window.location.hash = `#/search?q=${encodeURIComponent(q)}`;
      });
    }

    const dismiss = document.getElementById("proto-dismiss");
    if (dismiss) {
      dismiss.addEventListener("click", () => {
        document.getElementById("proto-banner").style.display = "none";
      });
    }

    const qvModal = document.getElementById("quickview-modal");
    const qvClose = document.getElementById("qv-close");
    if (qvClose && qvModal) {
      qvClose.addEventListener("click", () => (qvModal.hidden = true));
      qvModal.addEventListener("click", (e) => {
        if (e.target === qvModal) qvModal.hidden = true;
      });
    }

    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  });
})();
