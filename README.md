<div align="center">
  <h1>CaterSync</h1>
  <p>A catering service management platform: book packages, track every booking, and pay securely after your event.</p>
  <a href="https://catersync-client.vercel.app">
    <img src="docs/screenshots/live-demo.png" alt="CaterSync Live Demo" width="900" />
  </a>
  <p><a href="https://catersync-client.vercel.app">Open Live Demo</a></p>
</div>

---

## Table of Contents

- [Live Links](#live-links)
- [Overview](#overview)
- [Key Features](#key-features)
- [Booking Flow](#booking-flow)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Payments (Test Mode)](#payments-test-mode)
- [Deployment](#deployment)
- [NPM Packages](#npm-packages)

---

## Live Links

| Resource | Link |
|---|---|
| Live website | https://catersync-client.vercel.app |
| Client repository | `<CLIENT_REPO_URL>` |
| Server repository | `<SERVER_REPO_URL>` |
| Server API | `<SERVER_LIVE_URL>` |

---

## Overview

CaterSync is a full-stack catering service management platform. Customers explore catering categories and packages, place bookings and follow their progress, and pay securely through Stripe once the event is completed. Managers and admins get dedicated dashboards to run the service, and an AI assistant helps customers choose the right package.

The platform has three roles, each with its own protected dashboard:

- **Customer** browses packages, books, tracks bookings and pays.
- **Manager** processes bookings and keeps their status up to date.
- **Admin** oversees the whole platform.

---

## Key Features

### For Customers
- Browse catering categories and packages
- Search, filter, sort and paginate packages
- Book a package and track the booking through every status
- Pay with Stripe after the event is completed
- Chat with the AI catering assistant for package suggestions

### For Managers
- Dedicated manager dashboard
- Review incoming bookings and move them through the booking workflow

### For Admins
- Dedicated admin dashboard for platform oversight and management

### Platform
- **Role-based access control:** Customer, Manager and Admin areas are protected per role (Better Auth with the MongoDB adapter)
- **Stripe payments:** secure checkout, available after event completion
- **AI catering assistant:** powered by Google Gemini
- **Polished UI:** Navy and Gold theme, Fraunces headings, smooth Motion animations, toast notifications and charts
- **Responsive design** for mobile, tablet and desktop
- **Deployed on Vercel** with a separate Express and MongoDB API

---

## Booking Flow

1. The customer browses packages and submits a booking.
2. The manager reviews the booking and updates its status as it progresses.
3. The customer follows the status from their dashboard.
4. After the event is completed, the customer pays through Stripe.
5. The booking is marked as paid and the cycle is complete.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router), React |
| Styling | Tailwind CSS |
| Authentication | Better Auth with `@better-auth/mongo-adapter` |
| Database | MongoDB (`catersync` database) |
| Payments | Stripe (test mode) |
| AI | Google Gemini |
| Animation | Motion |
| Charts | Recharts |
| Notifications | Sonner |
| Icons | Lucide React |
| Backend | Express.js REST API (separate repository) |
| Hosting | Vercel |

---

## Screenshots

> Add screenshots to a `docs/screenshots` folder and reference them here.

| Home | Packages |
|---|---|
| ![Packages](docs/screenshots/packages.png) |

| Customer Dashboard | Admin Dashboard |
|---|---|
| ![Customer Dashboard](docs/screenshots/customer-dashboard.png) | ![Admin Dashboard](docs/screenshots/admin-dashboard.png) |

---

## Getting Started

### Prerequisites

- Node.js 20 or later
- A MongoDB database (Atlas or local)
- The CaterSync server running locally or deployed (see the server repository)

### Installation

```bash
# 1. Clone the repository
git clone <CLIENT_REPO_URL>
cd catersync-client

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# then fill in the values (see below)

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in my browser.

---

## Environment Variables

Create a `.env.local` file in the project root. Use `.env.example` as the reference for the exact names.

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string used by Better Auth |
| `BETTER_AUTH_SECRET` | Long random string used to sign sessions |
| `BETTER_AUTH_URL` | Public URL of this app (`http://localhost:3000` locally) |
| `NEXT_PUBLIC_API_URL` | Base URL of the CaterSync server API |

Add any other keys your setup needs (for example Stripe or Gemini) by following `.env.example`.

> Never commit `.env.local`. Only `.env.example`, with empty values, belongs in the repository.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

---

## Project Structure

A simplified overview of the client:

```text
catersync-client/
├── public/            # Static assets and images
├── src/
│   ├── app/           # App Router pages, layouts and route groups
│   ├── components/    # Reusable UI and feature components
│   └── lib/           # Auth client, API helpers and utilities
├── .env.example       # Environment variable template
└── package.json
```

---

## Payments (Test Mode)

Payments run in **Stripe test mode**, so no real money is charged. Use Stripe's test card at checkout:

| Field | Value |
|---|---|
| Card number | `4242 4242 4242 4242` |
| Expiry | Any future date |
| CVC | Any 3 digits |
| Postal code | Any value |

---

## Deployment

The client is deployed on **Vercel**.

1. Push the repository to GitHub and import it into Vercel.
2. Add the environment variables from the table above in **Project Settings → Environment Variables**.
3. Set `BETTER_AUTH_URL` to the production URL (`https://catersync-client.vercel.app`).
4. Make sure the server allows this URL in its CORS configuration.
5. Redeploy after changing any environment variable.

---

## NPM Packages

**Core:** `next`, `react`, `react-dom`

**Authentication and data:** `better-auth`, `@better-auth/mongo-adapter`, `mongodb`

**UI and experience:** `tailwindcss`, `motion`, `recharts`, `sonner`, `lucide-react`

The complete list, including development dependencies, is in [`package.json`](./package.json).

---

<div align="center">

Built with care by **`Muradul Islam`**

</div>
