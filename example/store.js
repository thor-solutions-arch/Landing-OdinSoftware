/**
 * Minimal reactive store — no dependencies, no framework.
 * Uses a pub/sub pattern with a plain object as state.
 */
class Store {
  #state = {};
  #listeners = {};

  constructor(initialState = {}) {
    this.#state = structuredClone(initialState);
  }

  get(key) {
    return this.#state[key];
  }

  set(key, value) {
    const prev = this.#state[key];
    this.#state[key] = value;
    if (prev !== value) this.#emit(key, value, prev);
    return this;
  }

  update(key, updater) {
    const next = updater(this.#state[key]);
    this.set(key, next);
    return this;
  }

  on(key, callback) {
    if (!this.#listeners[key]) this.#listeners[key] = new Set();
    this.#listeners[key].add(callback);
    return () => this.#listeners[key].delete(callback);
  }

  #emit(key, value, prev) {
    this.#listeners[key]?.forEach(cb => cb(value, prev));
    this.#listeners["*"]?.forEach(cb => cb(key, value, prev));
  }

  snapshot() {
    return structuredClone(this.#state);
  }
}

export const store = new Store({
  // Filters
  filters: {
    categories: [],
    firmness: [],
    sizes: [],
    priceRange: null,
    search: "",
  },
  sort: "relevance",
  filtersOpen: false,

  // Cart (for later)
  cart: [],
});
