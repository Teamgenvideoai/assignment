import { useEffect, useMemo, useState } from 'react';
import { CssBaseline, Container, Typography, Box, Stack, Chip } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import './App.css';
import Header from './components/Header';
import Filters from './components/Filters';
import CompanyList from './components/CompanyList';
import SortControls from './components/SortControls';
import { CompanyProvider } from './context/CompanyContextProvider';

const getDesignTokens = (mode) => {
  const isDark = mode === 'dark';
  return {
    palette: {
      mode,
      primary: {
        main: isDark ? '#a78bfa' : '#4f46e5',
      },
      secondary: {
        main: isDark ? '#fb7185' : '#f97316',
      },
      background: {
        default: isDark ? '#030712' : '#f5f5f7',
        paper: isDark ? 'rgba(15,23,42,0.92)' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f8fafc' : '#0f172a',
        secondary: isDark ? '#cbd5f5' : '#475569',
      },
      divider: isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(79,70,229,0.14)',
    },
    typography: {
      fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      h1: { fontWeight: 700 },
      h4: { fontWeight: 600 },
      body1: { color: isDark ? '#cbd5f5' : '#475569' },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            border: isDark ? '1px solid rgba(148,163,184,0.25)' : '1px solid rgba(79,70,229,0.08)',
            boxShadow: isDark
              ? '0 30px 80px rgba(2,6,23,0.9)'
              : '0 20px 60px rgba(15,23,42,0.08)',
            backgroundImage: 'none',
            backdropFilter: 'blur(18px)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 999,
          },
        },
      },
    },
  };
};

function App() {
  const [mode, setMode] = useState('dark');

  useEffect(() => {
    document.body.dataset.theme = mode;
  }, [mode]);

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  const handleToggleTheme = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <CompanyProvider>
        <div className="app-background">
          <span className="bg-blob bg-blob-one" />
          <span className="bg-blob bg-blob-two" />
        </div>
        <Header mode={mode} onToggleTheme={handleToggleTheme} />
        <Container maxWidth="lg" className="page-container">
          <Box className="hero-card">
            <Typography variant="overline" color="secondary" fontWeight={600} letterSpacing={1.5}>
              Companies Directory
            </Typography>
            <Typography variant="h3" component="h1" gutterBottom>
              Discover companies shaping the future
            </Typography>
            <Typography variant="body1" paragraph>
              Browse curated insights about high-impact companies across technology, healthcare, finance, and beyond. Filter, sort, and explore to uncover your next partnership.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} className="hero-tags">
              <Chip label="1500+ employees" color="primary" variant="outlined" />
              <Chip label="15 curated industries" color="secondary" variant="filled" />
              <Chip label="Global coverage" variant="outlined" />
            </Stack>
          </Box>

          <Box className="content-surface">
            <Filters />
            <SortControls />
            <CompanyList />
          </Box>
        </Container>
      </CompanyProvider>
    </ThemeProvider>
  );
}

export default App
