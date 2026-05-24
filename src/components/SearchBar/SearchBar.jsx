import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import useFilters from '../../hooks/useFilters';
import styles from './SearchBar.module.css';

export default function SearchBar() {
  const { filters, setFilter } = useFilters();
  const [localQuery, setLocalQuery] = useState(filters.searchQuery);

  // Sync local query if global query gets cleared (e.g. from Clear Filters)
  useEffect(() => {
    setLocalQuery(filters.searchQuery);
  }, [filters.searchQuery]);

  // Debounced execution of query filter update
  useEffect(() => {
    const handler = setTimeout(() => {
      setFilter('searchQuery', localQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [localQuery]);

  const handleClear = () => {
    setLocalQuery('');
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} size={20} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search by profile/role or company name..."
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />
        {localQuery && (
          <button 
            className={styles.clearButton} 
            onClick={handleClear}
            aria-label="Clear Search Input"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
