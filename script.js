/* =========================================================================
   Pallets O' Plenty — Emmetsburg, IA Concept Storefront Interactions
   ========================================================================= */

const STORE_LOCATION = "Pallets O' Plenty — Inside the Old Church, Emmetsburg, IA";
const WATCHLIST_STORAGE_KEY = "pop_emmetsburg_watchlist_v1";
const ALERTS_STORAGE_KEY = "pop_emmetsburg_alerts_v1";

// Sample piece-by-piece inventory for concept preview
const ITEMS_DATA = [
  {
    id: "EM-052",
    title: "Enameled Dutch Oven (6 Qt)",
    category: "home",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "Direct Price",
    price: 49,
    retail: 129,
    qtyLabel: "1 available",
    lowStock: true,
    postedDaysAgo: 0,
    featured: true,
    image: "images/cat-home.jpg",
    imageAlt: "Cast iron enameled Dutch oven and surplus kitchenware displayed on a wooden pallet",
    shortDesc:
      "Heavy 6-quart enameled cast-iron Dutch oven—great for chili, roasts, or baking bread. Oven-safe to 500°F.",
    notes:
      "Sample listing: factory-sealed box with light shelf wear on the outer lid. Swap in your actual item photo and notes here.",
    details: [
      ["Size", "6 Quart"],
      ["Material", "Enameled cast iron"],
      ["How Sold", "Single piece"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing for concept preview—confirm exact condition and sale terms before posting.",
  },
  {
    id: "EM-044",
    title: "20V Cordless Drill Kit",
    category: "tools",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "FB Auction",
    price: 68,
    retail: 149,
    qtyLabel: "1 kit",
    lowStock: true,
    postedDaysAgo: 0,
    featured: true,
    image: "images/cat-tools.jpg",
    imageAlt: "Cordless drill, socket wrench set, tape measure, and LED work light arranged on wood",
    shortDesc:
      "Brushless 20V cordless drill with battery and charger in original box—a solid garage or shop upgrade.",
    notes:
      "Sample listing: ideal format for a Facebook auction post with a starting bid and clear close time.",
    details: [
      ["Includes", "Drill, battery, charger"],
      ["Packaging", "Original box"],
      ["Format", "Facebook Auction"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample auction preview—add your starting bid, increment, and close time on Facebook.",
  },
  {
    id: "EM-047",
    title: "Wireless Over-Ear Headphones",
    category: "electronics",
    condition: "openbox",
    conditionLabel: "Open Box",
    saleType: "Direct Price",
    price: 42,
    retail: 119,
    qtyLabel: "1 pair",
    lowStock: true,
    postedDaysAgo: 1,
    featured: true,
    image: "images/cat-electronics.jpg",
    imageAlt: "Over-ear headphones, compact Bluetooth speaker, and mechanical keyboard on pale wood",
    shortDesc:
      "Comfortable wireless over-ear headphones in an opened retail box with USB-C charging cord.",
    notes:
      "Sample listing: box corner is creased from shipping; headphones look clean inside.",
    details: [
      ["Connectivity", "Bluetooth wireless"],
      ["Cord", "USB-C included"],
      ["How Sold", "Single piece"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing—note on Facebook whether electronics are tested or sold as-is.",
  },
  {
    id: "EM-042",
    title: "12-Cup Matte Black Coffee Maker",
    category: "home",
    condition: "openbox",
    conditionLabel: "Open Box",
    saleType: "Direct Price",
    price: 34,
    retail: 79,
    qtyLabel: "2 available",
    lowStock: false,
    postedDaysAgo: 1,
    featured: true,
    image: "images/cat-home.jpg",
    imageAlt: "Matte black coffee maker, stainless toaster, and blender on a clean wooden display",
    shortDesc:
      "Programmable drip coffee maker with glass carafe and clean matte-black finish.",
    notes:
      "Sample listing: outer carton opened; carafe and basket present.",
    details: [
      ["Capacity", "12 cups"],
      ["Finish", "Matte black"],
      ["How Sold", "Single piece"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing—swap for real details, photos, and availability.",
  },
  {
    id: "EM-049",
    title: "Folding Canvas Camp Chair",
    category: "outdoor",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "Direct Price",
    price: 24,
    retail: 58,
    qtyLabel: "3 available",
    lowStock: false,
    postedDaysAgo: 2,
    featured: true,
    image: "images/cat-outdoor.jpg",
    imageAlt: "Metal patio lantern, folded canvas camp chair, garden tool, and galvanized watering can",
    shortDesc:
      "Sturdy folding camp chair with carry bag—handy for ballgames, Five Island Lake, or backyard fires.",
    notes:
      "Sample listing: brand-new seasonal overstock with no scuffs or tears.",
    details: [
      ["Storage", "Carry bag included"],
      ["Use", "Yard / Lake / Games"],
      ["How Sold", "Each"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing for concept preview.",
  },
  {
    id: "EM-051",
    title: "40-Piece Socket Wrench Set",
    category: "tools",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "FB Auction",
    price: 29,
    retail: 69,
    qtyLabel: "1 case",
    lowStock: true,
    postedDaysAgo: 2,
    featured: false,
    image: "images/cat-tools.jpg",
    imageAlt: "Socket wrench case and hand tools displayed on wood",
    shortDesc:
      "Compact Metric & SAE socket kit in a molded plastic carry case—great truck or farmhouse backup set.",
    notes:
      "Sample listing: sealed case, ready for an evening Facebook auction.",
    details: [
      ["Pieces", "40 pc Metric/SAE"],
      ["Case", "Molded carry case"],
      ["Format", "Facebook Auction"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample auction preview.",
  },
  {
    id: "EM-056",
    title: "Portable Fabric Bluetooth Speaker",
    category: "electronics",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "FB Auction",
    price: 26,
    retail: 65,
    qtyLabel: "1 unit",
    lowStock: true,
    postedDaysAgo: 0,
    featured: false,
    image: "images/cat-electronics.jpg",
    imageAlt: "Compact fabric Bluetooth speaker on wooden display surface",
    shortDesc:
      "Compact fabric-wrapped wireless speaker—easy to toss in a garage, kitchen, or boat bag.",
    notes:
      "Sample listing: unopened overstock packaging.",
    details: [
      ["Power", "Rechargeable"],
      ["Style", "Fabric wrap"],
      ["Format", "Facebook Auction"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing for concept preview.",
  },
  {
    id: "EM-058",
    title: "Patio Lantern & Watering Can Pair",
    category: "outdoor",
    condition: "overstock",
    conditionLabel: "New Overstock",
    saleType: "Direct Price",
    price: 29,
    retail: 72,
    qtyLabel: "1 pair",
    lowStock: true,
    postedDaysAgo: 3,
    featured: false,
    image: "images/cat-outdoor.jpg",
    imageAlt: "Vintage-style metal patio lantern and galvanized watering can on wood",
    shortDesc:
      "Vintage-style metal porch lantern paired with a galvanized steel watering can.",
    notes:
      "Sample listing: clean seasonal closeout—great porch gift or garden bundle.",
    details: [
      ["Includes", "Lantern + watering can"],
      ["Style", "Porch & garden"],
      ["How Sold", "2-piece pair"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing for concept preview.",
  },
  {
    id: "EM-055",
    title: "Mixed Smalls Mystery Tote",
    category: "lots",
    condition: "returns",
    conditionLabel: "Returns (As-Is)",
    saleType: "FB Auction",
    price: 85,
    retail: 310,
    qtyLabel: "1 tote",
    lowStock: true,
    postedDaysAgo: 3,
    featured: true,
    image: "images/store-bins.jpg",
    imageAlt: "Wooden crate filled with assorted boxed household goods and gadget returns",
    shortDesc:
      "Fun grab-bag box of ~20 assorted small household goods, gadgets, and sealed mailers—for treasure hunters or resellers.",
    notes:
      "Sample listing: sold strictly as-is for folks who still enjoy a bigger surprise lot once in a while.",
    details: [
      ["Size", "~20 assorted pieces"],
      ["Mix", "Home, tech & smalls"],
      ["Format", "Facebook Auction"],
      ["Pickup", "Old Church · Emmetsburg"],
    ],
    policyNote: "Sample listing—bigger lots are always marked as-is and final sale.",
  },
];

// State
const state = {
  category: "all",
  condition: "all",
  search: "",
  sort: "featured",
  savedIds: loadSavedIds(),
};

// Utilities
function loadSavedIds() {
  try {
    const raw = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id) => ITEMS_DATA.some((item) => item.id === id))
      : [];
  } catch {
    return [];
  }
}

function saveIds() {
  try {
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(state.savedIds));
  } catch {
    // ignore storage errors
  }
}

function calcSavingsPct(item) {
  return Math.round(((item.retail - item.price) / item.retail) * 100);
}

function formatMoney(num) {
  return `$${num.toLocaleString("en-US")}`;
}

function getConditionBadgeClass(condition) {
  if (condition === "overstock") return "cond-overstock-badge";
  if (condition === "openbox") return "cond-openbox-badge";
  return "cond-returns-badge";
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

// =========================================================================
// Inventory Filtering & Rendering
// =========================================================================
function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  const filtered = ITEMS_DATA.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.condition !== "all" && item.condition !== state.condition) return false;
    if (q) {
      const hay = `${item.id} ${item.title} ${item.shortDesc} ${item.category} ${item.conditionLabel} ${item.saleType}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    if (state.sort === "price-asc") return a.price - b.price;
    if (state.sort === "savings-desc") return calcSavingsPct(b) - calcSavingsPct(a);
    if (state.sort === "newest") return a.postedDaysAgo - b.postedDaysAgo;
    return Number(b.featured) - Number(a.featured) || calcSavingsPct(b) - calcSavingsPct(a);
  });
}

function renderItems() {
  const grid = document.getElementById("lotsGrid");
  const summary = document.getElementById("resultsSummary");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetFiltersBtn");
  if (!grid) return;

  const items = getFilteredItems();
  const hasActiveFilter =
    state.category !== "all" || state.condition !== "all" || state.search.trim() !== "";

  if (resetBtn) resetBtn.hidden = !hasActiveFilter;

  if (summary) {
    summary.textContent =
      items.length === 1 ? "Showing 1 sample find" : `Showing ${items.length} sample finds`;
  }

  if (items.length === 0) {
    grid.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;

  grid.innerHTML = items
    .map((item) => {
      const savePct = calcSavingsPct(item);
      const isSaved = state.savedIds.includes(item.id);
      const isAuction = item.saleType === "FB Auction";
      return `
        <article class="lot-card">
          <div class="lot-media">
            <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" width="640" height="480" />
            <div class="lot-media-top">
              <span class="lot-id-badge ${isAuction ? "is-auction" : ""}">${isAuction ? "FB AUCTION" : item.id}</span>
              <span class="savings-badge">-${savePct}% OFF</span>
            </div>
          </div>

          <div class="lot-body">
            <div class="lot-tag-row">
              <span class="cond-badge ${getConditionBadgeClass(item.condition)}">${item.conditionLabel}</span>
              <span class="qty-label ${item.lowStock ? "is-low" : ""}">${item.qtyLabel}</span>
            </div>

            <h3 class="lot-title">${item.title}</h3>
            <p class="lot-desc">${item.shortDesc}</p>

            <div class="lot-price-row">
              <div>
                <span class="lot-price-label">${isAuction ? "Est. Start" : "Sample Price"}</span>
                <span class="lot-price">${formatMoney(item.price)}</span>
              </div>
              <span class="lot-retail">Est. Retail <span>${formatMoney(item.retail)}</span></span>
            </div>

            <div class="lot-actions">
              <button type="button" class="btn btn-subtle btn-sm" data-action="details" data-item-id="${item.id}">
                Details
              </button>
              <button
                type="button"
                class="btn btn-sm ${isSaved ? "btn-held" : "btn-primary"}"
                data-action="toggle-save"
                data-item-id="${item.id}"
                aria-pressed="${isSaved}"
              >
                ${isSaved ? "✓ Watchlisted" : "Save Item"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetFilters() {
  state.category = "all";
  state.condition = "all";
  state.search = "";
  state.sort = "featured";

  document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
    const active = btn.dataset.category === "all";
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const searchInput = document.getElementById("lotSearch");
  const condSelect = document.getElementById("conditionFilter");
  const sortSelect = document.getElementById("sortSelect");
  if (searchInput) searchInput.value = "";
  if (condSelect) condSelect.value = "all";
  if (sortSelect) sortSelect.value = "featured";

  renderItems();
}

// =========================================================================
// Watchlist Logic & Slide-Over Drawer
// =========================================================================
function toggleSave(itemId) {
  const item = ITEMS_DATA.find((entry) => entry.id === itemId);
  if (!item) return;

  const idx = state.savedIds.indexOf(itemId);
  if (idx === -1) {
    state.savedIds.push(itemId);
    showToast(`Saved "${item.title}" to your Watchlist.`);
  } else {
    state.savedIds.splice(idx, 1);
    showToast(`Removed "${item.title}" from your Watchlist.`);
  }

  saveIds();
  renderItems();
  renderWatchlist();
  updateWatchlistBadge();
}

function updateWatchlistBadge() {
  const badge = document.getElementById("watchlistCount");
  if (badge) badge.textContent = String(state.savedIds.length);
}

function renderWatchlist() {
  const body = document.getElementById("watchlistBody");
  const footer = document.getElementById("watchlistFooter");
  const retailEl = document.getElementById("watchRetailTotal");
  const savingsEl = document.getElementById("watchSavingsTotal");
  const priceEl = document.getElementById("watchPriceTotal");
  if (!body || !footer) return;

  const items = state.savedIds
    .map((id) => ITEMS_DATA.find((entry) => entry.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    body.innerHTML = `
      <div class="hold-empty">
        <h3>Your Watchlist is empty</h3>
        <p>Spot a piece you're interested in? Tap <strong>Save Item</strong> to keep a quick list handy before you message or bid on Facebook.</p>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  body.innerHTML = items
    .map(
      (item) => `
      <div class="hold-item">
        <img src="${item.image}" alt="${item.imageAlt}" />
        <div class="hold-item-info">
          <span class="hold-item-meta">${item.id} &middot; ${item.saleType}</span>
          <span class="hold-item-title">${item.title}</span>
          <div class="hold-item-bottom">
            <span class="hold-item-price">${formatMoney(item.price)}</span>
            <button type="button" class="btn-remove-hold" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  const totalRetail = items.reduce((sum, item) => sum + item.retail, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = totalRetail - totalPrice;

  if (retailEl) retailEl.textContent = formatMoney(totalRetail);
  if (savingsEl) {
    savingsEl.textContent = `${formatMoney(totalSavings)} (${Math.round((totalSavings / totalRetail) * 100)}%)`;
  }
  if (priceEl) priceEl.textContent = formatMoney(totalPrice);

  footer.hidden = false;
}

function openWatchlist() {
  const drawer = document.getElementById("watchlistDrawer");
  const backdrop = document.getElementById("watchlistBackdrop");
  const toggleBtn = document.getElementById("openWatchlistBtn");
  if (!drawer || !backdrop) return;

  renderWatchlist();
  backdrop.hidden = false;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeWatchlist() {
  const drawer = document.getElementById("watchlistDrawer");
  const backdrop = document.getElementById("watchlistBackdrop");
  const toggleBtn = document.getElementById("openWatchlistBtn");
  if (!drawer || !backdrop) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
  if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// =========================================================================
// Item Details Modal
// =========================================================================
function openItemModal(itemId) {
  const item = ITEMS_DATA.find((entry) => entry.id === itemId);
  const backdrop = document.getElementById("lotModalBackdrop");
  const content = document.getElementById("lotModalContent");
  if (!item || !backdrop || !content) return;

  const isSaved = state.savedIds.includes(item.id);
  const savePct = calcSavingsPct(item);
  const saveDollars = item.retail - item.price;

  content.innerHTML = `
    <div class="modal-grid">
      <div class="modal-photo-col">
        <img src="${item.image}" alt="${item.imageAlt}" />
      </div>
      <div class="modal-info-col">
        <div class="modal-meta-line">
          <span class="mono-label">${item.id}</span>
          <span class="cond-badge ${getConditionBadgeClass(item.condition)}">${item.conditionLabel}</span>
          <span class="qty-label ${item.lowStock ? "is-low" : ""}">${item.qtyLabel}</span>
        </div>

        <h2 class="modal-title" id="lotModalTitle">${item.title}</h2>

        <div class="modal-price-box">
          <span class="modal-price">${formatMoney(item.price)}</span>
          <span class="modal-retail">Est. Retail ${formatMoney(item.retail)}</span>
          <span class="modal-save-pill">SAVE ${formatMoney(saveDollars)} (${savePct}%)</span>
        </div>

        <p class="modal-notes">${item.notes}</p>

        <div class="manifest-box">
          <h4>Item Snapshot</h4>
          <ul class="manifest-list">
            ${item.details
              .map(([label, value]) => `<li><span>${label}</span><span>${value}</span></li>`)
              .join("")}
          </ul>
        </div>

        <div class="modal-actions">
          <button
            type="button"
            class="btn ${isSaved ? "btn-held" : "btn-primary"}"
            id="modalSaveBtn"
          >
            ${isSaved ? "✓ On Your Watchlist" : "Save to Watchlist"}
          </button>
          <button type="button" class="btn btn-subtle" id="modalOpenDrawerBtn">View Watchlist</button>
        </div>

        <p class="modal-policy-note">${item.policyNote}</p>
      </div>
    </div>
  `;

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";

  const modalSaveBtn = document.getElementById("modalSaveBtn");
  if (modalSaveBtn) {
    modalSaveBtn.addEventListener("click", () => {
      toggleSave(item.id);
      const nowSaved = state.savedIds.includes(item.id);
      modalSaveBtn.className = `btn ${nowSaved ? "btn-held" : "btn-primary"}`;
      modalSaveBtn.textContent = nowSaved ? "✓ On Your Watchlist" : "Save to Watchlist";
    });
  }

  const openDrawerBtn = document.getElementById("modalOpenDrawerBtn");
  if (openDrawerBtn) {
    openDrawerBtn.addEventListener("click", () => {
      closeItemModal();
      openWatchlist();
    });
  }
}

function closeItemModal() {
  const backdrop = document.getElementById("lotModalBackdrop");
  if (backdrop) backdrop.hidden = true;
  document.body.style.overflow = "";
}

// =========================================================================
// Event Wiring
// =========================================================================
function initEvents() {
  // Mobile menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("siteNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Category tabs
  const tabsWrap = document.getElementById("categoryTabs");
  if (tabsWrap) {
    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      tabsWrap.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderItems();
    });
  }

  // Search / Condition / Sort
  document.getElementById("lotSearch")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderItems();
  });

  document.getElementById("conditionFilter")?.addEventListener("change", (e) => {
    state.condition = e.target.value;
    renderItems();
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderItems();
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", resetFilters);
  document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);

  // Grid actions
  document.getElementById("lotsGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const itemId = btn.dataset.itemId;
    if (btn.dataset.action === "details") {
      openItemModal(itemId);
    } else if (btn.dataset.action === "toggle-save") {
      toggleSave(itemId);
    }
  });

  // Hero featured button
  document.querySelectorAll("[data-open-lot]").forEach((el) => {
    el.addEventListener("click", () => openItemModal(el.dataset.openLot));
  });

  // Modal close
  document.getElementById("closeLotModalBtn")?.addEventListener("click", closeItemModal);
  document.getElementById("lotModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "lotModalBackdrop") closeItemModal();
  });

  // Watchlist drawer
  document.getElementById("openWatchlistBtn")?.addEventListener("click", openWatchlist);
  document.getElementById("closeWatchlistBtn")?.addEventListener("click", closeWatchlist);
  document.getElementById("watchlistBackdrop")?.addEventListener("click", closeWatchlist);

  document.getElementById("watchlistBody")?.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) toggleSave(removeBtn.dataset.removeId);
  });

  // Copy Watchlist text for Facebook message
  document.getElementById("copyWatchlistBtn")?.addEventListener("click", async () => {
    const lines = state.savedIds
      .map((id) => ITEMS_DATA.find((entry) => entry.id === id))
      .filter(Boolean)
      .map((item) => `- ${item.title} (${item.id}, ${item.saleType})`);

    if (!lines.length) return;
    const text = `Hi! I'm interested in checking on:\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied your list! Paste it into a Facebook message anytime.");
    } catch {
      showToast("Ready to send—copy items from your Watchlist.");
    }
  });

  // Facebook placeholder button
  document.getElementById("fbPlaceholderBtn")?.addEventListener("click", () => {
    showToast("Concept mockup: drop the Pallets O' Plenty Facebook page URL here.");
  });

  // Escape key closes modal/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeItemModal();
      closeWatchlist();
    }
  });

  // Drop Alerts Form (demo)
  const alertsForm = document.getElementById("alertsForm");
  if (alertsForm) {
    alertsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const contact = document.getElementById("alertContact")?.value.trim() || "";
      const feedback = document.getElementById("alertsFeedback");
      const interests = Array.from(alertsForm.querySelectorAll('input[name="interest"]:checked')).map(
        (el) => el.value
      );

      if (!contact || (!contact.includes("@") && contact.replace(/\D/g, "").length < 7)) {
        if (feedback) {
          feedback.textContent = "Please enter a valid email address or mobile number.";
          feedback.classList.add("is-error");
        }
        return;
      }

      try {
        localStorage.setItem(
          ALERTS_STORAGE_KEY,
          JSON.stringify({ contact, interests, savedAt: new Date().toISOString() })
        );
      } catch {
        // ignore storage errors
      }

      if (feedback) {
        const list = interests.length ? interests.join(", ") : "all new posts";
        feedback.textContent = `Demo saved locally for: ${list}. Connect email or SMS when live.`;
        feedback.classList.remove("is-error");
      }
      alertsForm.reset();
      showToast("Demo alert preference saved locally!");
    });
  }

  // Inquiry Form (demo)
  const inquiryForm = document.getElementById("inquiryForm");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inqName")?.value.trim();
      const contact = document.getElementById("inqContact")?.value.trim();
      const message = document.getElementById("inqMessage")?.value.trim();
      const feedback = document.getElementById("inquiryFeedback");

      if (!name || !contact || !message) {
        if (feedback) {
          feedback.textContent = "Please fill in your name, contact info, and a short message.";
          feedback.classList.add("is-error");
        }
        return;
      }

      if (feedback) {
        feedback.textContent = `Thanks, ${name}! Demo form only — connect Facebook/email when going live.`;
        feedback.classList.remove("is-error");
      }
      inquiryForm.reset();
      showToast("Demo message noted!");
    });
  }

  // Copy Location Button
  document.getElementById("copyLocationBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STORE_LOCATION);
      showToast("Emmetsburg location note copied!");
    } catch {
      showToast(STORE_LOCATION);
    }
  });

  // Current year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

// Boot
document.addEventListener("DOMContentLoaded", () => {
  updateWatchlistBadge();
  renderItems();
  initEvents();
});
