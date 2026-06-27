# Quote Management API

A backend REST API built using **Node.js, TypeScript, Express, Prisma ORM, and PostgreSQL**. The application manages quote requests and integrates with a FastAPI service to generate AI-powered analysis for each quote.

---

# Features

* Create a new quote
* Get all quotes
* Get a quote by ID
* Update quote status
* Analyze quotes using a FastAPI service
* Pagination
* Search by customer or project
* Request validation using Zod
* Global error handling

---

# Tech Stack

* Node.js
* TypeScript
* Express.js
* Prisma ORM
* PostgreSQL
* FastAPI
* Axios
* Zod

---

# Project Structure

```text
src/
│
├── controllers/
│
├── generated/
│
├── middleware/
│
├── prisma/
│
├── routes/
│
├── schemas/
│
├── services/
│   ├── clients/
│   │   └── fastapi.client.ts
│   │
│   ├── analysis.service.ts
│   └── quote.service.ts
│
├── utils/
│
├── app.ts
└── server.ts
```

---

# Database Schema

## QuoteRequest

* id
* customer
* project
* status
* estimatedValue
* createdAt
* updatedAt

## AnalysisResult

* id
* quoteId
* risk
* confidence
* missingItems
* analyzedAt

---

# API Endpoints

## Create Quote

```http
POST /api/quotes
```

Creates a new quote.

### Request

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
* Search

### Examples

```http
GET /api/quotes?page=1&limit=10
```

```http
GET /api/quotes?search=warehouse
```

---

## Get Quote By ID

```http
GET /api/quotes/:id
```

Returns quote details along with its analysis (if available).

---

## Update Quote Status

```http
PATCH /api/quotes/:id/status
```

Allowed values:

* NEW
* IN_REVIEW
* NEEDS_INFO
* COMPLETED

### Request

```json
{
  "status": "IN_REVIEW"
}
```

---

## Analyze Quote

```http
POST /api/quotes/:id/analyze
```

Workflow:

1. Find the quote
2. Call the FastAPI `/analyze` endpoint
3. Save or update the analysis in PostgreSQL
4. Return the analysis result

---

# Validation

The API validates:

* Customer is required
* Project is required
* Estimated value must be positive
* Status must be valid
* Pagination parameters
* Search query

---

# Error Handling

The application handles:

* Invalid request (400)
* Quote not found (404)
* FastAPI unavailable (502)
* Internal server/database errors (500)

---

# Environment Variables

Create a `.env` file in the project root.

```env
DATABASE_URL=your_postgresql_connection_string
FASTAPI_URL=http://localhost:8000
PORT=3000
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd quote-management-api
```

Install dependencies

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

Start the development server

```bash
npm run dev
```

Build the project

```bash
npm run build
```

---

# FastAPI Integration

The backend communicates with the FastAPI service using Axios.

Request sent to FastAPI:

```json
{
  "quote_id": "<quote-id>"
}
```

Expected response:

```json
{
  "risk": "Medium",
  "confidence": 91,
  "missingItems": [
    "Structural drawings",
    "Load requirements"
  ]
}
```

The analysis is then stored in the `AnalysisResult` table using Prisma.

---

# Bonus Features Implemented

* Pagination
* Search

---

# Future Improvements

* Logging middleware
* Request ID middleware
* Swagger/OpenAPI documentation
* Docker support
* Unit tests
* Authentication & Authorization

---

# Author

**Shubham Hemant Redkar**

Internship Assignment
