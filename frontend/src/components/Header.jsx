import { AppBar, Toolbar, Typography, Container, Box, IconButton, Tooltip, Button, Stack } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import ColorLensOutlinedIcon from '@mui/icons-material/ColorLensOutlined';

const Header = ({ mode = 'dark', onToggleTheme }) => {
  const isDark = mode === 'dark';
  const gradient = isDark
    ? 'linear-gradient(120deg, #312e81 0%, #4c1d95 55%, #9333ea 100%)'
    : 'linear-gradient(120deg, #4f46e5 0%, #7c3aed 60%, #a855f7 100%)';

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        mb: 4,
        py: 1,
        background: gradient,
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        boxShadow: isDark ? '0 20px 60px rgba(15,23,42,0.5)' : '0 20px 60px rgba(15,23,42,0.2)',
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                p: 1,
                borderRadius: '12px',
                backgroundColor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <BusinessIcon sx={{ color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h6" component="div" sx={{ color: 'white', fontWeight: 600 }}>
                Companies Directory
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Curated intelligence across industries
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <Button
              variant="contained"
              color="secondary"
              startIcon={<ColorLensOutlinedIcon />}
              sx={{
                color: isDark ? '#0f172a' : 'white',
                boxShadow: '0 12px 30px rgba(15,23,42,0.25)',
                fontWeight: 600,
              }}
            >
              Explore insights
            </Button>
            <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
              <IconButton
                color="inherit"
                onClick={onToggleTheme}
                sx={{
                  border: '1px solid rgba(255,255,255,0.5)',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.12)',
                  },
                }}
              >
                {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
