import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Tooltip, Button, Alert, Stack } from '@mui/material';
import { theme } from '../styles/theme';
import { useHistory } from 'react-router-dom';

// Mock data for demo
const demoStats = [
  { label: 'Total Tools', value: 120 },
  { label: 'Issued Tools', value: 35 },
  { label: 'Available Tools', value: 80 },
  { label: 'Tools on Loan', value: 5 },
];

const demoTools = [
  { id: 'T-001', name: 'Torque Wrench', status: 'Available' },
  { id: 'T-002', name: 'Screwdriver Set', status: 'Issued' },
  { id: 'T-003', name: 'Caliper', status: 'Available' },
  { id: 'T-004', name: 'Multimeter', status: 'On Loan' },
];

const DemoDashboard: React.FC = () => {
  const history = useHistory();
  return (
    <Box sx={{ minHeight: '100vh', background: theme.colors.background }}>
      {/* Call-to-Action Banner */}
      <Alert severity="success" sx={{ borderRadius: 0, mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>
          🚀 Enjoying the demo? <b>Unlock all features by creating your free account!</b>
        </span>
        <span>
          <Button variant="contained" color="primary" sx={{ mr: 1 }} onClick={() => history.push('/signup')}>
            Sign Up
          </Button>
          <Button variant="outlined" color="primary" onClick={() => history.push('/login')}>
            Login
          </Button>
        </span>
      </Alert>
      <Alert severity="info" sx={{ borderRadius: 0, mb: 2, fontWeight: 600 }}>
        You are in <b>Demo Mode</b>. All actions are disabled.
      </Alert>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, fontFamily: theme.typography.fontFamily }}>
          Demo Dashboard
        </Typography>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {demoStats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
              <Card sx={{ borderRadius: theme.borderRadius, boxShadow: theme.boxShadow }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: theme.colors.primary, fontWeight: 600 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stat.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        {/* Why Register Section */}
        <Box sx={{ mb: 4, p: 3, background: '#fff', borderRadius: 2, boxShadow: theme.boxShadow }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: theme.colors.primary }}>
            Why Register?
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body1">• Save and manage your own tool inventory</Typography>
            <Typography variant="body1">• Access advanced reports and analytics</Typography>
            <Typography variant="body1">• Issue and receive tools in real time</Typography>
            <Typography variant="body1">• Manage users and permissions</Typography>
            <Typography variant="body1">• Get priority support and updates</Typography>
          </Stack>
        </Box>
        {/* Testimonial Section */}
        <Box sx={{ mb: 4, p: 3, background: '#f5f5f5', borderRadius: 2, boxShadow: theme.boxShadow, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
            “Etchedtoolz made our tool management effortless and audit-ready!”
          </Typography>
          <Typography variant="subtitle2" sx={{ color: theme.colors.primary }}>
            – Aviation Tech Lead
          </Typography>
        </Box>
        {/* Locked Feature Teaser */}
        <Box sx={{ mb: 4, p: 3, background: '#fff', borderRadius: 2, boxShadow: theme.boxShadow, textAlign: 'center' }}>
          <Tooltip title="Register to unlock advanced reporting!">
            <span>
              <Button variant="contained" color="primary" disabled startIcon={<span role="img" aria-label="lock">🔒</span>} sx={{ fontSize: 18, px: 4 }}>
                Generate Report
              </Button>
            </span>
          </Tooltip>
          <Typography variant="body2" sx={{ mt: 1, color: theme.colors.textSecondary }}>
            Advanced reporting is available for registered users.
          </Typography>
        </Box>
        {/* Tool List */}
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Tool Inventory (Read-Only)
        </Typography>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead>
              <tr style={{ background: theme.colors.primary, color: '#fff' }}>
                <th style={{ padding: 12 }}>Tool ID</th>
                <th style={{ padding: 12 }}>Name</th>
                <th style={{ padding: 12 }}>Status</th>
                <th style={{ padding: 12 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {demoTools.map((tool) => (
                <tr key={tool.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: 12 }}>{tool.id}</td>
                  <td style={{ padding: 12 }}>{tool.name}</td>
                  <td style={{ padding: 12 }}>{tool.status}</td>
                  <td style={{ padding: 12 }}>
                    <Tooltip title="Disabled in demo mode">
                      <span>
                        <Button variant="contained" color="primary" size="small" disabled>
                          Issue
                        </Button>
                      </span>
                    </Tooltip>
                    <Tooltip title="Disabled in demo mode">
                      <span>
                        <Button variant="outlined" color="secondary" size="small" disabled sx={{ ml: 1 }}>
                          Edit
                        </Button>
                      </span>
                    </Tooltip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Container>
    </Box>
  );
};

export default DemoDashboard; 