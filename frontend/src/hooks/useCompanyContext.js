import { useContext } from 'react';
import { CompanyContext } from '../context/CompanyContext';

// Custom hook to use the company context
export const useCompanyContext = () => useContext(CompanyContext);
