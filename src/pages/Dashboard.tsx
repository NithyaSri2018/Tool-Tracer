import React from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import MainContent from '../components/layout/MainContent';
import ToolSummaryCards from '../components/dashboard/ToolSummaryCards';
import DashboardStatsCards from '../components/dashboard/DashboardStatsCards';
import ToolIssueStatusTable from '../components/dashboard/ToolIssueStatusTable';
import PrimaryButton from '../components/common/PrimaryButton';
import { Link } from 'react-router-dom';
import { theme } from '../styles/theme';
import { Card, Container, Typography } from '@mui/material';
import { PieChart } from 'react-minimal-pie-chart';
import { useEffect, useState } from 'react';
import { getTools, Tool } from '../utils/toolService';

const quickLinks = [
  { label: 'Tool Issue', to: '/tool-issue/in-shift' },
  { label: 'Inventory', to: '/tms/view-inventory' },
  { label: 'Reports', to: '/reports/shift-closure' },
  { label: 'User Management', to: '/user/management' },
];

const Dashboard: React.FC = () => {
  const [inventoryStats, setInventoryStats] = useState<{ issued: number; available: number }>({ issued: 0, available: 0 });
  useEffect(() => {
    getTools().then((tools: Tool[]) => {
      const issued = tools.filter(t => t.status === 'issued').length;
      const available = tools.filter(t => t.status === 'available').length;
      setInventoryStats({ issued, available });
    });
  }, []);
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        background: 'none',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0 }}>
        <Topbar />
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            background: 'rgba(255,255,255,0.18)',
            borderRadius: theme.borderRadius,
            margin: theme.spacing(4),
            boxShadow: theme.boxShadow,
            minHeight: 0,
            minWidth: 0,
            overflow: 'visible',
            boxSizing: 'border-box',
          }}
        >
          <MainContent>
            <DashboardStatsCards />
            {/* Inventory Pie Chart Section */}
            <Container maxWidth="sm" sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Card sx={{
                width: '100%',
                maxWidth: 380,
                mx: 'auto',
                p: 4,
                borderRadius: 4,
                boxShadow: theme.boxShadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: '#fff',
              }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: theme.colors.primary, textAlign: 'center' }}>
                  Inventory On Issue
                </Typography>
                <div style={{ width: 220, height: 220, position: 'relative', marginBottom: 16 }}>
                  <PieChart
                    data={[
                      { title: 'Issued', value: inventoryStats.issued, color: '#1976d2' },
                      { title: 'Available', value: inventoryStats.available, color: '#43a047' },
                    ]}
                    animate
                    lineWidth={30}
                    rounded
                    label={({ dataEntry }) => ''}
                    style={{ height: '100%' }}
                    center={[110, 110]}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                    flexDirection: 'column',
                  }}>
                    <span style={{
                      fontSize: 36,
                      fontWeight: 700,
                      color: theme.colors.primary,
                      lineHeight: 1.1,
                    }}>
                      {inventoryStats.issued + inventoryStats.available === 0
                        ? '0%'
                        : `${(
                            (inventoryStats.issued / (inventoryStats.issued + inventoryStats.available)) * 100 || 0
                          ).toFixed(1)}%`}
                    </span>
                    <span style={{ fontSize: 16, color: theme.colors.textSecondary, fontWeight: 500 }}>
                      Issued
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 8, marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 16, height: 16, background: '#1976d2', borderRadius: 4, display: 'inline-block' }}></span>
                    <span style={{ color: theme.colors.text, fontWeight: 500 }}>Issued</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 16, height: 16, background: '#43a047', borderRadius: 4, display: 'inline-block' }}></span>
                    <span style={{ color: theme.colors.text, fontWeight: 500 }}>Available</span>
                  </div>
                </div>
                <Typography variant="body2" sx={{ color: theme.colors.textSecondary, mt: 1, textAlign: 'center' }}>
                  {inventoryStats.issued + inventoryStats.available === 0
                    ? 'No inventory data.'
                    : `${(
                        (inventoryStats.issued / (inventoryStats.issued + inventoryStats.available)) * 100 || 0
                      ).toFixed(1)}% of tools are currently issued.`}
                </Typography>
              </Card>
            </Container>
            {/* End Inventory Pie Chart Section */}
            <div style={{ display: 'flex', gap: theme.spacing(6), marginBottom: theme.spacing(8), flexWrap: 'wrap', minWidth: 0 }}>
              {quickLinks.map((link) => (
                <Link key={link.to} to={link.to} style={{ textDecoration: 'none' }}>
                  <PrimaryButton style={{ minWidth: 180 }}>{link.label}</PrimaryButton>
                </Link>
              ))}
            </div>
            <ToolIssueStatusTable />
            <h1>Dashboard</h1>
            <ToolSummaryCards />
          </MainContent>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;