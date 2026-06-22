# 💼 Compensation Insight API (NestJS)

A scalable backend system built with **NestJS + Prisma + PostgreSQL** to manage salary data, company comparisons, and compensation analytics.  
This project provides REST APIs for salary insights, company analytics, and benchmarking across roles, levels, and locations.

---

## 🚀 Features

- 🔐 Authentication (Register/Login with JWT)
- 💰 Salary data management
- 🏢 Company comparison APIs
- 📊 Compensation analytics (levels, experience, location-based insights)
- 📈 Salary percentile and insights generation
- ⚡ Fast and modular NestJS architecture
- 🧩 Prisma ORM for database management

---

## 🏗️ Tech Stack

- **Backend:** NestJS (TypeScript)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT (Passport)
- **Validation:** class-validator / class-transformer

---

## 📁 Project Structure

src/
├── auth/              # Authentication module (register/login/JWT)
├── user/              # User management
├── salary/            # Salary CRUD & search APIs
├── compensation/      # Company comparison & benchmarks
├── analytics/         # Salary analytics (levels, experience, location)
├── insights/          # Salary insights & percentile calculations
├── prisma/            # Prisma service & config
├── common/            # DTOs, guards, interceptors, utils
└── main.ts            # Application entry point

---

## ⚙️ Project Setup

### 1. Install dependencies

npm install

---

### 2. Setup environment variables

Create a `.env` file:

DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
JWT_SECRET=your_secret_key
PORT=3000

---

### 3. Run database migrations

npx prisma migrate dev

(Optional)
npx prisma generate

---

### 4. Start the server

# development
npm run start:dev

# production
npm run start:prod

---

Server runs at:

http://localhost:3000

---

## 📌 API Endpoints

### 🔐 Auth
POST /auth/register
POST /auth/login

---

### 💰 Salary
POST /salary
GET  /salary/search
GET  /salary/filter

---

### 🏢 Company Comparison
GET /compensation/company-compare
GET /compensation/percentiles

---

### 📊 Insights
GET /insights/salary

---

### 📈 Analytics
GET /analytics/companies
GET /analytics/top-companies
GET /analytics/experience
GET /analytics/levels
GET /analytics/location

---

## 🧪 Testing

npm run test
npm run test:e2e
npm run test:cov

---

## 📦 Example API Usage

### Register User
POST /auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "123456"
}

---

### Login User
POST /auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "123456"
}

---

### Add Salary
POST /salary
Authorization: Bearer <token>

{
  "company": "Google",
  "role": "Backend Engineer",
  "salary": 2500000,
  "experience": 3,
  "location": "India"
}

---

## 🧠 Project Goal

- Help users understand real-world compensation trends
- Compare salaries across companies and roles
- Provide analytics for better career decisions
