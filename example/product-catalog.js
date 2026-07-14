import { store } from "./store.js";
import { products, sortOptions } from "./products.js";
import "./product-card.js";

const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    .catalog {
      max-width: 1280px;
      margin: 0 auto;
      padding: var(--space-6) var(--space-6);
    }

    /* Toolbar */
    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
      flex-wrap: wrap;
    }

    .toolbar__left {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .btn-filters {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: none;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: var(--space-2) var(--space-4);
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: var(--color-text);
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
    }

    .btn-filters:hover {
      border-color: var(--color-text-muted);
      background: var(--color-surface);
    }

    .btn-filters svg {
      width: 16px;
      height: 16px;
    }

    .filter-badge {
      background: var(--color-accent);
      color: var(--color-bg);
      font-size: 0.65rem;
      font-weight: 700;
      border-radius: 999px;
      min-width: 18px;
      height: 18px;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
    }

    .filter-badge.visible {
      display: flex;
    }

    .results-count {
      font-size: 0.875rem;
      color: var(--color-text-muted);
    }

    .results-count strong {
      color: var(--color-text);
      font-weight: 600;
    }

    /* Active filters chips */
    .active-filters {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin-bottom: var(--space-4);
    }

    .filter-chip {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      background: color-mix(in srgb, var(--color-accent) 12%, transparent);
      border: 1px solid color-mix(in srgb, var(--color-accent) 30%, transparent);
      border-radius: 999px;
      padding: 3px 10px 3px 12px;
      font-size: 0.75rem;
      color: var(--color-accent);
      font-weight: 500;
    }

    .chip-remove {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--color-accent);
      display: flex;
      align-items: center;
      padding: 0;
      opacity: 0.7;
      transition: opacity 0.15s;
    }

    .chip-remove:hover { opacity: 1; }

    .chip-remove svg {
      width: 13px;
      height: 13px;
    }

    /* Sort */
    .sort-select {
      background: var(--color-surface);
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: var(--space-2) var(--space-3);
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: var(--color-text);
      cursor: pointer;
      outline: none;
      transition: border-color 0.2s;
    }

    .sort-select:focus {
      border-color: var(--color-accent);
    }

    /* Grid */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: var(--space-5);
    }

    /* Empty state */
    .empty {
      grid-column: 1 / -1;
      text-align: center;
      padding: var(--space-10) var(--space-5);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-4);
    }

    .empty svg {
      width: 64px;
      height: 64px;
      color: var(--color-border-strong);
    }

    .empty__title {
      font-family: var(--font-display);
      font-size: 1.4rem;
      color: var(--color-text);
    }

    .empty__sub {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }

    .empty__cta {
      background: none;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: var(--space-2) var(--space-5);
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: var(--color-text);
      cursor: pointer;
      transition: border-color 0.2s;
    }

    .empty__cta:hover {
      border-color: var(--color-text-muted);
    }

    /* Card staggered entrance */
    product-card {
      opacity: 0;
      transform: translateY(16px);
      animation: card-in 0.4s ease forwards;
    }

    @keyframes card-in {
      to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {
      .catalog { padding: var(--space-4); }
      .grid { grid-template-columns: 1fr 1fr; gap: var(--space-3); }
      .toolbar { flex-direction: column; align-items: flex-start; }
    }

    @media (max-width: 420px) {
      .grid { grid-template-columns: 1fr; }
    }
  </style>

  <section class="catalog">
    <div class="toolbar">
      <div class="toolbar__left">
        <button class="btn-filters" id="btn-filters">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="4" y1="6" x2="20" y2="6"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
            <line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          Filtros
          <span class="filter-badge" id="filter-badge">0</span>
        </button>
        <p class="results-count" id="results-count"></p>
      </div>
      <select class="sort-select" id="sort-select">
        ${sortOptions.map(o => `<option value="${o.id}">${o.label}</option>`).join("")}
      </select>
    </div>

    <div class="active-filters" id="active-filters"></div>

    <div class="grid" id="grid"></div>
  </section>
`;

const LABEL_MAP = {
  // categories
  "latex": "Látex", "memory-foam": "Memory Foam", "resortes": "Resortes",
  "ortopedico": "Ortopédico", "hibrido": "Híbrido", "espuma": "Espuma",
  // firmness
  "soft": "Suave", "medium-soft": "Medio-Suave", "medium": "Medio",
  "medium-firm": "Medio-Firme", "firm": "Firme",
  // sizes
  "twin": "Twin", "plaza": "1 Plaza", "plaza-y-media": "1½ Plaza",
  "matrimonial": "Matrimonial", "king": "King",
  // price
  "0-150000": "Hasta $150.000",
  "150000-250000": "$150.000–$250.000",
  "250000-320000": "$250.000–$320.000",
  "320000+": "+$320.000",
};

function filterProducts(all, filters) {
  return all.filter(p => {
    if (filters.categories.length && !filters.categories.includes(p.category)) return false;
    if (filters.firmness.length && !filters.firmness.includes(p.firmness)) return false;
    if (filters.sizes.length && !filters.sizes.some(s => p.sizes.includes(s))) return false;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange === "320000+"
        ? [320000, Infinity]
        : filters.priceRange.split("-").map(Number);
      if (p.price < min || p.price > max) return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function sortProducts(list, sort) {
  return [...list].sort((a, b) => {
    switch (sort) {
      case "price-asc":  return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "rating":     return b.rating - a.rating;
      default:           return 0;
    }
  });
}

class ProductCatalog extends HTMLElement {
  #unsubs = [];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    // Filters button
    this.shadowRoot.getElementById("btn-filters").addEventListener("click", () => {
      store.set("filtersOpen", true);
    });

    // Sort
    this.shadowRoot.getElementById("sort-select").addEventListener("change", (e) => {
      store.set("sort", e.target.value);
    });

    // Reactivity
    this.#unsubs.push(store.on("filters", () => this.#refresh()));
    this.#unsubs.push(store.on("sort", () => this.#refresh()));

    this.#refresh();
  }

  disconnectedCallback() {
    this.#unsubs.forEach(fn => fn());
  }

  #refresh() {
    const filters = store.get("filters");
    const sort = store.get("sort");

    const filtered = filterProducts(products, filters);
    const sorted = sortProducts(filtered, sort);

    this.#renderChips(filters);
    this.#renderGrid(sorted);
    this.#updateBadge(filters);

    const count = this.shadowRoot.getElementById("results-count");
    count.innerHTML = `<strong>${sorted.length}</strong> resultado${sorted.length !== 1 ? "s" : ""}`;
  }

  #renderGrid(list) {
    const grid = this.shadowRoot.getElementById("grid");
    grid.innerHTML = "";

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            <path d="M8 11h6M11 8v6"/>
          </svg>
          <p class="empty__title">Sin resultados</p>
          <p class="empty__sub">Probá ajustando los filtros o el término de búsqueda.</p>
          <button class="empty__cta" id="clear-cta">Limpiar filtros</button>
        </div>
      `;
      this.shadowRoot.getElementById("clear-cta")?.addEventListener("click", () => {
        store.set("filters", { categories: [], firmness: [], sizes: [], priceRange: null, search: "" });
      });
      return;
    }

    list.forEach((product, i) => {
      const card = document.createElement("product-card");
      card.style.animationDelay = `${i * 40}ms`;
      grid.appendChild(card);
      card.product = product;
    });
  }

  #renderChips(filters) {
    const container = this.shadowRoot.getElementById("active-filters");
    container.innerHTML = "";

    const chips = [
      ...filters.categories.map(v => ({ group: "categories", value: v })),
      ...filters.firmness.map(v => ({ group: "firmness", value: v })),
      ...filters.sizes.map(v => ({ group: "sizes", value: v })),
      ...(filters.priceRange ? [{ group: "price", value: filters.priceRange }] : []),
    ];

    chips.forEach(({ group, value }) => {
      const chip = document.createElement("span");
      chip.className = "filter-chip";
      chip.innerHTML = `
        ${LABEL_MAP[value] || value}
        <button class="chip-remove" aria-label="Quitar filtro">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      `;
      chip.querySelector(".chip-remove").addEventListener("click", () => {
        store.update("filters", f => {
          if (group === "categories" || group === "sizes" || group === "firmness") {
            return { ...f, [group]: f[group].filter(v => v !== value) };
          }
          if (group === "price") return { ...f, priceRange: null };
          return f;
        });
      });
      container.appendChild(chip);
    });
  }

  #updateBadge(filters) {
    const count = filters.categories.length + filters.firmness.length +
      filters.sizes.length + (filters.priceRange ? 1 : 0);
    const badge = this.shadowRoot.getElementById("filter-badge");
    badge.textContent = count;
    badge.classList.toggle("visible", count > 0);
  }
}

customElements.define("product-catalog", ProductCatalog);
