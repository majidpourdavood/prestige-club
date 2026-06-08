# Prestige Club Backend

A modular, scalable backend built with Fastify + TypeScript + Prisma.

---

## 🚀 How to Run the Project

1. Install dependencies:
   npm install

2. Create Database prestige_club and set username , password

2. Set up environment:
   Create a `.env` file in the project root:
   DATABASE_URL="postgresql://username:password@localhost:5432/prestige_club"
   
3. Start the server:
   npm run dev
   

Server runs at:
http://localhost:5000

---

## 🧠 Compatibility Score Logic

Each user has attributes like age, education level, goals, and self-growth score.  
The matching algorithm compares these attributes between users and calculates a similarity score.  
Higher similarity → higher compatibility.

Example factors:
- Shared goals (career, fitness, etc.)
- Age difference threshold
- Education level match
- Self-growth score proximity

---

## ⚙️ Suggested Indexes

To improve query performance:
- `CREATE INDEX ON users (age);`
- `CREATE INDEX ON users (educationLevel);`
- `CREATE INDEX ON users (city);`

These indexes speed up filtering and matching queries.

---

## 🧩 Scalability Optimizations

If the system scales to 1M+ users:
- Use **Redis caching** for frequently accessed match results.
- Implement **pagination** and **lazy loading** for user lists.
- Use **horizontal scaling** with multiple Fastify instances behind a load balancer.
- Optimize Prisma queries with selective fields and batch operations.
- Consider **read replicas** for PostgreSQL.

---

## 🧠 Useful Caching Points

Caching is most useful for:
- `/users/:id/matches` results
- `/users` list queries
- Static configuration data (education levels, goal categories)

---


