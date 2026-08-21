# Job Portal

A modern full-stack **Job Portal application** built with **Angular, NestJS, Prisma, and PostgreSQL**.

The project is designed with separate **Admin** and **Client** applications and follows modern Angular development practices using **RxJS, NgRx, Signals, Reactive Forms, and Angular Material**.

The main goal of this project is to build a production-style job portal while exploring modern Angular architecture, reactive state management, and full-stack development with NestJS.

---

## 🚀 Tech Stack

### Frontend

* Angular
* TypeScript
* Angular Material
* RxJS
* NgRx
* Angular Signals
* Reactive Forms
* SCSS

### Backend

* NestJS
* Node.js
* TypeScript
* Prisma ORM
* PostgreSQL
* REST API
* JWT Authentication

### Development Tools

* Git & GitHub
* GitHub Copilot
* Claude
* ESLint
* Prettier

---

## 📌 Applications

The project contains two Angular applications:

### Admin Portal

Used by administrators/recruiters to manage the job portal.

**Responsibilities:**

* Dashboard
* User management
* Client management
* Job management
* Application management
* Role-based access
* Job posting management

### Client Portal

Used by clients/job seekers to interact with the platform.

**Responsibilities:**

* User authentication
* Browse jobs
* Search and filter jobs
* View job details
* Apply for jobs
* Track applications
* Manage profile

---

## ✨ Key Features

### Authentication & Authorization

* Login / Logout
* JWT-based authentication
* Role-based authorization
* Protected routes
* Authentication guards
* Token management

### Job Management

* Create jobs
* Update jobs
* Delete jobs
* Publish / unpublish jobs
* Search jobs
* Filter jobs
* View job details

### Application Management

* Apply for jobs
* Track applications
* Application status
* Admin application management

### User Management

* User listing
* User details
* Role management
* User status management

### Angular Reactive Features

This project also focuses on modern Angular concepts:

* RxJS
* Signals
* NgRx
* Reactive Forms
* Angular Guards
* HTTP Interceptors
* Standalone Components
* Lazy Loading
* Dependency Injection

---

## 🏗️ Project Architecture

```text
job-portal/
│
├── backend/                       # NestJS REST API
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── clients/
│   │   ├── jobs/
│   │   ├── applications/
│   │   └── common/
│   │
│   └── test/
│
├── frontend/
│   │
│   ├── admin/                    # Angular Admin Portal
│   │   └── src/
│   │       ├── app/
│   │       ├── core/
│   │       ├── shared/
│   │       └── features/
│   │
│   └── client/                   # Angular Client Portal
│       └── src/
│           ├── app/
│           ├── core/
│           ├── shared/
│           └── features/
│
├── .gitignore
└── README.md
```

---

## 🔄 Application Flow

```text
                    ┌──────────────────┐
                    │     Frontend     │
                    └────────┬─────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
       ┌──────▼──────┐               ┌──────▼──────┐
       │    Admin    │               │   Client    │
       │   Angular   │               │   Angular   │
       └──────┬──────┘               └──────┬──────┘
              │                             │
              └──────────────┬──────────────┘
                             │
                       REST API / HTTP
                             │
                    ┌────────▼────────┐
                    │     NestJS      │
                    │     Backend     │
                    └────────┬────────┘
                             │
                         Prisma ORM
                             │
                    ┌────────▼────────┐
                    │   PostgreSQL    │
                    └─────────────────┘
```

---

## 🔐 Authentication

The application uses JWT-based authentication.

```text
User
  ↓
Login
  ↓
NestJS Authentication API
  ↓
Validate Credentials
  ↓
Generate JWT
  ↓
Angular stores authentication state
  ↓
HTTP Interceptor
  ↓
Protected API Requests
```

---

## 🧠 Angular Architecture

The Angular applications follow a feature-oriented architecture.

```text
src/
│
├── core/
│   ├── guards/
│   ├── interceptors/
│   ├── services/
│   └── models/
│
├── shared/
│   ├── components/
│   ├── directives/
│   ├── pipes/
│   └── ui/
│
└── features/
    ├── auth/
    ├── dashboard/
    ├── users/
    ├── jobs/
    └── applications/
```

### State Management

The project explores different Angular reactive approaches:

* **RxJS** — asynchronous data streams
* **Signals** — reactive local/component state
* **NgRx** — centralized application state

The purpose is to understand when each approach is appropriate rather than using a state-management library unnecessarily.

---

## 🗄️ Backend Architecture

The NestJS application follows a modular architecture.

```text
src/
│
├── auth/
├── users/
├── clients/
├── jobs/
├── applications/
│
├── common/
│   ├── guards/
│   ├── decorators/
│   ├── filters/
│   └── interceptors/
│
├── prisma/
└── main.ts
```

Each major business domain is organized as an independent NestJS module.

---

## 🗃️ Database

The backend uses **PostgreSQL** with **Prisma ORM**.

Main entities include:

```text
User
  │
  ├── Client
  │
  └── Applications
          │
          ▼
         Job
```

The database schema is managed using Prisma migrations.

---

## ⚙️ Getting Started

### Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Angular CLI
* PostgreSQL
* Git

### Clone the Repository

```bash
git clone <repository-url>

cd job-portal
```

---

## 📦 Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/job_portal"
JWT_SECRET="your-secret-key"
```

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run start:dev
```

Backend API:

```text
http://localhost:3000
```

---

## 💻 Admin Application

```bash
cd frontend/admin

npm install

ng serve
```

Admin application:

```text
http://localhost:4200
```

---

## 🌐 Client Application

```bash
cd frontend/client

npm install

ng serve
```

---

## 🧪 Testing

### Backend

```bash
npm run test
```

### Frontend

```bash
ng test
```

---

## 📋 Development Approach

This project is being developed incrementally.

### Phase 1 — Angular Foundation

* Angular project setup
* Routing
* Layout
* Angular Material
* Reactive Forms
* RxJS

### Phase 2 — Authentication

* Login
* Guards
* Interceptors
* Authentication state
* Role-based access

### Phase 3 — Job Management

* Job CRUD
* Job listing
* Search
* Filtering
* Job details

### Phase 4 — Applications

* Apply for jobs
* Application tracking
* Application management

### Phase 5 — State Management

* RxJS
* Signals
* NgRx
* Comparison of different reactive approaches

### Phase 6 — Backend Integration

* NestJS modules
* REST APIs
* Prisma
* PostgreSQL
* Authentication
* Authorization

### Phase 7 — Testing & Optimization

* Unit testing
* Error handling
* Performance optimization
* Code quality
* Production build

---

## 🎯 Project Goals

This project is created to demonstrate practical experience with:

* Modern Angular architecture
* Reactive programming
* Signals
* RxJS
* NgRx
* NestJS
* REST API development
* Prisma ORM
* PostgreSQL
* Authentication & authorization
* Full-stack application architecture
* Clean and maintainable code

---

## 🚧 Project Status

**In Development**

Features and architecture are being implemented incrementally.

---

## 🔮 Future Improvements

* Docker support
* CI/CD pipeline
* Cloud deployment
* Email notifications
* Resume upload
* Advanced job search
* Job recommendations
* Analytics dashboard
* Automated testing
* API documentation with Swagger

---

## 👨‍💻 Author

**Keshava Banda**

Full Stack Developer
Angular | Node.js | NestJS | PostgreSQL

---

## 📄 License

This project is created for learning, portfolio, and demonstration purposes.
