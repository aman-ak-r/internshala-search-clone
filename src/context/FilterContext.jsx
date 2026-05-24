import React, { createContext, useReducer } from 'react';

// Default initial filter values
const INITIAL_STATE = {
  searchQuery: '',
  profiles: [],
  locations: [],
  duration: 6, // 1 to 6 months
  stipend: 0, // 0 to 50,000 INR
  workFromHome: false,
  partTime: false,
  jobOffer: false,
  fastResponse: false,
  earlyApplicant: false,
  forWomen: false
};

export const FilterContext = createContext(null);

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };
    case 'TOGGLE_PROFILE': {
      const exists = state.profiles.includes(action.payload);
      return {
        ...state,
        profiles: exists
          ? state.profiles.filter(p => p !== action.payload)
          : [...state.profiles, action.payload]
      };
    }
    case 'TOGGLE_LOCATION': {
      const exists = state.locations.includes(action.payload);
      return {
        ...state,
        locations: exists
          ? state.locations.filter(l => l !== action.payload)
          : [...state.locations, action.payload]
      };
    }
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload
      };
    case 'SET_STIPEND':
      return {
        ...state,
        stipend: action.payload
      };
    case 'TOGGLE_WORK_FROM_HOME':
      return {
        ...state,
        workFromHome: !state.workFromHome
      };
    case 'TOGGLE_PART_TIME':
      return {
        ...state,
        partTime: !state.partTime
      };
    case 'TOGGLE_JOB_OFFER':
      return {
        ...state,
        jobOffer: !state.jobOffer
      };
    case 'TOGGLE_FAST_RESPONSE':
      return {
        ...state,
        fastResponse: !state.fastResponse
      };
    case 'TOGGLE_EARLY_APPLICANT':
      return {
        ...state,
        earlyApplicant: !state.earlyApplicant
      };
    case 'TOGGLE_FOR_WOMEN':
      return {
        ...state,
        forWomen: !state.forWomen
      };
    case 'CLEAR_FILTERS':
      return {
        ...INITIAL_STATE,
        searchQuery: ''
      };
    default:
      return state;
  }
}

export function FilterProvider({ children }) {
  const [state, dispatch] = useReducer(filterReducer, INITIAL_STATE);

  return (
    <FilterContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterContext.Provider>
  );
}
