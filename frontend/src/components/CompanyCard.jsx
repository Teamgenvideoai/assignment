import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Link,
  Grid
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import PeopleIcon from '@mui/icons-material/People';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LanguageIcon from '@mui/icons-material/Language';

const CompanyCard = ({ company }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={company.logo}
        alt={company.name}
        sx={{ objectFit: 'contain', bgcolor: '#f5f5f5', p: 2 }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {company.name}
        </Typography>
        
        <Grid container spacing={1} sx={{ mb: 2 }}>
          <Grid item xs={12}>
            <Box display="flex" alignItems="center" mb={1}>
              <BusinessIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="body2" color="text.secondary">
                {company.industry}
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12}>
            <Box display="flex" alignItems="center" mb={1}>
              <LocationOnIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="body2" color="text.secondary">
                {company.location}
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={6}>
            <Box display="flex" alignItems="center" mb={1}>
              <PeopleIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="body2" color="text.secondary">
                {company.employees.toLocaleString()} employees
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={6}>
            <Box display="flex" alignItems="center" mb={1}>
              <CalendarTodayIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="body2" color="text.secondary">
                Founded {company.founded}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        
        <Typography variant="body2" color="text.secondary" paragraph>
          {company.description}
        </Typography>
        
        <Box display="flex" alignItems="center">
          <LanguageIcon fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
          <Link href={company.website} target="_blank" rel="noopener noreferrer" underline="hover">
            Visit Website
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CompanyCard;
