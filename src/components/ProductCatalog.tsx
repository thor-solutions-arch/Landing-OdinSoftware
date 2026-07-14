import React, { useEffect, useState } from 'react';
import { useAppState } from '../context/AppContext';
import { fetchCatalog } from '../services/productService';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import './ProductCatalog.css'; // @ts-ignore

const DEFAULT_SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'rating', label: 'Mejor Valorado' },
  { value: 'newest', label: 'Más Nuevo' },
];

export function ProductCatalog() {
  const { state, setSort, setFilters, toggleFiltersOpen } = useAppState();
  const { filters, sort } = state;
  const [products, setProducts] = useState<Product[]>([]);
  const [sortOptions, setSortOptions] = useState(DEFAULT_SORT_OPTIONS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCatalog() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetchCatalog({ filters, sort });

        if (!isMounted) {
          return;
        }

        setProducts(response.products);
        setSortOptions(response.sortOptions);
      } catch (loadError) {
        if (!isMounted) {
          return;
        }

        setError(loadError instanceof Error ? loadError.message : 'No se pudo cargar el catalogo.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      isMounted = false;
    };
  }, [filters, sort]);

  const activeFilterCount = [
    filters.categories.length,
    filters.firmness.length,
    filters.sizes.length,
    filters.priceRange ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const handleAddToCart = (productId: string) => {
    console.log('Add to cart:', productId);
    // TODO: Implement add to cart
  };

  const updateFilters = (nextFilters: typeof filters) => {
    setFilters({
      ...nextFilters,
      search: filters.search,
    });
  };

  const removeCategory = (category: string) => {
    updateFilters({
      ...filters,
      categories: filters.categories.filter(item => item !== category),
    });
  };

  const removeFirmness = (firmness: string) => {
    updateFilters({
      ...filters,
      firmness: filters.firmness.filter(item => item !== firmness),
    });
  };

  const removeSize = (size: string) => {
    updateFilters({
      ...filters,
      sizes: filters.sizes.filter(item => item !== size),
    });
  };

  const removePriceRange = () => {
    updateFilters({
      ...filters,
      priceRange: null,
    });
  };

  return (
    <div className="catalog">
      <div className="toolbar">
        <div className="toolbar__left">
          <button
            className="btn-filters"
            onClick={toggleFiltersOpen}
            aria-label="Abrir filtros"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtros
            {activeFilterCount > 0 && (
              <span className="filter-badge visible">{activeFilterCount}</span>
            )}
          </button>

          <div className="results-count">
            <strong>{products.length}</strong> resultados
          </div>
        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {activeFilterCount > 0 && (
        <div className="active-filters">
          {filters.categories.map(cat => (
            <div key={`cat-${cat}`} className="filter-chip">
              <span className="filter-chip-label">{cat}</span>
              <button
                className="chip-remove"
                onClick={() => removeCategory(cat)}
                aria-label={`Eliminar filtro ${cat}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          ))}
          {filters.firmness.map(firm => (
            <div key={`firm-${firm}`} className="filter-chip">
              <span className="filter-chip-label">{firm}</span>
              <button
                className="chip-remove"
                onClick={() => removeFirmness(firm)}
                aria-label={`Eliminar filtro ${firm}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          ))}
          {filters.sizes.map(size => (
            <div key={`size-${size}`} className="filter-chip">
              <span className="filter-chip-label">{size}</span>
              <button
                className="chip-remove"
                onClick={() => removeSize(size)}
                aria-label={`Eliminar filtro ${size}`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          ))}
          {filters.priceRange && (
            <div className="filter-chip">
              <span className="filter-chip-label">Precio: ${filters.priceRange[0]}-${filters.priceRange[1]}</span>
              <button
                className="chip-remove"
                onClick={removePriceRange}
                aria-label="Eliminar filtro de precio"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="no-results">
          <p>Cargando productos...</p>
        </div>
      ) : error ? (
        <div className="no-results">
          <p>{error}</p>
        </div>
      ) : products.length > 0 ? (
        <div className="grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No se encontraron productos con los filtros seleccionados.</p>
        </div>
      )}
    </div>
  );
}