# Tessux Digital Full-Stack Platform Documentation

## 1. Domain & Application Architecture
This repository organizes the public website separately in `frontend/` and combines the administration portal and ASP.NET Core Web API inside `backend/`:

| Application | Directory | Production Domain | Local Dev Port |
|---|---|---|---|
| **Main Public Website** | `frontend/` | `https://tessuxdigital.com` | `http://localhost:5173` |
| **Private Admin Dashboard** | `backend/admin-dashboard/` | `https://dashboard.tessuxdigital.app` | `http://localhost:5174` |
| **ASP.NET Core Web API** | `backend/api/` | `https://api.tessuxdigital.com` | `http://localhost:5050` |
| **SQL Server Schema** | `database/schema.sql` | Private VNet / Managed SQL Server | Local SQLite dev fallback |

> **Environment Toolchain Note:**  
> This machine has **.NET 8.0.426 SDK** installed (not .NET 10) and no local SQL Server instance running (`SqlLocalDB`/SQL Server Express not installed). Therefore:
> - `backend/api/TessuxDigital.Api.csproj` targets `net8.0` so it compiles and tests locally today. On a host with `.NET 10 LTS`, update `<TargetFramework>net10.0</TargetFramework>` and package versions to `10.0.*`.
> - `backend/api/appsettings.json` defaults to `DatabaseProvider: "SqlServer"` using `SQLSERVER_CONNECTION_STRING`. `appsettings.Development.json` uses `DatabaseProvider: "Sqlite"` for zero-dependency local testing, while `database/schema.sql` provides the complete SQL Server DDL for all 15 tables.

---

## 2. Security & Authentication Architecture
- **ASP.NET Core Identity**: Password hashing (PBKDF2), lockout after 5 failed attempts, strict complexity rules.
- **JWT + HttpOnly Refresh Token Rotation**:
  - Short-lived JWT access tokens (`15 min` prod) held strictly in React **in-memory** state (`backend/admin-dashboard/src/services/api.js`) — never stored in `localStorage` or `sessionStorage`.
  - 64-byte cryptographic refresh tokens hashed via SHA-256 in SQL Server (`RefreshTokens`), issued inside `HttpOnly`, `SameSite=Lax`, `Secure` cookies scoped to `/api/auth`, with automatic reuse detection & revocation.
- **Role-Based Access Control (RBAC)**:
  - `Admin`: Full access including User & Role Management, Website Settings, Audit Logs, and destructive deletes.
  - `Staff`: Content, Projects, Services, Clients, Enquiries, Testimonials, Media, and Profile updates.
- **Rate Limiting & Headers**: Fixed-window rate limiters on `/api/auth/*` and `/api/public/*`, strict CORS allowlist (`https://tessuxdigital.com`, `https://dashboard.tessuxdigital.app`), security response headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`), and magic-byte validation on image uploads (`<= 5 MB`).

---

## 3. Running Locally (All 3 Apps)

1. **Start Backend API (`http://localhost:5050`)**:
   ```powershell
   cd backend/api
   dotnet run --urls http://localhost:5050
   ```
   - Swagger UI: `http://localhost:5050/swagger`
   - Default Dev Admin: `admin@tessuxdigital.com` / `TessuxAdmin@2026!`
   - Default Dev Staff: `staff@tessuxdigital.com` / `TessuxStaff@2026!`

2. **Start Main Website (`http://localhost:5173`)**:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

3. **Start Admin Dashboard (`http://localhost:5174`)**:
   ```powershell
   cd backend/admin-dashboard
   npm install
   npm run dev
   ```

---

## 4. Production Deployment Checklist
1. **Database**: Provision private SQL Server / Azure SQL (no public IP exposure) and execute `database/schema.sql` or `dotnet ef database update`.
2. **Backend (`api.tessuxdigital.com`)**:
   - Deploy `backend/api` with environment variables: `ASPNETCORE_ENVIRONMENT=Production`, `DatabaseProvider=SqlServer`, `SQLSERVER_CONNECTION_STRING=...`, `JWT_SECRET_KEY=<64+ char random secret>`, `SeedAdmin__Email`, `SeedAdmin__Password`.
   - Terminate TLS/HTTPS via reverse proxy (Nginx/Caddy/IIS/Azure App Service).
3. **Frontends**:
   - Build `frontend/` (`npm run build`) with `VITE_API_URL=https://api.tessuxdigital.com` → deploy `dist/` to `https://tessuxdigital.com` (configure SPA fallback `/* -> /index.html`).
   - Build `backend/admin-dashboard/` (`npm run build`) with `VITE_API_URL=https://api.tessuxdigital.com` → deploy `dist/` to `https://dashboard.tessuxdigital.app` (configure SPA fallback `/* -> /index.html`).
4. **DNS**:
   - `A / CNAME` `tessuxdigital.com` → Main Website host
   - `CNAME` `dashboard.tessuxdigital.app` → Admin Dashboard host
   - `A / CNAME` `api.tessuxdigital.com` → ASP.NET Core API host
