import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { useParams } from 'react-router-dom';

const featureHowItWorks: Record<string, { title: string; content: string }> = {
  qr: {
    title: 'How QR Code Tool Management Works',
    content:
      'Each tool is tagged with a unique QR code. Scan with your mobile or scanner to check in/out. This reduces manual errors and speeds up inventory management.',
  },
  realtime: {
    title: 'How Real-Time Tool Tracking Works',
    content:
      'The dashboard updates instantly as tools are issued or returned. Always know which tools are available, in use, or overdue. Get notified of tool status changes in real time.',
  },
  dashboard: {
    title: 'How User Dashboards Work',
    content:
      'Each user sees a personalized dashboard with relevant stats and actions. Technicians see their assigned tools, admins see overall stats and can manage users and inventory.',
  },
  reports: {
    title: 'How Shift & Aircraft Reports Work',
    content:
      'Generate detailed reports for shifts and aircraft-wise tool usage. Export data for compliance, audits, and operational insights. Reports are available in multiple formats.',
  },
};

const About: React.FC = () => {
  const { feature } = useParams<{ feature: string }>();
  const info = featureHowItWorks[feature] || {
    title: 'About Etchedtoolz Development',
    content:
      'Etchedtoolz is an end-to-end tool management solution for aviation and industrial needs. Our platform streamlines tool tracking, enhances safety, and ensures compliance with regulations. For more information, contact our team.',
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          {info.title}
        </Typography>
        <Typography variant="body1">{info.content}</Typography>
      </Box>
    </Container>
  );
};

export default About; 