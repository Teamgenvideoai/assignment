import { useState, useEffect, useCallback, useMemo } from 'react';
import { CompanyContext } from './CompanyContext';
import { api } from '../services/api';

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    name: '',
    industry: 'All',
    location: 'All',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  // Get all unique industries for filter dropdown
  const industries = useMemo(() => {
    return ['All', ...new Set(companies.map(company => company.industry))];
  }, [companies]);
  
  // Get all unique locations for filter dropdown
  const locations = useMemo(() => {
    return ['All', ...new Set(companies.map(company => company.location.split(',')[0]))];
  }, [companies]);

  // Fetch companies on component mount
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const data = await api.getCompanies();
        setCompanies(data);
        setFilteredCompanies(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Apply filters when filter state changes
  useEffect(() => {
    const applyFilters = async () => {
      try {
        setLoading(true);
        const filtered = await api.filterCompanies(filters);
        setFilteredCompanies(filtered);
        setCurrentPage(1); // Reset to first page when filters change
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    applyFilters();
  }, [filters]);

  // Sort companies based on current sortConfig
  const sortedCompanies = useMemo(() => {
    if (!sortConfig.key || filteredCompanies.length === 0) {
      return filteredCompanies;
    }
    
    return [...filteredCompanies].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredCompanies, sortConfig.key, sortConfig.direction]);

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters(prevFilters => ({ ...prevFilters, ...newFilters }));
  }, []);

  // Request sort
  const requestSort = useCallback((key) => {
    setSortConfig(prevConfig => {
      let direction = 'ascending';
      if (prevConfig.key === key && prevConfig.direction === 'ascending') {
        direction = 'descending';
      }
      return { key, direction };
    });
  }, []);

  const toggleSortDirection = useCallback(() => {
    setSortConfig(prevConfig => ({
      ...prevConfig,
      direction: prevConfig.direction === 'ascending' ? 'descending' : 'ascending',
    }));
  }, []);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedCompanies.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage);

  // Change page
  const paginate = useCallback((pageNumber) => {
    setCurrentPage(pageNumber);
  }, []);

  const value = {
    companies,
    filteredCompanies: sortedCompanies,
    currentItems,
    loading,
    error,
    filters,
    updateFilters,
    industries,
    locations,
    currentPage,
    totalPages,
    paginate,
    itemsPerPage,
    requestSort,
    toggleSortDirection,
    sortConfig
  };

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  );
};
