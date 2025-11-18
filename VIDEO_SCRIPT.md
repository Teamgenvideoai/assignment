# Video Walkthrough Script

This script will help you create a concise and informative 2-3 minute video walkthrough of your Companies Directory project.

## Introduction (15-20 seconds)

"Hello, I'm [Your Name]. In this video, I'll walk you through the Companies Directory application I built for the Frontlines Media frontend developer assessment. This React application allows users to browse, filter, and sort a directory of companies."

## Project Structure (30-40 seconds)

"Let me start by explaining the project structure:

- I've built this application using React with Vite as the build tool
- For UI components, I've used Material UI to create a responsive and modern interface
- For state management, I've implemented the Context API to manage application state
- The data is handled through a mock API service that simulates backend calls

The project follows a component-based architecture with separate components for the company cards, filters, pagination, and sorting controls."

## Code Walkthrough (40-50 seconds)

"Let me show you some key parts of the code:

1. First, the CompanyContext provides state management across the application, handling the companies data, filtering, sorting, and pagination logic.

2. The Filters component allows users to search by company name and filter by industry and location.

3. The CompanyCard component displays each company's information in a visually appealing card layout.

4. The CompanyList component renders the filtered and paginated list of companies.

5. I've also implemented loading and error states to handle asynchronous data fetching."

## Live Demo (40-50 seconds)

"Now let me demonstrate the application:

1. Here's the main page showing all companies in a card layout.

2. Let me filter companies by typing a name in the search box... As you can see, it filters the results in real-time.

3. I can also filter by industry... Let's select 'Technology'... And now we only see technology companies.

4. Let's try sorting the companies by number of employees... The list is now sorted from smallest to largest.

5. And finally, let's navigate through the pages using the pagination controls at the bottom."

## Key Decisions and Challenges (20-30 seconds)

"Some key decisions I made during development:

1. I chose to use the Context API for state management to avoid prop drilling and maintain a clean component structure.

2. I implemented a mock API service to simulate real backend calls, including loading delays.

3. One challenge was implementing the filtering logic while maintaining good performance, which I solved by handling filters in the context and applying them efficiently."

## Conclusion (10-15 seconds)

"Thank you for watching this walkthrough of my Companies Directory application. The code is available on GitHub, and the application is deployed on [Netlify/Vercel]. I look forward to your feedback."

## Tips for Recording

- Practice the walkthrough a few times before recording
- Speak clearly and at a moderate pace
- Keep the video under 3 minutes
- Make sure your screen is clear and the application is visible
- Demonstrate all the key features mentioned in the assignment
