# Quote Management API

A RESTful backend API built using **Node.js, TypeScript, Express, Prisma ORM, and PostgreSQL** for managing quote requests. The project also includes a **FastAPI mock service** that simulates AI-powered quote analysis.

> **Note:** This repository contains both the Express backend and the FastAPI mock service required for the assignment.

---

# Features

* Create a new quote
* Retrieve all quotes
* Retrieve a quote by ID
* Update quote status
* Analyze quotes using a FastAPI service
* Pagination
* Search by customer or project
* Request validation using Zod
* Global error handling

---

# Tech Stack

### Backend

* Node.js
* TypeScript
* Express.js

### Database

* PostgreSQL
* Prisma ORM

### Validation

* Zod

### AI Service

* FastAPI
* Axios

---

# Project Structure

```text
quote-management-api/
│
├── fastapi-service/
│   ├── main.py
│   └── requirements.txt
│
├── prisma/
│
├── src/
│   ├── controllers/
│   ├── generated/
│   ├── middleware/
│   ├── prisma/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   │   ├── clients/
│   │   │   └── fastapi.client.ts
│   │   ├── analysis.service.ts
│   │   └── quote.service.ts
│   ├── utils/
│   ├── app.ts
│   └── server.ts
│
├── package.json
├── prisma.config.ts
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

---

# API Endpoints

## Create Quote

```http
POST /api/quotes
```

**Request**

```json
{
  "customer": "ABC Constructions",
  "project": "Warehouse",
  "estimatedValue": 250000
}
```

---

## Get All Quotes

```http
GET /api/quotes
```

Supports:

* Pagination

```
GET /api/quotes?page=1&limit=10
```

* Search

```
GET /api/quotes?search=warehouse
```

---

## Get Quote By ID

```http
GET /api/quotes/:id
```

Returns the requested quote.

---

## Update Quote Status

```http
PATCH /api/quotes/:id/status
```

**Request**

```json
{
  "status": "IN_REVIEW"
}
```

Allowed values:

* NEW
* IN_REVIEW
* NEEDS_INFO
* COMPLETED

---

## Analyze Quote

```http
POST /api/quotes/:id/analyze
```

Workflow:

1. Retrieve the quote.
2. Send the quote ID to the FastAPI service.
3. Receive the AI analysis.
4. Store or update the analysis in PostgreSQL.
5. Return the analysis.

---

# Database Schema

## QuoteRequest

| Field          | Type        |
| -------------- | ----------- |
| id             | UUID        |
| customer       | String      |
| project        | String      |
| status         | QuoteStatus |
| estimatedValue | Float       |
| createdAt      | DateTime    |
| updatedAt      | DateTime    |

### AnalysisResult

| Field        | Type     |
| ------------ | -------- |
| id           | UUID     |
| quoteId      | UUID     |
| risk         | String   |
| confidence   | Int      |
| missingItems | String[] |
| analyzedAt   | DateTime |

---

# Validation

The API validates:

* Customer name
* Project name
* Estimated value
* Quote status
* Pagination parameters
* Search query

Invalid requests return **400 Bad Request**.

---

# Error Handling

The application handles:

* **400** – Invalid request
* **404** – Quote not found
* **500** – Internal server/database error
* **502** – FastAPI service unavailable

---

# Environment Variables

Create a `.env` file in the project root.

```env
DATABASE_URL=postgresql://username:password@localhost:5432/quote_management_db
FASTAPI_URL=http://localhost:8000
PORT=3000
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
cd quote-management-api
```

Install Node.js dependencies

```bash
npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Run database migrations

```bash
npx prisma migrate dev
```

---

# Running the FastAPI Service

Open a new terminal.

```bash
cd fastapi-service
```

Create a virtual environment

```bash
python -m venv .venv
```

Activate it

**Windows**

```bash
.venv\Scripts\activate
```

**Linux/macOS**

```bash
source .venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the FastAPI server

```bash
uvicorn main:app --reload
```

The FastAPI service runs on:

```
http://localhost:8000
```

---

# Running the Express Server

Open another terminal.

```bash
npm install
npm run dev
```

The Express server runs on:

```
http://localhost:3000
```

---

# FastAPI Integration

The Express backend sends:

```json
{
  "quote_id": "<quote-id>"
}
```

to the FastAPI service.

Example response:

```json
{
  "risk": "Medium",
  "confidence": 91,
  "missing_items": [
    "Structural drawings",
    "Load requirements"
  ]
}
```

The analysis is then stored in the `AnalysisResult` table.

---

# Bonus Features Implemented

* Pagination
* Search

---

# Future Improvements

* Authentication & Authorization
* Swagger/OpenAPI Documentation
* Unit & Integration Tests
* Docker Support
* Redis Caching

---

# Author

**Shubham Hemant Redkar**
