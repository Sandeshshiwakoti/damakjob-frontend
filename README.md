DamakJob Frontend

Frontend web application for DamakJob — a local job portal designed to connect job seekers with employers in the Damak area. Local businesses can easily post job vacancies, and candidates can browse and apply for opportunities near them.

Key Features

• Job Listings & Search: Browse local job openings by category, job type, and location.
• Employer Job Posting: Streamlined interface for local businesses to publish and manage vacancies.
• Candidate Applications: Simple application workflow for job seekers.
• Responsive Design: Optimized for both mobile and desktop users.

Tech Stack

• Framework: [e.g., React / Next.js / Vue]
• Styling: [e.g., Tailwind CSS / CSS Modules]
• API Integration: [e.g., Axios / Fetch]

Getting Started


Prerequisites

Make sure you have the following installed on your machine:
• Node.js (v18 or higher recommended)
• npm or yarn

Installation

1. Clone the repository:bash
git clone https://github.com/sandeshshiwakoti/damakjob-frontend.git
cd damakjob-frontend

2. Install dependencies:bash
npm install

3. Set up environment variables:
Create a .env (or .env.local) file in the root directory and add the required variables:env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

(Note: Never commit real API keys or .env files to Git.)
4. Run the development server:bash
npm run dev

Open http://localhost:3000 (or the port shown in your terminal) in your browser.

Project Structure

damakjob-frontend/
├── public/          # Static assets (logos, icons, images)
├── src/
│   ├── components/  # Reusable UI components
│   ├── pages/       # Application pages / routes
│   ├── services/    # API calls and backend integration
│   └── styles/      # Global styles
├── .gitignore
├── package.json
└── README.md

Credits & Development

• Developed by: SS DIGITAL
• Lead Developer: Mr. Sandesh Shiwakoti

License

Proprietary — All rights reserved by SS DIGITAL. Unauthorized copying, distribution, or modification of this codebase is prohibited.