import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Contact: React.FC = () => (
  <Container maxWidth="sm" sx={{ py: 6 }}>
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
        Contact Support
      </Typography>
      <Typography variant="body1">
        For support, please email us at <a href="mailto:support@etchedtoolz.com">support@etchedtoolz.com</a> or call +1-800-123-4567.
      </Typography>
    </Box>
  </Container>
);

export default Contact; 