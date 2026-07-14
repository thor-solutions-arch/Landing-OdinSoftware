import React from 'react';
import { useAppState } from '../context/AppContext';
import { categories, firmnessOptions, sizeOptions, priceRanges } from '../data/products';
import './FilterSidebar.css'; // @ts-ignore

interface FilterCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function FilterCheckbox({ id, label, checked, onChange }: FilterCheckboxProps) {
  return (
    <label className="filter-option" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export function FilterSidebar() {
  const { state, setFilters, toggleFiltersOpen, resetFilters } = useAppState();
  const { filters } = state;

  const updateFilters = (partial: Partial<typeof filters>) => {
    setFilters({
      categories: partial.categories ?? filters.categories,
      firmness: partial.firmness ?? filters.firmness,
      sizes: partial.sizes ?? filters.sizes,
      priceRange: Object.prototype.hasOwnProperty.call(partial, 'priceRange')
        ? partial.priceRange ?? null
        : filters.priceRange,
      search: filters.search,
    });
  };

  const handleCategoryChange = (cat: string, checked: boolean) => {
    const nextCategories = checked
      ? [...filters.categories, cat]
      : filters.categories.filter(c => c !== cat);

    updateFilters({ categories: nextCategories });
  };

  const handleFirmnessChange = (firm: string, checked: boolean) => {
    const nextFirmness = checked
      ? [...filters.firmness, firm]
      : filters.firmness.filter(f => f !== firm);

    updateFilters({ firmness: nextFirmness });
  };

  const handleSizeChange = (size: string, checked: boolean) => {
    const nextSizes = checked
      ? [...filters.sizes, size]
      : filters.sizes.filter(s => s !== size);

    updateFilters({ sizes: nextSizes });
  };

  const handlePriceChange = (priceRange: [number, number] | null) => {
    updateFilters({ priceRange });
  };

  const handleReset = () => {
    resetFilters();
  };

  return (
    <>
      <div
        className={`filter-backdrop ${state.filtersOpen ? 'open' : ''}`}
        onClick={toggleFiltersOpen}
      />

      <div className={`filter-drawer ${state.filtersOpen ? 'open' : ''}`}>
        <div className="filter-drawer__head">
          <h2 className="filter-drawer__title">Filtros</h2>
          <button
            className="filter-btn-close"
            onClick={toggleFiltersOpen}
            aria-label="Cerrar filtros"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="filter-drawer__body">
          <div className="filter-group">
            <h3 className="filter-group__title">Categoría</h3>
            <div className="filter-options">
              {categories.map(cat => (
                <FilterCheckbox
                  key={cat.value}
                  id={`cat-${cat.value}`}
                  label={cat.label}
                  checked={filters.categories.includes(cat.value)}
                  onChange={(checked) => handleCategoryChange(cat.value, checked)}
                />
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3 className="filter-group__title">Firmeza</h3>
            <div className="filter-options">
              {firmnessOptions.map(opt => (
                <FilterCheckbox
                  key={opt.value}
                  id={`firm-${opt.value}`}
                  label={opt.label}
                  checked={filters.firmness.includes(opt.value)}
                  onChange={(checked) => handleFirmnessChange(opt.value, checked)}
                />
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3 className="filter-group__title">Tamaño</h3>
            <div className="filter-options">
              {sizeOptions.map(size => (
                <FilterCheckbox
                  key={size.value}
                  id={`size-${size.value}`}
                  label={size.label}
                  checked={filters.sizes.includes(size.value)}
                  onChange={(checked) => handleSizeChange(size.value, checked)}
                />
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3 className="filter-group__title">Precio</h3>
            <div className="filter-options">
              {priceRanges.map((range, idx) => {
                const rangeValue: [number, number] = range.value;
                return (
                  <FilterCheckbox
                    key={idx}
                    id={`price-${idx}`}
                    label={range.label}
                    checked={JSON.stringify(filters.priceRange) === JSON.stringify(rangeValue)}
                    onChange={(checked) => handlePriceChange(checked ? rangeValue : null)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="filter-drawer__footer">
          <button className="filter-btn-reset" onClick={handleReset}>
            Limpiar Filtros
          </button>
        </div>
      </div>
    </>
  );
}