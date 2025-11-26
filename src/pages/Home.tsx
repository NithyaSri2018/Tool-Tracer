import React, { useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, Card, CardContent, CardActions, useMediaQuery } from '@mui/material';
import { Grid } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReportIcon from '@mui/icons-material/Report';
import { Link, useHistory } from 'react-router-dom';
import PrimaryButton from '../components/common/PrimaryButton';
import { theme } from '../styles/theme';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { PieChart } from 'react-minimal-pie-chart';
import { useState } from 'react';
import { getTools, Tool } from '../utils/toolService';
import { FaQrcode, FaChartLine, FaUserFriends, FaRegFileAlt, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

interface Feature {
  title: string;
  description: string;
  link: string;
  // icon?: React.ReactNode;
}

interface CarouselImage {
  src: string;
  caption: string;
}

const features: Feature[] = [
  {
    title: 'QR Code Tool Management',
    description: 'Easily check out and check in tools using QR code scanning.',
    link: '/about/qr',
  },
  {
    title: 'Real-Time Tool Tracking',
    description: 'Monitor available, issued, and loaned tools in real time.',
    link: '/about/realtime',
  },
  {
    title: 'User Dashboards',
    description: 'Personalized dashboards for technicians and admins.',
    link: '/about/dashboard',
  },
  {
    title: 'Shift & Aircraft Reports',
    description: 'Generate detailed reports for shifts and aircraft-wise tool usage.',
    link: '/about/reports',
  },
];

const carouselImages: CarouselImage[] = [
  { src: (process.env.PUBLIC_URL || '') + '/carousel1.jpg', caption: 'Etchedtoolz in Action' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel2.png', caption: 'Efficient Tool Tracking' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel3.png', caption: 'Seamless QR Code Scanning' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel4.png', caption: 'Real-Time Inventory Updates' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel5.png', caption: 'Aircraft Wise Tool Management' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel6.png', caption: 'User-Friendly Dashboards' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel7.png', caption: 'Detailed Shift Reports' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel8.png', caption: 'Secure & Reliable' },
  { src: (process.env.PUBLIC_URL || '') + '/carousel9.png', caption: 'Empowering Technicians' },
];

const Home: React.FC = () => {
  const history = useHistory();
  const isMobile = useMediaQuery('(max-width:600px)');
  const [inventoryStats, setInventoryStats] = useState<{ issued: number; available: number }>({ issued: 0, available: 0 });

  useEffect(() => {
    // Redirect to dashboard if JWT token exists
    const token = localStorage.getItem('jwtToken');
    if (token) {
      history.push('/dashboard');
    }
    // Fetch inventory stats for chart
    getTools().then((tools: Tool[]) => {
      const issued = tools.filter(t => t.status === 'issued').length;
      const available = tools.filter(t => t.status === 'available').length;
      setInventoryStats({ issued, available });
    });
  }, [history]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    adaptiveHeight: true,
    fade: true,
    accessibility: true,
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: theme.colors.background }}>
      {/* Header */}
      <AppBar position="static" sx={{ background: theme.colors.primary, boxShadow: '0 2px 8px rgba(21,101,192,0.10)' }} elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img src={(process.env.PUBLIC_URL || '') + '/logo.png'} alt="Logo" style={{ height: 40, marginRight: 16 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: theme.typography.fontFamily }}>
                Etchedtoolz Development
              </Typography>
              <Typography variant="caption" sx={{ color: theme.colors.textSecondary, fontWeight: 400 }}>
                Smart. Simple. Secure.
              </Typography>
            </Box>
          </Box>
          <Box>
            <Button color="inherit" component={Link} to="/login" sx={{ fontWeight: 600, marginRight: 2 }}>
              Login
            </Button>
            <Button color="inherit" component={Link} to="/signup" sx={{ fontWeight: 600 }}>
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(120deg, #1976d2 0%, #43a047 100%)',
          py: isMobile ? 6 : 12,
          px: 2,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated SVG or illustration */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.08, zIndex: 0 }}>
          <svg width="100%" height="100%" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="#fff" fillOpacity="1" d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,133.3C840,107,960,85,1080,101.3C1200,117,1320,171,1380,197.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
          </svg>
        </Box>
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            {/* Illustration */}
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', mb: isMobile ? 4 : 0 }}>
              <img src={(process.env.PUBLIC_URL || '') + '/dashboard-bg.jpg'} alt="Dashboard Preview" style={{ width: isMobile ? 180 : 260, borderRadius: 24, boxShadow: '0 4px 24px rgba(21,101,192,0.10)' }} />
            </Box>
            {/* Headline and CTA */}
            <Box sx={{ flex: 2, textAlign: isMobile ? 'center' : 'left' }}>
              <Typography
                variant={isMobile ? 'h4' : 'h2'}
                sx={{ color: '#fff', fontWeight: 800, mb: 2, fontFamily: theme.typography.fontFamily, letterSpacing: 1 }}
              >
                NextGen Digitization of Tool Management
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: '#e3f0fd', mb: 4, fontWeight: 400, fontFamily: theme.typography.fontFamily }}
              >
                Track, manage, and optimize your tools with real-time QR code technology and smart dashboards.
              </Typography>
              <PrimaryButton onClick={() => history.push('/signup')} style={{ fontSize: 20, padding: '1rem 3rem', fontWeight: 700, borderRadius: 8, boxShadow: '0 2px 8px rgba(21,101,192,0.15)' }}>
                Get Started
              </PrimaryButton>
              <Typography variant="caption" sx={{ display: 'block', color: '#e3f0fd', mt: 2, fontWeight: 400 }}>
                Trusted by aviation and industrial teams.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ flex: 1, py: isMobile ? 4 : 8 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 4, color: theme.colors.primary, textAlign: 'center', letterSpacing: 1 }}>
          Why Choose Etchedtoolz?
        </Typography>
        <Box sx={{ display: 'flex', overflowX: 'auto', gap: 4, pb: 2 }}>
          {features.map((feature, idx) => (
            <Card key={feature.title} sx={{ minWidth: 260, maxWidth: 320, flex: '0 0 auto', borderRadius: 4, boxShadow: theme.boxShadow, display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3, mx: 2 }}>
              <Box sx={{ mb: 2 }}>
                {idx === 0 && <FaQrcode size={32} color={theme.colors.primary} />}
                {idx === 1 && <FaChartLine size={32} color={theme.colors.primary} />}
                {idx === 2 && <FaUserFriends size={32} color={theme.colors.primary} />}
                {idx === 3 && <FaRegFileAlt size={32} color={theme.colors.primary} />}
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: theme.typography.fontFamily, color: theme.colors.primary }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" sx={{ color: theme.colors.textSecondary, mb: 2, textAlign: 'center' }}>
                {feature.description}
              </Typography>
              <Button size="small" component={Link} to={feature.link} sx={{ color: theme.colors.primary, fontWeight: 600, textTransform: 'none' }}>
                Learn More
              </Button>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Gallery Carousel Section */}
      <Container maxWidth="md" sx={{ py: isMobile ? 4 : 8 }}>
        <Card sx={{ borderRadius: 4, boxShadow: theme.boxShadow, p: isMobile ? 2 : 4, mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: theme.colors.primary, textAlign: 'center', letterSpacing: 1 }}>
            Gallery
          </Typography>
          <Slider {...sliderSettings}>
            {carouselImages.map((img, idx) => (
              <div key={idx}>
                <img
                  src={img.src}
                  alt={img.caption}
                  style={{ width: '100%', maxHeight: 400, objectFit: 'contain', margin: '0 auto', borderRadius: 16, boxShadow: '0 2px 12px rgba(21,101,192,0.10)' }}
                />
                <Typography variant="subtitle1" sx={{ mt: 2, textAlign: 'center', color: theme.colors.textSecondary }}>
                  {img.caption}
                </Typography>
              </div>
            ))}
          </Slider>
        </Card>
      </Container>

      {/* Footer */}
      <Box component="footer" sx={{ background: theme.colors.primaryDark, color: theme.colors.textLight, py: 3, mt: 'auto' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ fontFamily: theme.typography.fontFamily, mb: isMobile ? 1 : 0 }}>
            © 2025 Etchedtoolz Development. Powered by xAI.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button color="inherit" component={Link} to="/about" sx={{ textTransform: 'none', fontWeight: 500 }}>
              About
            </Button>
            <Button color="inherit" component={Link} to="/contact" sx={{ textTransform: 'none', fontWeight: 500 }}>
              Contact Support
            </Button>
            <Button color="inherit" component={Link} to="/privacy" sx={{ textTransform: 'none', fontWeight: 500 }}>
              Privacy Policy
            </Button>
            <a href="mailto:support@etchedtoolz.com" style={{ color: '#fff', marginLeft: 8 }}><FaEnvelope size={20} /></a>
            <a href="https://github.com/your-org" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', marginLeft: 8 }}><FaGithub size={20} /></a>
            <a href="https://linkedin.com/company/your-company" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', marginLeft: 8 }}><FaLinkedin size={20} /></a>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 