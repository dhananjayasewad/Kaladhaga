# Kaladhaga

**Indian Women's Fashion E-commerce Platform**

A production-grade e-commerce platform for ethnic, western, and fusion women's fashion.

## Tech Stack

### Backend
- Node.js + Express + TypeScript
- PostgreSQL + Prisma ORM
- Redis for caching & sessions
- Cloudinary for image storage

### Frontend
- Next.js 14 + React 18 + TypeScript
- Tailwind CSS
- SWR for data fetching

### Infrastructure
- Docker + Docker Compose
- PostgreSQL & Redis containers

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm 8+
- Docker & Docker Compose

### Installation

1. **Clone and install dependencies**
```bash
pnpm install
```

2. **Start Docker containers (PostgreSQL & Redis)**
```bash
pnpm docker:up
```

3. **Setup environment variables**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

4. **Run Prisma migrations**
```bash
pnpm backend:dev
# In another terminal:
cd backend
pnpm db:push
```

5. **Start development servers**
```bash
# Run both backend and frontend
pnpm dev

# Or run individually
pnpm backend:dev  # Backend: http://localhost:4000
pnpm frontend:dev # Frontend: http://localhost:3000
```

## Project Structure

```
kaladhaga/
├── backend/          # Express API
│   ├── src/
│   ├── prisma/
│   └── package.json
├── frontend/         # Next.js app
│   ├── src/
│   └── package.json
├── shared/           # Shared types
│   └── types/
└── docker-compose.yml
```

## Available Scripts

- `pnpm dev` - Start both backend & frontend
- `pnpm build` - Build all packages
- `pnpm docker:up` - Start Docker services
- `pnpm docker:down` - Stop Docker services
- `pnpm db:studio` - Open Prisma Studio

## Development

- **Backend API**: http://localhost:4000
- **Frontend**: http://localhost:3000
- **API Health**: http://localhost:4000/health

## Features (Planned)

### Customer Features
- Product discovery with filters
- Product detail pages
- Cart & checkout
- Order tracking
- User accounts & wishlist
- Reviews & ratings

### Admin Features
- Product catalog management
- Order fulfillment
- Customer support
- Analytics dashboard
- Promotions & coupons

### Integrations
- Razorpay payments
- Shiprocket shipping
- Cloudinary images
- Email & SMS notifications

## License

MIT
