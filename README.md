# Tool Management Software

## Overview
This project is a frontend-only tool management system built with React. It uses the browser's localStorage to store tool data and supports both manual and bulk upload of tools via the UI.

## Features
- **Dashboard**: A central hub for navigating through the application and viewing tool summaries.
- **Tool List**: Displays a comprehensive list of tools with images, names, and availability status.
- **Responsive Design**: The application is designed to be responsive and user-friendly across various devices.
- **Professional UI**: A clean and modern interface that adheres to a blue and white color theme.
- Add tools manually through a user-friendly form
- Bulk upload tools using a CSV file (with preview and validation)
- Edit and remove tool entries from the UI
- All data is stored in the browser's localStorage (no backend required)

## Bulk Upload Instructions
1. Click the **Bulk Upload** button in the Add Tools to Inventory section.
2. Select a CSV file with columns: `toolName`, `toolType`, `qrCodeId`, `location`, `calibrationRequired`, `quantity` (optional).
3. Preview and validate the data, then confirm to add tools in bulk.

## Limitations
- **No backend API**: All data is stored locally in the browser. Data will not persist across different browsers or devices.
- Not suitable for production or large-scale use (e.g., 5000+ tools) without a backend.

## Extending to a Real Backend
To support large-scale or multi-user scenarios:
- Implement a backend server (Node.js/Express, Python/FastAPI, etc.)
- Add REST API endpoints for tool management (including bulk upload)
- Connect the frontend to the backend using HTTP requests

## Development
- Install dependencies: `npm install`
- Start the app: `npm start`

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd tool-management-software
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
The application will be available at `http://localhost:3000`.

### Building for Production
To create a production build, run:
```
npm run build
```
The build artifacts will be stored in the `build` directory.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.ERROR in src/pages/Home.tsx:196:38
TS2786: 'Icon' cannot be used as a JSX component.
  Its return type 'ReactNode' is not a valid JSX element.
    Type 'undefined' is not assignable to type 'Element | null'.
    194 |             return (
    195 |               <Card key={feature.title} sx={{ minWidth: 260, maxWidth: 320, flex: '0 0 auto', borderRadius: 4, boxShadow: theme.boxShadow, display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3, mx: 2 }}>
  > 196 |                 <Box sx={{ mb: 2 }}><Icon size={32} color={theme.colors.primary} /></Box>
        |                                      ^^^^
    197 |                 <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: theme.typography.fontFamily, color: theme.colors.primary }}>
    198 |                   {feature.title}
    199 |                 </Typography>
ERROR in src/pages/Home.tsx:230:18
TS2786: 'Icon' cannot be used as a JSX component.
  Its return type 'ReactNode' is not a valid JSX element.
    228 |             {footerIcons.map(({ icon: Icon, href, ...props }, idx) => (
    229 |               <a key={idx} href={href} style={{ color: '#fff', marginLeft: 8 }} {...props}>
  > 230 |                 <Icon size={20} />
        |                  ^^^^
    231 |               </a>
    232 |             ))}
    233 |           </Box>