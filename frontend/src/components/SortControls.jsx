import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';
import { useCompanyContext } from '../hooks/useCompanyContext';

const SortControls = () => {
  const { requestSort, sortConfig } = useCompanyContext();

  const handleSortChange = (event) => {
    requestSort(event.target.value);
  };

  return (
    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
      <FormControl variant="outlined" size="small" sx={{ minWidth: 200 }}>
        <InputLabel id="sort-select-label">Sort By</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          value={sortConfig.key}
          onChange={handleSortChange}
          label="Sort By"
        >
          <MenuItem value="name">Company Name</MenuItem>
          <MenuItem value="founded">Year Founded</MenuItem>
          <MenuItem value="employees">Number of Employees</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default SortControls;
