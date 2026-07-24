# KayBiT Tracker

Institutional biometric workforce management, check-in kiosk, and security alert dashboard.

## Overview

**KayBiT Tracker** is an enterprise biometric management platform designed for workforce attendance, security verification, and vector database diagnostics. It provides real-time kiosk check-in, 128-dimensional vector matching, SQLite database diagnostics, and automated backup operations.

## Key Features

- **Biometric Check-in Kiosk**: Real-time camera feed interface for member attendance verification and incident logging.
- **Vector Database Diagnostics (`SqliteDbView`)**: Full visibility into SQLite tables, 128-d vector profile storage, page allocation, and performance PRAGMA tuning.
- **Euclidean Distance Matcher & Threshold Controls**: Interactive vector distance comparator with customizable strictness bounds and pairwise similarity distribution analysis.
- **Storage Maintenance**: One-click SQLite `VACUUM` optimization for B-tree page defragmentation and unallocated space reclamation.
- **Biometric Logs & Filtering**: Flexible date, shift, and member filtering across attendance logs and security alerts.
- **Automated Backups**: Cron-style scheduled export engine for recurring SQLite database snapshots.

## Tech Stack

- **Framework**: React 19 & Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons & Motion**: Lucide React & Motion
- **Data Visualization**: Recharts
- **AI Integration**: `@google/genai`

## Development & Usage

### Setup & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   The application runs locally on `http://localhost:3000`.

### Available Scripts

- `npm run dev` - Start Vite dev server on port 3000
- `npm run build` - Build the application for production
- `npm run lint` - Run TypeScript compiler check (`tsc --noEmit`)
- `npm run preview` - Preview production build output

## License

Private / Internal Enterprise Application
