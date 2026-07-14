import { store } from "./store.js";

const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    .card {
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
      cursor: pointer;
      position: relative;
    }

    .card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.08);
      border-color: var(--color-border-strong);
    }

    /* Image area */
    .card__img {
      width: 100%;
      aspect-ratio: 4/3;
      background: var(--color-surface);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .card__img-placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      color: var(--color-text-muted);
      opacity: 0.5;
    }

    .card__img-placeholder svg {
      width: 48px;
      height: 48px;
    }

    .card__img-placeholder span {
      font-size: 0.75rem;
      font-family: var(--font-body);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    /* Decorative pattern on placeholder */
    .card__img::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        45deg,
        transparent,
        transparent 8px,
        color-mix(in srgb, var(--color-text) 3%, transparent) 8px,
        color-mix(in srgb, var(--color-text) 3%, transparent) 9px
      );
    }

    /* Badge */
    .badge {
      position: absolute;
      top: var(--space-3);
      left: var(--space-3);
      background: var(--color-accent);
      color: var(--color-bg);
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 3px 8px;
      border-radius: 3px;
      z-index: 1;
    }

    .badge.badge--sale {
      background: #c0392b;
    }

    .badge.badge--new {
      background: #2c7a4b;
    }

    .badge.badge--premium {
      background: var(--color-text);
    }

    /* Body */
    .card__body {
      padding: var(--space-4);
    }

    .card__category {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      margin-bottom: var(--space-1);
    }

    .card__name {
      font-family: var(--font-display);
      font-size: 1.05rem;
      font-weight: 400;
      color: var(--color-text);
      margin-bottom: var(--space-2);
      line-height: 1.3;
    }

    .card__desc {
      font-size: 0.8rem;
      color: var(--color-text-muted);
      line-height: 1.5;
      margin-bottom: var(--space-3);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* Features */
    .card__features {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1);
      margin-bottom: var(--space-3);
    }

    .feature-tag {
      font-size: 0.68rem;
      color: var(--color-text-muted);
      border: 1px solid var(--color-border);
      border-radius: 3px;
      padding: 2px 7px;
    }

    /* Rating */
    .card__rating {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      margin-bottom: var(--space-3);
    }

    .stars {
      display: flex;
      gap: 2px;
    }

    .stars svg {
      width: 13px;
      height: 13px;
    }

    .star--full { color: #d4a012; }
    .star--empty { color: var(--color-border-strong); }

    .rating-value {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-text);
    }

    .rating-count {
      font-size: 0.75rem;
      color: var(--color-text-muted);
    }

    /* Footer */
    .card__footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--space-2);
      padding-top: var(--space-3);
      border-top: 1px solid var(--color-border);
    }

    .card__prices {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .price {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 400;
      color: var(--color-text);
    }

    .price-original {
      font-size: 0.8rem;
      color: var(--color-text-muted);
      text-decoration: line-through;
    }

    .price-discount {
      font-size: 0.7rem;
      font-weight: 700;
      color: #c0392b;
      background: color-mix(in srgb, #c0392b 10%, transparent);
      padding: 1px 5px;
      border-radius: 3px;
    }

    .btn-add {
      background: var(--color-accent);
      color: var(--color-bg);
      border: none;
      border-radius: var(--radius-sm);
      padding: var(--space-2) var(--space-3);
      font-family: var(--font-body);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      letter-spacing: 0.04em;
      transition: opacity 0.2s, transform 0.1s;
      white-space: nowrap;
    }

    .btn-add:hover {
      opacity: 0.88;
    }

    .btn-add:active {
      transform: scale(0.96);
    }
  </style>

  <article class="card">
    <div class="card__img">
      <div class="card__img-placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
          <rect x="2" y="7" width="20" height="10" rx="2"/>
          <path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
        </svg>
        <span>Colchón</span>
      </div>
    </div>
    <div class="card__body">
      <p class="card__category" id="category"></p>
      <h3 class="card__name" id="name"></h3>
      <p class="card__desc" id="desc"></p>
      <div class="card__features" id="features"></div>
      <div class="card__rating" id="rating"></div>
      <div class="card__footer">
        <div class="card__prices" id="prices"></div>
        <button class="btn-add" id="btn-add">Agregar</button>
      </div>
    </div>
  </article>
`;

const CATEGORY_MAP = {
  "latex": "Látex",
  "memory-foam": "Memory Foam",
  "resortes": "Resortes",
  "ortopedico": "Ortopédico",
  "hibrido": "Híbrido",
  "espuma": "Espuma",
};

const BADGE_CLASS = {
  "Oferta": "badge--sale",
  "Nuevo": "badge--new",
  "Premium": "badge--premium",
};

class ProductCard extends HTMLElement {
  #product = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  static get observedAttributes() {
    return ["product-id"];
  }

  set product(data) {
    this.#product = data;
    this.#render();
  }

  #render() {
    const p = this.#product;
    if (!p) return;

    const card = this.shadowRoot.querySelector(".card");
    card.setAttribute("aria-label", p.name);

    // Badge
    if (p.badge) {
      const badge = document.createElement("span");
      badge.className = `badge ${BADGE_CLASS[p.badge] || ""}`;
      badge.textContent = p.badge;
      this.shadowRoot.querySelector(".card__img").prepend(badge);
    }

    // Category & name & desc
    this.shadowRoot.getElementById("category").textContent = CATEGORY_MAP[p.category] || p.category;
    this.shadowRoot.getElementById("name").textContent = p.name;
    this.shadowRoot.getElementById("desc").textContent = p.description;

    // Features
    const featuresEl = this.shadowRoot.getElementById("features");
    featuresEl.innerHTML = p.features.slice(0, 2).map(f =>
      `<span class="feature-tag">${f}</span>`
    ).join("");

    // Rating
    const ratingEl = this.shadowRoot.getElementById("rating");
    const fullStars = Math.round(p.rating);
    const starsHTML = Array.from({ length: 5 }, (_, i) => `
      <svg class="star--${i < fullStars ? "full" : "empty"}" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    `).join("");

    ratingEl.innerHTML = `
      <div class="stars">${starsHTML}</div>
      <span class="rating-value">${p.rating}</span>
      <span class="rating-count">(${p.reviewCount})</span>
    `;

    // Prices
    const pricesEl = this.shadowRoot.getElementById("prices");
    const formatted = (n) => "$" + n.toLocaleString("es-AR");
    let discount = "";
    if (p.originalPrice) {
      const pct = Math.round((1 - p.price / p.originalPrice) * 100);
      discount = `<span class="price-discount">-${pct}%</span>`;
    }
    pricesEl.innerHTML = `
      ${p.originalPrice ? `<span class="price-original">${formatted(p.originalPrice)}</span>` : ""}
      <span class="price">${formatted(p.price)}</span>
      ${discount}
    `;

    // Add to cart
    this.shadowRoot.getElementById("btn-add").addEventListener("click", (e) => {
      e.stopPropagation();
      this.#addToCart();
    });

    card.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("product-click", {
        detail: { product: this.#product },
        bubbles: true, composed: true,
      }));
    });
  }

  #addToCart() {

    store.update("cart", (cart) => {
      const existing = cart.find(i => i.id === this.#product.id);
      if (existing) {
        return cart.map(i => i.id === this.#product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...cart, { ...this.#product, qty: 1 }];
    });

    // Feedback animation
    const btn = this.shadowRoot.getElementById("btn-add");
    btn.textContent = "✓ Agregado";
    btn.style.opacity = "0.7";
    setTimeout(() => {
      btn.textContent = "Agregar";
      btn.style.opacity = "";
    }, 1500);
  }
}

customElements.define("product-card", ProductCard);
