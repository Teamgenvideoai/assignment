import { Grid, Typography, Box, CircularProgress, Alert } from '@mui/material';
import CompanyCard from './CompanyCard';
import Pagination from './Pagination';
import { useCompanyContext } from '../hooks/useCompanyContext';

const CompanyList = () => {
  const { currentItems, loading, error, filteredCompanies } = useCompanyContext();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 4 }}>
        Error: {error}
      </Alert>
    );
  }

  if (filteredCompanies.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="h6" color="text.secondary">
          No companies found matching your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {currentItems.map((company) => (
          <Grid item key={company.id} xs={12} sm={6} md={4}>
            <CompanyCard company={company} />
          </Grid>
        ))}
      </Grid>
      <Pagination />
    </>
  );
};

export default CompanyList;
