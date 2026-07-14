import { store } from "./store.js";

const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header {
      background: var(--color-bg);
      border-bottom: 1px solid var(--color-border);
      padding: 0 var(--space-6);
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      backdrop-filter: blur(12px);
      background: color-mix(in srgb, var(--color-bg) 92%, transparent);
    }

    .header__left {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .logo {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 400;
      letter-spacing: 0.08em;
      color: var(--color-text);
      text-decoration: none;
      text-transform: uppercase;
    }

    .logo span {
      color: var(--color-accent);
    }

    .header__right {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .btn-icon {
      background: none;
      border: none;
      cursor: pointer;
      padding: var(--space-2);
      color: var(--color-text-muted);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s, background 0.2s;
      position: relative;
    }

    .btn-icon:hover {
      color: var(--color-text);
      background: var(--color-surface);
    }

    .btn-icon svg {
      width: 20px;
      height: 20px;
    }

    .cart-badge {
      position: absolute;
      top: 2px;
      right: 2px;
      background: var(--color-accent);
      color: var(--color-bg);
      font-size: 0.6rem;
      font-weight: 700;
      border-radius: 999px;
      min-width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 3px;
      display: none;
    }

    .cart-badge.visible {
      display: flex;
    }

    .divider {
      width: 1px;
      height: 20px;
      background: var(--color-border);
    }

    .search-bar {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-full);
      padding: var(--space-1) var(--space-3);
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .search-bar:focus-within {
      border-color: var(--color-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 15%, transparent);
    }

    .search-bar svg {
      width: 16px;
      height: 16px;
      color: var(--color-text-muted);
      flex-shrink: 0;
    }

    .search-bar input {
      background: none;
      border: none;
      outline: none;
      font-family: var(--font-body);
      font-size: 0.875rem;
      color: var(--color-text);
      width: 200px;
    }

    .search-bar input::placeholder {
      color: var(--color-text-muted);
    }

    @media (max-width: 640px) {
      .search-bar { display: none; }
      .header { padding: 0 var(--space-4); }
    }
  </style>

  <header class="header">
    <div class="header__left">
      <a href="/" class="logo">Dormir<span>Co</span></a>
    </div>

    <div class="search-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input type="text" placeholder="Buscar colchones..." id="search-input" />
    </div>

    <div class="header__right">
      <button class="btn-icon" id="search-mobile" title="Buscar" aria-label="Buscar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
      </button>
      <div class="divider"></div>
      <button class="btn-icon" id="cart-btn" title="Carrito" aria-label="Abrir carrito">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span class="cart-badge" id="cart-badge">0</span>
      </button>
    </div>
  </header>
`;

class SiteHeader extends HTMLElement {
  #unsubSearch;
  #unsubCart;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    const searchInput = this.shadowRoot.getElementById("search-input");
    const cartBadge = this.shadowRoot.getElementById("cart-badge");

    // Search input → store
    let debounceTimer;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        store.update("filters", f => ({ ...f, search: e.target.value }));
      }, 250);
    });

    // Cart count reactive
    const updateBadge = (cart) => {
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      cartBadge.textContent = count;
      cartBadge.classList.toggle("visible", count > 0);
    };

    updateBadge(store.get("cart"));
    this.#unsubCart = store.on("cart", updateBadge);

    // Sync search from store (e.g. clear)
    this.#unsubSearch = store.on("filters", (filters) => {
      if (searchInput.value !== filters.search) {
        searchInput.value = filters.search;
      }
    });
  }

  disconnectedCallback() {
    this.#unsubSearch?.();
    this.#unsubCart?.();
  }
}

customElements.define("site-header", SiteHeader);
