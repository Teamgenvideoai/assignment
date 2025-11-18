# Companies Directory

A responsive React application that displays a directory of companies with filtering, sorting, and pagination features.

## Features

- **Company Listings**: View companies in a card layout with detailed information
- **Filtering**: Filter companies by name, industry, and location
- **Sorting**: Sort companies by name, founding year, or number of employees
- **Pagination**: Navigate through company listings with pagination controls
- **Responsive Design**: Works on desktop and mobile devices
- **Loading & Error States**: Proper handling of loading and error states

## Technologies Used

- **React**: Frontend library for building user interfaces
- **Material UI**: Component library for consistent and responsive design
- **Context API**: State management for the application
- **Mock API**: Simulated API service for company data

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/companies-directory.git
cd companies-directory
```

2. Install dependencies
```bash
cd frontend
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Deployment

This application is deployed on [Netlify/Vercel]. You can view the live version at [your-deployment-url].

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CompanyCard.jsx
│   │   ├── CompanyList.jsx
│   │   ├── Filters.jsx
│   │   ├── Header.jsx
│   │   ├── Pagination.jsx
│   │   └── SortControls.jsx
│   ├── context/
│   │   └── CompanyContext.jsx
│   ├── data/
│   │   └── companies.json
│   ├── services/
│   │   └── api.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
└── vite.config.js
```

## Future Improvements

- Add search functionality with debounce
- Implement company detail pages
- Add more filter options
- Integrate with a real backend API
- Add unit and integration tests
