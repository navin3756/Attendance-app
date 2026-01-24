# Attendance Tracking App

A complete attendance tracking solution with:
- **Backend**: Express.js + TypeScript + Supabase
- **Web**: Next.js 14 + TypeScript + Tailwind CSS
- **Mobile**: Expo + React Native + TypeScript

## Prerequisites

- Node.js 18+ 
- npm 9+
- Supabase account (free tier available at https://supabase.com)

## Project Structure

```
attendance-app/
├── backend/          # Express.js API server
├── web/              # Next.js admin dashboard
├── mobile/           # Expo mobile app
├── package.json      # Root workspace config
└── README.md
```

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install all dependencies
npm run install:all
```

### 2. Configure Environment Variables

#### Backend (backend/.env)
```
PORT=3001
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_key
```

#### Web (web/.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### Mobile (mobile/.env)
```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run the Applications

#### Start Backend (Port 3001)
```bash
cd backend && npm run dev
```

#### Start Web (Port 3000)
```bash
cd web && npm run dev
```

#### Start Mobile
```bash
cd mobile && npm start
```

## API Endpoints

### Backend
- `GET /health` - Health check endpoint
- `GET /api` - API information

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Express.js, TypeScript, Supabase |
| Web | Next.js 14, React, Tailwind CSS |
| Mobile | Expo, React Native |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |

## License

ISC
