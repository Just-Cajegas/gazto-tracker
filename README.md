# Gazto Tracker

> A full-stack personal finance and expense tracking web application built with Next.js, TypeScript, Tailwind CSS, and MySQL (Prisma).

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?style=flat-square&logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat-square&logo=mysql)

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [API Routes](#api-routes)
- [Authors](#authors)


## About the Project

Gazto Tracker is a personal finance management web application designed to help users take control of their finances. Users can track their daily expenses and income, set and monitor budgets per category, manage multiple bank accounts, and view spending insights — all in one place.

The application features a clean, modern dashboard UI with a responsive design that works on both desktop and mobile devices. It includes a full authentication system using JWT tokens and bcrypt password hashing, with all data securely stored per user in a MySQL database.

## Features

- Authentication — Secure register and login with JWT tokens and bcrypt password hashing
- Dashboard — Overview of balance, income, expenses, recent transactions, and budget management
- Transactions — Add, edit, search, filter, and soft-delete transactions with category icons
- Expenses — View top category expenses, recent expenses, and budget progress bars
- Accounts — Manage multiple bank accounts with archive/restore functionality; credit cards are treated as liabilities
- Bin — Soft-delete system — restore or permanently delete transactions
- Reports — Visual expense trend charts
- Settings — Update profile information and preferences
- Responsive — Mobile-friendly layout with bottom navigation bar on small screens

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| State Management | [Zustand](https://zustand-demo.pmnd.rs) |
| ORM | [Prisma](https://www.prisma.io) |
| Database | [MySQL](https://www.mysql.com) |
| Authentication | [JWT](https://jwt.io) + [bcryptjs](https://www.npmjs.com/package/bcryptjs) |
| Icons | [Lucide React](https://lucide.dev) |
| Font | [Outfit](https://fonts.google.com/specimen/Outfit) |

---

## Project Structure

my-app/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── dashboard.png
│   └── gaztotrackerlogo.png
├── src/
│   ├── app/
│   │   ├── (app)/             # Protected routes (requires login)
│   │   │   ├── dashboard/
│   │   │   ├── transactions/
│   │   │   ├── expenses/
│   │   │   ├── accounts/
│   │   │   ├── reports/
│   │   │   ├── bin/
│   │   │   ├── settings/
│   │   │   └── layout.tsx     # Auth guard + sidebar/topbar
│   │   ├── (auth)/            # Public auth routes
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── api/               # Backend API routes
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── transactions/
│   │   │   ├── accounts/
│   │   │   ├── budgets/
│   │   │   └── bin/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── accounts/
│   │   ├── bin/
│   │   ├── dashboard/
│   │   ├── expenses/
│   │   ├── layout/            # Sidebar, Topbar, AuthCard
│   │   ├── modals/
│   │   ├── reports/
│   │   ├── transactions/
│   │   └── ui/                # Reusable UI components
│   ├── lib/
│   │   ├── auth-helper.ts     # JWT token extractor
│   │   ├── constants.ts       # Categories, icons, colors
│   │   ├── prisma.ts          # Prisma client singleton
│   │   └── utils.ts           # Utility functions
│   ├── store/
│   │   └── useAppStore.ts     # Zustand global state
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── .env                       # Environment variables
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org) v18 or higher
- [MySQL](https://www.mysql.com) (local via XAMPP or any MySQL server)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/gazto-tracker.git
cd gazto-tracker
```

2. Install dependencies

```bash
npm install
```

3. Set up environment variables

Create a `.env` file in the root of the project (see [Environment Variables](#environment-variables) below).

4. Set up the database

```bash
npx prisma db push
```

5. Run the development server

```bash
npm run dev
```

6. Open the app

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# MySQL Database Connection
DATABASE_URL="mysql://root:@localhost:3306/gazto_tracker"

# JWT Secret Key — use a long random string
JWT_SECRET="your_super_secret_jwt_key_here_make_it_long"
```

> ⚠️ Never commit your `.env` file to GitHub. It is already included in `.gitignore`.

`DATABASE_URL` format:
```
mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE_NAME
```

| Placeholder | Description |
|---|---|
| `USERNAME` | Your MySQL username (default: `root`) |
| `PASSWORD` | Your MySQL password (empty if none) |
| `HOST` | Database host (default: `localhost`) |
| `PORT` | MySQL port (default: `3306`) |
| `DATABASE_NAME` | Your database name (e.g. `gazto_tracker`) |

---

## Database Setup

1. Make sure MySQL is running (start XAMPP or your MySQL server)

2. Create a database named `gazto_tracker` in phpMyAdmin or via MySQL CLI:

```sql
CREATE DATABASE gazto_tracker;
```

3. Push the Prisma schema to create all tables:

```bash
npx prisma db push
```

This will automatically create the following tables:
- `User` — stores user accounts
- `Transaction` — stores all transactions
- `Account` — stores bank accounts
- `Budget` — stores budget limits per category
- `BinItem` — stores soft-deleted transactions

---

## 🔌 API Routes

All API routes are protected with JWT authentication (except auth routes).

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT token |
| `GET` | `/api/transactions` | Get all transactions |
| `POST` | `/api/transactions` | Add a new transaction |
| `PATCH` | `/api/transactions/:id` | Update a transaction |
| `DELETE` | `/api/transactions/:id` | Move transaction to bin |
| `GET` | `/api/accounts` | Get all accounts |
| `POST` | `/api/accounts` | Add a new account |
| `PATCH` | `/api/accounts/:id` | Update or archive an account |
| `GET` | `/api/budgets` | Get all budgets |
| `POST` | `/api/budgets` | Create or update a budget |
| `DELETE` | `/api/budgets` | Delete a budget by category |
| `GET` | `/api/bin` | Get all bin items |
| `DELETE` | `/api/bin` | Empty the bin |
| `POST` | `/api/bin/:id` | Restore a bin item |
| `DELETE` | `/api/bin/:id` | Permanently delete a bin item |

---

## Author

Developed by Justine Cajegas

---

## License

This project was created for academic purposes as a wst2 project.

---

<p align="center">Made with ❤️ by one and only Gazto Tracker -Cajegas</p>