# AI CRM (formerly Nexus CRM)

AI CRM is an AI-native B2B Customer Relationship Management (CRM) built specifically for enterprise sales teams. It combines modern pipeline management with AI-driven insights to help account executives track leads, predict revenue, and accelerate deals.

## Architecture

This project is a monorepo consisting of a React frontend and a Spring Boot backend, designed for robustness and low latency. 

### Backend
- Framework: Spring Boot 4.0.3 and Java 25
- Database: PostgreSQL with Spring Data JPA
- Security: Spring Security with stateless JWT Authentication
- Core Functionality: Exposes REST APIs to manage users, leads, accounts, contacts, deals, interactions, and tasks. Features an auto-seeder (`DataSeeder.java`) that provisions mock CRM data upon startup.

### Frontend
- Framework: React 19 and Vite
- Styling: Tailwind CSS v4 and Lucide React icons
- Routing: React Router v7
- Data Fetching: Axios integrated with a centralized API client proxy.
- Core Functionality: A sleek, responsive user interface featuring private routes, dark mode toggling, and data visualization (pipeline Kanban boards, interactive tables, and charts).

## Key Features

1. Authentication Flow: Secure registration and login mechanism integrated with the backend JWT filter. Route protection restricts access until authorization is complete.
2. Dashboard Intelligence: High-level metrics (Total Revenue, Win Rates), revenue forecasting charts, and AI-suggested priority actions on active deals.
3. Lead Management: A searchable lead table accompanied by slide-out enrichment panels for quick insights (e.g. buyer personas, tech stacks).
4. Interactive Pipeline: A 5-stage Kanban board tracking deal flow through Discovery, Demo, Proposal, Negotiation, and Closed statuses.
5. Account Snapshots: Aggregated views of account health, employee counts, current active deals, and historical activity timelines.
6. Email and Meetings: AI-assisted simulated features such as automatic transcription, sentiment analysis, and action item extractions.

## Prerequisites

- Java 25
- Maven (or use the provided Maven wrapper)
- PostgreSQL (ensure a local or remote server is running)
- Node.js (v18 or higher) and npm (or pnpm/yarn)

## Setup Instructions

### 1. Database Configuration

Create a PostgreSQL database (e.g., named `AI-CRM`). Ensure your credentials match what is provided to the Spring Boot application configuration. You can supply them either via environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`) or by updating the `application.properties` directly.

### 2. Running the Backend

Navigate to the backend directory:

```bash
cd backend
```

Compile and run the Spring Boot server:

```bash
mvn clean install
mvn spring-boot:run
```

The server will begin on `http://localhost:8080`. During initialization, the database will be automatically seeded with default data and a test user (`alex@nexuscrm.com` / `password123`).

### 3. Running the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will typically run on `http://localhost:5173` (or port 5000 if explicitly set). Once started, you must log in or register an account to interact with the CRM data.

## Project Structure

```text
/
├── backend/                  # Java Spring Boot application
│   ├── src/main/java/        # Application source code (Controllers, Models, Services)
│   ├── src/main/resources/   # Application configuration properties
│   └── pom.xml               # Maven dependencies
│
└── frontend/                 # React frontend application
    ├── public/               # Static assets (favicons, etc.)
    ├── src/                  # Application source code
    │   ├── components/       # Reusable layout and UI components
    │   ├── context/          # React Contexts (Auth, Theme)
    │   ├── lib/              # API and utility functions
    │   ├── pages/            # View components (Dashboard, Pipeline, etc.)
    │   └── main.tsx          # Application entry point
    └── package.json          # Node dependencies and scripts
```
