// ============ PRODUCT DATA ============
const products = [
  {
    name: "7 sec Biological Indicator for Steam – Photon (BT225)",
    code: "BT225",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/7-sec-Biological-Indicator-for-Steam-Photon-2.png",
    desc: "Ultra-rapid 7-second readout biological indicator for steam sterilization validation."
  },
  {
    name: "BT10 Biological Indicator EO Sterilization",
    code: "BT10",
    category: "ETO",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png",
    desc: "Self-contained biological indicator for ethylene oxide sterilization monitoring."
  },
  {
    name: "BT110 EO Rapid Biological Indicator",
    code: "BT110",
    category: "ETO",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png",
    desc: "Rapid-readout EO biological indicator for fast and reliable sterilization validation."
  },
  {
    name: "BT20 Biological Indicator Steam Sterilization",
    code: "BT20",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png",
    desc: "Standard self-contained biological indicator for steam sterilization processes."
  },
  {
    name: "BT22/6 Self-contained Spore Ampoules for Steam",
    code: "BT22/6",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png",
    desc: "Self-contained spore ampoules designed for steam sterilization monitoring."
  },
  {
    name: "BT220 Steam Rapid Biological Indicator",
    code: "BT220",
    category: "Steam",
    image: "https://www.graylinemedical.com/cdn/shop/products/TEFBT220_PRI01_1200x1200.jpg?v=1597359191",
    desc: "Rapid-readout biological indicator for steam sterilization with quick results."
  },
  {
    name: "BT222 Steam Super Rapid Biological Indicator",
    code: "BT222",
    category: "Steam",
    image: "https://www.graylinemedical.com/cdn/shop/products/TEFBT222_PRI01_1200x1200.jpg?v=1597359193",
    desc: "Super rapid biological indicator for steam sterilization with ultra-fast readout."
  },
  {
    name: "BT224 Steam Ultra Rapid Biological Indicator",
    code: "BT224",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/20min-Biological-Indicator-for-Steam-4.png",
    desc: "Ultra-rapid biological indicator for the fastest steam sterilization validation."
  },
  {
    name: "BT23/6 Self-contained Spore Ampoules for Steam",
    code: "BT23/6",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png",
    desc: "Self-contained spore ampoules for reliable steam sterilization monitoring."
  },
  {
    name: "BT24-6 Low Temperature Biological Steam Indicator",
    code: "BT24/6",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png",
    desc: "Low temperature biological indicator for specialized steam sterilization cycles."
  },
  {
    name: "BT30 Biological Indicator Dry Heat Sterilization",
    code: "BT30",
    category: "Dry Heat",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-Dry-Heat-1.png",
    desc: "Biological indicator specifically designed for dry heat sterilization validation."
  },
  {
    name: "BT40/6 ETO Biological Indicator Spore Strips",
    code: "BT40/6",
    category: "ETO",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png",
    desc: "ETO biological indicator spore strips for ethylene oxide sterilization monitoring."
  },
  {
    name: "BT50/6 Biological Indicator Spore Strips",
    code: "BT50/6",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png",
    desc: "Biological indicator spore strips for steam sterilization process validation."
  },
  {
    name: "BT91 Biological Indicator",
    code: "BT91",
    category: "Steam",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png",
    desc: "Versatile biological indicator for general sterilization monitoring applications."
  },
  {
    name: "BT93/6 Spore Coupon for Hydrogen Peroxide",
    code: "BT93/6",
    category: "H2O2",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png",
    desc: "Spore coupon designed for hydrogen peroxide plasma sterilization validation."
  },
  {
    name: "BT93/6 Spore Coupons for H2O2 Sterilization",
    code: "BT93/6",
    category: "H2O2",
    image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png",
    desc: "Spore coupons for hydrogen peroxide sterilization process monitoring."
  }
];

// ============ STATE ============
let activeFilter = "All";

// ============ RENDER FILTER TABS ============
function renderFilterTabs() {
  const categories = ["All", "Steam", "ETO", "Dry Heat", "H2O2"];
  const container = document.getElementById("filterTabs");
  container.innerHTML = categories.map(cat => `
    <button
      class="filter-tab ${cat === activeFilter ? 'active' : ''}"
      onclick="setFilter('${cat}')"
    >${cat}</button>
  `).join("");
}

// ============ SET FILTER ============
function setFilter(cat) {
  activeFilter = cat;
  renderFilterTabs();
  renderProducts();
}

// ============ RENDER PRODUCTS ============
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("productCount");

  const filtered = activeFilter === "All"
    ? products
    : products.filter(p => p.category === activeFilter);

  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'product-img-placeholder\\'>📦</div>'">
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <button class="btn-enquire" onclick="enquireProduct('${p.code}')">Enquire Now</button>
      </div>
    </div>
  `).join("");
}

// ============ ENQUIRE PRODUCT ============
function enquireProduct(code) {
  openQuoteModal();
  setTimeout(() => {
    const productInput = document.getElementById('quoteProduct');
    if (productInput) productInput.value = code;
  }, 100);
}

// ============ MODAL CONTROLS ============
function openQuoteModal() {
  document.getElementById("quoteModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function openPartnerModal() {
  document.getElementById("partnerModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.body.style.overflow = "";
}

// Close modal on backdrop click
document.addEventListener("click", (e) => {
  if (e.target.id === "quoteModal") closeModal("quoteModal");
  if (e.target.id === "partnerModal") closeModal("partnerModal");
});

// Close modal on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("quoteModal");
    closeModal("partnerModal");
  }
});

// ============ FORM SUBMISSION ============
function submitQuote(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll("input, textarea");
  let msg = "Hello SPL Biotech, I would like to request a quote.\n\n";
  inputs.forEach(input => {
    if (input.value.trim()) {
      msg += `${input.placeholder}: ${input.value}\n`;
    }
  });
  window.open(`https://wa.me/919871709276?text=${encodeURIComponent(msg)}`, "_blank");
  form.reset();
  closeModal("quoteModal");
  showToast();
}

function submitPartner(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll("input, textarea");
  let msg = "Hello SPL Biotech, I would like to partner with you.\n\n";
  inputs.forEach(input => {
    if (input.value.trim()) {
      msg += `${input.placeholder}: ${input.value}\n`;
    }
  });
  window.open(`https://wa.me/919871709276?text=${encodeURIComponent(msg)}`, "_blank");
  form.reset();
  closeModal("partnerModal");
  showToast();
}

// ============ TOAST ============
function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => { toast.classList.remove("show"); }, 3000);
}

// ============ MOBILE MENU ============
function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

// Close mobile menu on link click
document.querySelectorAll("#mobileMenu a").forEach(a => {
  a.addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.remove("open");
  });
});

// ============ SCROLL TO TOP ============
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu if open
  document.getElementById("mobileMenu").classList.remove("open");
}

// ============ INIT ============
renderFilterTabs();
renderProducts();
