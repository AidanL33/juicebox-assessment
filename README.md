Juicebox Frontend Assessment
A React-based dashboard built for the Juicebox frontend engineering assessment. This project features a search interface for exploring and filtering data (posts/candidates), built with performance and clean UI/UX in mind.

## 🌐 Live Demo

The project is deployed and available to view online:  
👉 **[View Live Demo] (https://juicebox-assessment.vercel.app/)**

🚀 Features
Search & Filter: Real-time filtering of data based on keywords and categories.

Dynamic Sorting: Sort results by date, relevance, or other metrics.

Responsive Design: Fully optimized for both desktop and mobile viewing.

Modern UI: Styled with a clean, professional aesthetic (using Tailwind CSS / Styled Components).

TypeScript Integration: Robust type-checking for better developer experience and fewer runtime bugs.

🛠️ Tech Stack
Framework: React.js

Language: TypeScript

Styling: Tailwind CSS (or change to Styled Components/CSS Modules)

State Management: React Hooks (useState, useEffect, useMemo)

Icons: Lucide React / FontAwesome

📦 Installation & Setup
Clone the repository:

Bash

git clone https://github.com/AidanL33/juicebox-assessment.git
cd juicebox-assessment
Install dependencies:

Bash

npm install

# or

yarn install
Start the development server:

Bash

npm run dev

# or

npm start
Build for production:

Bash

npm run build
🏗️ Project Structure
Plaintext

src/
├── components/ # Reusable UI components (Button, Input, Card)
├── hooks/ # Custom React hooks (useSearch, useDebounce)
├── types/ # TypeScript interfaces and types
├── utils/ # Helper functions and data formatting
├── data/ # Mock JSON data or API services
└── App.tsx # Main application entry

🧠 Design Decisions & Challenges
Performance: Implemented useMemo for filtering logic to ensure the UI remains snappy even as the dataset grows.

Debouncing: Used a debounce hook on the search input to limit unnecessary re-renders during typing.

Accessibility: Ensured high color contrast and semantic HTML tags for screen reader compatibility.

📄 License
This project is for assessment purposes.

Author: AidanL33
