import { Box, Pagination as MuiPagination } from '@mui/material';
import { useCompanyContext } from '../hooks/useCompanyContext';

const Pagination = () => {
  const { currentPage, totalPages, paginate } = useCompanyContext();

  const handleChange = (event, value) => {
    paginate(value);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <Box display="flex" justifyContent="center" my={4}>
      <MuiPagination 
        count={totalPages} 
        page={currentPage} 
        onChange={handleChange} 
        color="primary" 
        size="large"
        showFirstButton 
        showLastButton
      />
    </Box>
  );
};

export default Pagination;
