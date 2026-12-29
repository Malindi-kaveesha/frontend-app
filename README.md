# FreightFlow — Frontend Application (`frontend-app`)

Standalone React + Vite web application consuming **all backend microservices strictly through the Spring Cloud API Gateway**.

## Student Information

| Field | Value |
| :--- | :--- |
| **Student Name** | `R.M.M.K Rathnayaka` |
| **Google Classroom Name** | `GDSE73` |
| **Student Number** | `241731055` |
| **Student Email** | `rathnayakamalindi7@gmail.com` |
| **Cloud Project / Account ID** | `e0579be9-82be-4afb-a97d-f737c53ac7d0` |
| **GitHub Username** | `Malindi-kaveesha` |
| **Live Public URL** | `[https://<your-app>.azurestaticapps.net]` |

## Project Description

Frontend web application for **FreightFlow**, built for **ITS2130 - Enterprise Cloud Architecture (HDSE 73/74)** at IJSE. Covers all 8 modules:
1. User Management (Login, Register, Roles)
2. Report Management (KPIs & revenue/status charts)
3. Shipment Management
4. Booking Management
5. Container Management
6. Rate Management
7. Document Management (Upload/Download/Delete PDFs via S3 + MongoDB)
8. Customer Management

Every API request routes exclusively through `VITE_API_BASE_URL` (the **API Gateway** — never directly to `:8081`, `:8082`, or `:8083`).

## Technology Stack

- React 19, Vite 6, Axios, Lucide Icons
- Hosting (**PaaS / Serverless**): **Azure Static Web Apps** (`public/staticwebapp.config.json` + `.github/workflows/azure-static-web-apps.yml`)

## Setup / Getting Started

```bash
cp .env.example .env   # Set VITE_API_BASE_URL=http://localhost:8080 (or your public API Gateway URL)
npm install
npm run dev            # Local development (includes Demo Mode option)
npm run build          # Production static bundle in dist/
```

> **GitHub About Section:** Add a clear short description **AND** paste your **live public deployed URL** in this repository's GitHub **About** section (mandatory per Section 11).
