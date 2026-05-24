import { useContext } from 'react';
import { FilterContext } from '../context/FilterContext';

/**
 * Custom hook to consume and manage filter states globally.
 * Exposes: filters, setFilter, clearFilters, activeFilterCount.
 */
export default function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }

  const { state: filters, dispatch } = context;

  /**
   * Unified setter for updating filters.
   * @param {string} type - The filter attribute to change
   * @param {any} value - The payload
   */
  const setFilter = (type, value) => {
    switch (type) {
      case 'searchQuery':
        dispatch({ type: 'SET_SEARCH_QUERY', payload: value });
        break;
      case 'profile':
        dispatch({ type: 'TOGGLE_PROFILE', payload: value });
        break;
      case 'location':
        dispatch({ type: 'TOGGLE_LOCATION', payload: value });
        break;
      case 'duration':
        dispatch({ type: 'SET_DURATION', payload: Number(value) });
        break;
      case 'stipend':
        dispatch({ type: 'SET_STIPEND', payload: Number(value) });
        break;
      case 'workFromHome':
        dispatch({ type: 'TOGGLE_WORK_FROM_HOME' });
        break;
      case 'partTime':
        dispatch({ type: 'TOGGLE_PART_TIME' });
        break;
      case 'jobOffer':
        dispatch({ type: 'TOGGLE_JOB_OFFER' });
        break;
      case 'fastResponse':
        dispatch({ type: 'TOGGLE_FAST_RESPONSE' });
        break;
      case 'earlyApplicant':
        dispatch({ type: 'TOGGLE_EARLY_APPLICANT' });
        break;
      case 'forWomen':
        dispatch({ type: 'TOGGLE_FOR_WOMEN' });
        break;
      default:
        console.warn(`Unknown filter type passed to setFilter: ${type}`);
    }
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  // Calculate active filters count (profiles list count + locations list count + non-default sliders)
  const activeFilterCount = 
    filters.profiles.length + 
    filters.locations.length + 
    (filters.duration !== 6 ? 1 : 0) + 
    (filters.stipend !== 0 ? 1 : 0) +
    (filters.workFromHome ? 1 : 0) +
    (filters.partTime ? 1 : 0) +
    (filters.jobOffer ? 1 : 0) +
    (filters.fastResponse ? 1 : 0) +
    (filters.earlyApplicant ? 1 : 0) +
    (filters.forWomen ? 1 : 0);

  return {
    filters,
    setFilter,
    clearFilters,
    activeFilterCount
  };
}
