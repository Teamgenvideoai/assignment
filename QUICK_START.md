# Quick Start Guide

This guide will help you quickly set up and run the Companies Directory application on your local machine.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/companies-directory.git
   cd companies-directory
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open the application**
   - Open your browser and navigate to `http://localhost:5173`

## Available Scripts

In the project directory, you can run:

- `npm run dev` - Starts the development server
- `npm run build` - Builds the app for production
- `npm run preview` - Previews the production build locally

## Project Structure

- `src/components/` - React components
- `src/context/` - Context API for state management
- `src/data/` - Mock data for companies
- `src/services/` - API service for data fetching

## Features

- **Company Listings**: Browse through a directory of companies
- **Filtering**: Filter companies by name, industry, and location
- **Sorting**: Sort companies by name, founding year, or number of employees
- **Pagination**: Navigate through company listings with pagination controls

## Troubleshooting

- **Installation Issues**: Make sure you have the correct version of Node.js installed
- **Build Errors**: Check for any missing dependencies or syntax errors
- **Runtime Errors**: Check the browser console for any JavaScript errors

## Additional Resources

- React Documentation: [https://react.dev](https://react.dev)
- Material UI Documentation: [https://mui.com](https://mui.com)
- Vite Documentation: [https://vitejs.dev](https://vitejs.dev)
