import React from 'react';
import { FilterProvider } from './context/FilterContext';
import Navbar from './components/Navbar/Navbar';
import SearchPage from './pages/SearchPage';

function App() {
  return (
    <FilterProvider>
      <div className="app-container">
        <Navbar />
        <SearchPage />
      </div>
    </FilterProvider>
  );
}

export default App;
