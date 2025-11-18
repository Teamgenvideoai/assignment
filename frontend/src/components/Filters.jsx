import { useMemo, useState } from 'react';
import { 
  Box, 
  TextField, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Grid, 
  Paper,
  Typography,
  Chip,
  InputAdornment,
  IconButton,
  Divider,
  Tooltip,
  Button
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { useCompanyContext } from '../hooks/useCompanyContext';

const Filters = () => {
  const { filters, updateFilters, industries, locations } = useCompanyContext();
  const [nameInput, setNameInput] = useState(filters.name);

  const activeFilters = useMemo(() => {
    const chips = [];
    if (filters.industry !== 'All') chips.push({ key: 'industry', label: `Industry: ${filters.industry}` });
    if (filters.location !== 'All') chips.push({ key: 'location', label: `Location: ${filters.location}` });
    if (filters.name) chips.push({ key: 'name', label: `Search: ${filters.name}` });
    return chips;
  }, [filters]);

  const handleNameChange = (e) => {
    setNameInput(e.target.value);
  };

  const handleNameSubmit = () => {
    updateFilters({ name: nameInput });
  };

  const handleNameKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    }
  };

  const handleIndustryChange = (e) => {
    updateFilters({ industry: e.target.value });
  };

  const handleLocationChange = (e) => {
    updateFilters({ location: e.target.value });
  };

  const clearFilters = () => {
    setNameInput('');
    updateFilters({ name: '', industry: 'All', location: 'All' });
  };

  const removeChip = (key) => {
    if (key === 'name') {
      setNameInput('');
      updateFilters({ name: '' });
      return;
    }
    updateFilters({ [key]: 'All' });
  };

  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        p: { xs: 2.5, md: 3 },
        mb: 4,
        borderRadius: 4,
        border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(148,163,184,0.35)' : 'rgba(226,232,240,0.9)'}`,
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(145deg, rgba(15,23,42,0.95), rgba(30,41,59,0.92))'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,255,0.96))',
        boxShadow: theme.palette.mode === 'dark'
          ? '0 24px 80px rgba(2,6,23,0.65)'
          : '0 24px 60px rgba(79,70,229,0.08)'
      })}
    >
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2.5} flexWrap="wrap" gap={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ bgcolor: 'primary.light', color: 'primary.main', p: 1, borderRadius: 2, display: 'inline-flex' }}>
            <TuneIcon />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Refine your search
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Combine filters to pinpoint the exact companies you need
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Reset filters">
          <span>
            <IconButton color="primary" onClick={clearFilters} disabled={activeFilters.length === 0}>
              <ClearAllIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <TextField
            fullWidth
            label="Search by company name"
            variant="outlined"
            value={nameInput}
            onChange={handleNameChange}
            onBlur={handleNameSubmit}
            onKeyDown={handleNameKeyPress}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="disabled" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    onClick={handleNameSubmit}
                    sx={{
                      borderRadius: '999px',
                      px: 2,
                      boxShadow: 'none',
                      fontWeight: 600,
                    }}
                  >
                    Search
                  </Button>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12} md={3} lg={4}>
          <FormControl fullWidth>
            <InputLabel id="industry-select-label">Industry</InputLabel>
            <Select
              labelId="industry-select-label"
              id="industry-select"
              value={filters.industry}
              label="Industry"
              onChange={handleIndustryChange}
            >
              {industries.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  {industry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3} lg={4}>
          <FormControl fullWidth>
            <InputLabel id="location-select-label">Location</InputLabel>
            <Select
              labelId="location-select-label"
              id="location-select"
              value={filters.location}
              label="Location"
              onChange={handleLocationChange}
            >
              {locations.map((location) => (
                <MenuItem key={location} value={location}>
                  {location}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {activeFilters.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box display="flex" flexWrap="wrap" gap={1.5}>
            {activeFilters.map((chip) => (
              <Chip
                key={chip.key}
                label={chip.label}
                onDelete={() => removeChip(chip.key)}
                color="primary"
                variant="outlined"
                sx={{ borderRadius: 2 }}
              />
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
};

export default Filters;
