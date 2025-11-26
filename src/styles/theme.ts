export const theme = {
  colors: {
    // Primary blue shades
    primary: '#1565c0',         // Main blue
    primaryLight: '#e3f0fd',    // Light blue background
    primaryDark: '#003c8f',     // Dark blue for active/hover

    // Accent and status colors
    accent: '#00bcd4',          // Cyan accent (for icons, highlights)
    success: '#43a047',         // Green for success
    warning: '#ffa000',         // Orange for warning
    danger: '#e53935',          // Red for errors/alerts
    info: '#1976d2',            // Info blue

    // Backgrounds and surfaces
    background: '#f8fafc',      // Main app background (very light blue/white)
    surface: '#ffffff',         // Card/table/sidebar background
    sidebar: '#f4f8fb',         // Sidebar background (slightly blue-tinted white)
    border: '#e0e6ed',          // Light border color

    // Text
    text: '#1a237e',            // Main text (dark blue)
    textSecondary: '#5c6bc0',   // Secondary text (muted blue)
    textLight: '#ffffff',       // Text on dark backgrounds

    // Status tags
    tagPending: '#ffa000',
    tagOnLoan: '#1976d2',
    tagCompleted: '#43a047',
    tagError: '#e53935',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica Neue", Arial, sans-serif',
    fontSize: '16px',
    fontWeightRegular: 400,
    fontWeightBold: 700,
    h1: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.2rem',
      fontWeight: 500,
    },
  },
  spacing: (factor: number) => `${0.5 * factor}rem`, // More generous spacing
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(21, 101, 192, 0.08)', // Subtle blue shadow
};