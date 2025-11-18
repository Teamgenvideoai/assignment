import companiesData from '../data/companies.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Get all companies
  getCompanies: async () => {
    await delay(800); // Simulate network delay
    return companiesData.companies;
  },
  
  // Get company by ID
  getCompanyById: async (id) => {
    await delay(500);
    const company = companiesData.companies.find(company => company.id === parseInt(id));
    if (!company) {
      throw new Error('Company not found');
    }
    return company;
  },
  
  // Filter companies by various criteria
  filterCompanies: async (filters) => {
    await delay(600);
    let filteredCompanies = [...companiesData.companies];
    
    if (filters.name) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    
    if (filters.industry && filters.industry !== 'All') {
      filteredCompanies = filteredCompanies.filter(company => 
        company.industry === filters.industry
      );
    }
    
    if (filters.location && filters.location !== 'All') {
      filteredCompanies = filteredCompanies.filter(company => 
        company.location.includes(filters.location)
      );
    }
    
    return filteredCompanies;
  }
};
