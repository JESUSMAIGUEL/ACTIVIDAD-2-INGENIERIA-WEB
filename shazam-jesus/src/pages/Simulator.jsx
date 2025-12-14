import { useState } from 'react';
import { creditsData } from '../data/creditsData';
import CreditCard from '../components/CreditCard';
import './Simulator.css';

function Simulator() {
  const [searchTerm, setSearchTerm] = useState('');
  const [amountFilter, setAmountFilter] = useState('all');
  const [sortByRate, setSortByRate] = useState(false);

  // Filtrar créditos según búsqueda y filtros
  const getFilteredCredits = () => {
    let filtered = [...creditsData];

    // Filtro por búsqueda de nombre
    if (searchTerm) {
      filtered = filtered.filter(credit =>
        credit.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por rango de monto
    if (amountFilter !== 'all') {
      filtered = filtered.filter(credit => {
        switch (amountFilter) {
          case 'small':
            return credit.maxAmount <= 50000;
          case 'medium':
            return credit.maxAmount > 50000 && credit.maxAmount <= 200000;
          case 'large':
            return credit.maxAmount > 200000;
          default:
            return true;
        }
      });
    }

    // Ordenar por tasa de interés (menor a mayor)
    if (sortByRate) {
      filtered.sort((a, b) => a.interestRate - b.interestRate);
    }

    return filtered;
  };

  const filteredCredits = getFilteredCredits();

  return (
    <div className="simulator-page">
      <div className="simulator-header">
        <h1>Simulador de Créditos</h1>
        <p>Encuentra el crédito perfecto para ti</p>
      </div>

      <div className="filters-container">
        <div className="filter-group">
          <label htmlFor="search">
            <span className="filter-icon">🔍</span>
            Buscar por nombre:
          </label>
          <input
            type="text"
            id="search"
            placeholder="Ej: Personal, Hipotecario..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="amount">
            <span className="filter-icon">💵</span>
            Rango de monto:
          </label>
          <select
            id="amount"
            value={amountFilter}
            onChange={(e) => setAmountFilter(e.target.value)}
            className="select-input"
          >
            <option value="all">Todos los montos</option>
            <option value="small">Hasta $50,000</option>
            <option value="medium">$50,001 - $200,000</option>
            <option value="large">Más de $200,000</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={sortByRate}
              onChange={(e) => setSortByRate(e.target.checked)}
            />
            <span>Ordenar por tasa de interés (menor a mayor)</span>
          </label>
        </div>
      </div>

      <div className="results-container">
        <div className="results-header">
          <h2>
            {filteredCredits.length > 0
              ? `${filteredCredits.length} Créditos Disponibles`
              : 'Resultados'}
          </h2>
        </div>

        {filteredCredits.length > 0 ? (
          <div className="credits-grid">
            {filteredCredits.map((credit) => (
              <CreditCard key={credit.id} credit={credit} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <span className="no-results-icon">😔</span>
            <h3>No hay créditos disponibles</h3>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Simulator;
