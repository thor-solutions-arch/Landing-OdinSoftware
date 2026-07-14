import { store } from "../store.js";
import { categories, firmnessOptions, sizeOptions, priceRanges } from "./products.js";

const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: contents;
    }

    /* Backdrop */
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.35);
      backdrop-filter: blur(2px);
      z-index: 200;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .backdrop.open {
      opacity: 1;
      pointer-events: all;
    }

    /* Drawer */
    .drawer {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 320px;
      max-width: 90vw;
      background: var(--color-bg);
      z-index: 201;
      transform: translateX(-100%);
      transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-right: 1px solid var(--color-border);
    }

    .drawer.open {
      transform: translateX(0);
    }

    /* Header */
    .drawer__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-5) var(--space-5) var(--space-4);
      border-bottom: 1px solid var(--color-border);
      flex-shrink: 0;
    }

    .drawer__title {
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 400;
      letter-spacing: 0.05em;
      color: var(--color-text);
    }

    .btn-close {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--color-text-muted);
      padding: var(--space-1);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s, background 0.2s;
    }

    .btn-close:hover {
      color: var(--color-text);
      background: var(--color-surface);
    }

    .btn-close svg {
      width: 20px;
      height: 20px;
    }

    /* Body */
    .drawer__body {
      flex: 1;
      overflow-y: auto;
      padding: var(--space-4) var(--space-5);
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
    }

    /* Filter group */
    .filter-group {}

    .filter-group__title {
      font-family: var(--font-body);
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      margin-bottom: var(--space-3);
    }

    .filter-options {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .filter-option {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      cursor: pointer;
      padding: var(--space-2) var(--space-2);
      border-radius: var(--radius-sm);
      transition: background 0.15s;
    }

    .filter-option:hover {
      background: var(--color-surface);
    }

    .filter-option input[type="checkbox"] {
      appearance: none;
      -webkit-appearance: none;
      width: 17px;
      height: 17px;
      border: 1.5px solid var(--color-border-strong);
      border-radius: 4px;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.15s, border-color 0.15s;
      position: relative;
    }

    .filter-option input[type="checkbox"]:checked {
      background: var(--color-accent);
      border-color: var(--color-accent);
    }

    .filter-option input[type="checkbox"]:checked::after {
      content: "";
      position: absolute;
      left: 4px;
      top: 1px;
      width: 5px;
      height: 9px;
      border: 2px solid var(--color-bg);
      border-top: none;
      border-left: none;
      transform: rotate(45deg);
    }

    .filter-option__label {
      font-size: 0.9rem;
      color: var(--color-text);
      flex: 1;
    }

    .filter-option__count {
      font-size: 0.75rem;
      color: var(--color-text-muted);
    }

    /* Price ranges */
    .price-options {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .price-option {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      cursor: pointer;
      padding: var(--space-2);
      border-radius: var(--radius-sm);
      transition: background 0.15s;
    }

    .price-option:hover {
      background: var(--color-surface);
    }

    .price-option input[type="radio"] {
      appearance: none;
      width: 17px;
      height: 17px;
      border: 1.5px solid var(--color-border-strong);
      border-radius: 50%;
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 0.15s;
      position: relative;
    }

    .price-option input[type="radio"]:checked {
      border-color: var(--color-accent);
    }

    .price-option input[type="radio"]:checked::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--color-accent);
    }

    .price-option__label {
      font-size: 0.9rem;
      color: var(--color-text);
    }

    /* Firmness visual */
    .firmness-scale {
      display: flex;
      gap: 4px;
      margin-top: var(--space-2);
    }

    .firmness-btn {
      flex: 1;
      padding: var(--space-2) 0;
      font-size: 0.7rem;
      font-family: var(--font-body);
      letter-spacing: 0.04em;
      text-align: center;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: none;
      cursor: pointer;
      color: var(--color-text-muted);
      transition: all 0.15s;
      line-height: 1.2;
    }

    .firmness-btn:hover {
      border-color: var(--color-text-muted);
      color: var(--color-text);
    }

    .firmness-btn.active {
      border-color: var(--color-accent);
      background: color-mix(in srgb, var(--color-accent) 10%, transparent);
      color: var(--color-accent);
      font-weight: 600;
    }

    /* Footer */
    .drawer__footer {
      padding: var(--space-4) var(--space-5);
      border-top: 1px solid var(--color-border);
      flex-shrink: 0;
      display: flex;
      gap: var(--space-2);
    }

    .btn {
      flex: 1;
      padding: var(--space-3);
      border-radius: var(--radius-sm);
      font-family: var(--font-body);
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: 500;
    }

    .btn-ghost {
      background: none;
      border: 1.5px solid var(--color-border);
      color: var(--color-text-muted);
    }

    .btn-ghost:hover {
      border-color: var(--color-text-muted);
      color: var(--color-text);
    }

    .btn-primary {
      background: var(--color-accent);
      border: 1.5px solid var(--color-accent);
      color: var(--color-bg);
    }

    .btn-primary:hover {
      opacity: 0.88;
    }

    .active-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--color-accent);
      color: var(--color-bg);
      font-size: 0.65rem;
      font-weight: 700;
      border-radius: 999px;
      min-width: 18px;
      height: 18px;
      padding: 0 4px;
      margin-left: var(--space-2);
      display: none;
    }

    .active-count.visible { display: inline-flex; }

    hr.section-sep {
      border: none;
      border-top: 1px solid var(--color-border);
      margin: 0;
    }
  </style>

  <div class="backdrop" id="backdrop"></div>

  <aside class="drawer" id="drawer" role="dialog" aria-label="Filtros" aria-modal="true">
    <div class="drawer__head">
      <span class="drawer__title">
        Filtros
        <span class="active-count" id="active-count">0</span>
      </span>
      <button class="btn-close" id="btn-close" aria-label="Cerrar filtros">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6 6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <div class="drawer__body">

      <!-- Categoría -->
      <div class="filter-group">
        <p class="filter-group__title">Tipo de colchón</p>
        <div class="filter-options" id="categories-list"></div>
      </div>

      <hr class="section-sep" />

      <!-- Firmeza -->
      <div class="filter-group">
        <p class="filter-group__title">Firmeza</p>
        <div class="firmness-scale" id="firmness-scale"></div>
      </div>

      <hr class="section-sep" />

      <!-- Tamaño -->
      <div class="filter-group">
        <p class="filter-group__title">Medida</p>
        <div class="filter-options" id="sizes-list"></div>
      </div>

      <hr class="section-sep" />

      <!-- Precio -->
      <div class="filter-group">
        <p class="filter-group__title">Precio</p>
        <div class="price-options" id="price-list"></div>
      </div>

    </div>

    <div class="drawer__footer">
      <button class="btn btn-ghost" id="btn-clear">Limpiar</button>
      <button class="btn btn-primary" id="btn-apply">Ver resultados</button>
    </div>
  </aside>
`;

class FilterSidebar extends HTMLElement {
  #unsub;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.#renderAll();
    this.#bindEvents();

    this.#unsub = store.on("filtersOpen", (open) => {
      this.#setOpen(open);
    });

    // Sync active count when filters change
    store.on("filters", (filters) => {
      this.#updateActiveCount(filters);
    });
  }

  disconnectedCallback() {
    this.#unsub?.();
  }

  #setOpen(open) {
    const drawer = this.shadowRoot.getElementById("drawer");
    const backdrop = this.shadowRoot.getElementById("backdrop");
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    if (open) {
      drawer.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }

  #close() {
    store.set("filtersOpen", false);
  }

  #bindEvents() {
    this.shadowRoot.getElementById("btn-close").addEventListener("click", () => this.#close());
    this.shadowRoot.getElementById("backdrop").addEventListener("click", () => this.#close());
    this.shadowRoot.getElementById("btn-apply").addEventListener("click", () => this.#close());
    this.shadowRoot.getElementById("btn-clear").addEventListener("click", () => this.#clearAll());

    // Keyboard close
    this.shadowRoot.getElementById("drawer").addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.#close();
    });
  }

  #renderAll() {
    const filters = store.get("filters");

    // Categories
    const catList = this.shadowRoot.getElementById("categories-list");
    catList.innerHTML = categories.map(cat => `
      <label class="filter-option">
        <input type="checkbox" data-group="categories" data-value="${cat.id}"
          ${filters.categories.includes(cat.id) ? "checked" : ""} />
        <span class="filter-option__label">${cat.label}</span>
      </label>
    `).join("");

    // Firmness
    const firmScale = this.shadowRoot.getElementById("firmness-scale");
    firmScale.innerHTML = firmnessOptions.map(f => `
      <button class="firmness-btn ${filters.firmness.includes(f.id) ? "active" : ""}"
        data-group="firmness" data-value="${f.id}">${f.label}</button>
    `).join("");

    // Sizes
    const sizeList = this.shadowRoot.getElementById("sizes-list");
    sizeList.innerHTML = sizeOptions.map(s => `
      <label class="filter-option">
        <input type="checkbox" data-group="sizes" data-value="${s.id}"
          ${filters.sizes.includes(s.id) ? "checked" : ""} />
        <span class="filter-option__label">${s.label}</span>
      </label>
    `).join("");

    // Price
    const priceList = this.shadowRoot.getElementById("price-list");
    priceList.innerHTML = priceRanges.map(p => `
      <label class="price-option">
        <input type="radio" name="price" data-group="price" data-value="${p.id}"
          ${filters.priceRange === p.id ? "checked" : ""} />
        <span class="price-option__label">${p.label}</span>
      </label>
    `).join("");

    // Delegate events after render
    this.shadowRoot.querySelector(".drawer__body").addEventListener("change", (e) => {
      this.#handleChange(e);
    });

    firmScale.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-group='firmness']");
      if (!btn) return;
      const val = btn.dataset.value;
      store.update("filters", f => {
        const already = f.firmness.includes(val);
        return { ...f, firmness: already ? f.firmness.filter(v => v !== val) : [...f.firmness, val] };
      });
      btn.classList.toggle("active");
    });
  }

  #handleChange(e) {
    const el = e.target;
    const group = el.dataset.group;
    const value = el.dataset.value;

    if (group === "categories" || group === "sizes") {
      store.update("filters", f => {
        const arr = f[group];
        return { ...f, [group]: el.checked ? [...arr, value] : arr.filter(v => v !== value) };
      });
    } else if (group === "price") {
      store.update("filters", f => ({ ...f, priceRange: value }));
    }
  }

  #clearAll() {
    store.set("filters", { categories: [], firmness: [], sizes: [], priceRange: null, search: "" });
    this.#renderAll();
  }

  #updateActiveCount(filters) {
    const count = filters.categories.length + filters.firmness.length +
      filters.sizes.length + (filters.priceRange ? 1 : 0);
    const badge = this.shadowRoot.getElementById("active-count");
    badge.textContent = count;
    badge.classList.toggle("visible", count > 0);
  }
}

customElements.define("filter-sidebar", FilterSidebar);
