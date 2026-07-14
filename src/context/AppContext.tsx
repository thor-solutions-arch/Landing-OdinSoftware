import { createContext, useState, useContext, ReactNode } from 'react';
import { AppState, FilterState } from '../types';

interface AppContextType {
  state: AppState;
  setFilters: (filters: FilterState) => void;
  setSort: (sort: string) => void;
  toggleFiltersOpen: () => void;
  resetFilters: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialState: AppState = {
  filters: {
    categories: [],
    firmness: [],
    sizes: [],
    priceRange: null,
    search: "",
  },
  sort: "relevance",
  filtersOpen: false,
  cart: [],
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const setFilters = (filters: FilterState) => {
    setState(prev => ({
      ...prev,
      filters,
    }));
  };

  const setSort = (sort: string) => {
    setState(prev => ({
      ...prev,
      sort,
    }));
  };

  const toggleFiltersOpen = () => {
    setState(prev => ({
      ...prev,
      filtersOpen: !prev.filtersOpen,
    }));
  };

  const resetFilters = () => {
    setState(initialState);
  };

  return (
    <AppContext.Provider value={{ state, setFilters, setSort, toggleFiltersOpen, resetFilters }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return context;
}
