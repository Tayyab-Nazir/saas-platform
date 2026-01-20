# Quick Start Guide

## Prerequisites

- Node.js 20+ 
- PostgreSQL 15+
- Redis (optional, for queues)
- npm or yarn

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

Using Docker Compose (recommended):
```bash
docker-compose up -d postgres
```

Or manually:
```bash
# Create database
createdb saas_platform

# Or using psql
psql -U postgres -c "CREATE DATABASE saas_platform;"
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and set:
- Database credentials
- JWT_SECRET (generate a strong random string)
- ENCRYPTION_KEY (32 characters)
- Other optional settings

### 4. Start the Application

```bash
# Development mode (with hot-reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will be available at:
- API: http://localhost:3000/v1
- Swagger Docs: http://localhost:3000/api/docs

## First Steps

### 1. Create a Tenant

```bash
curl -X POST http://localhost:3000/v1/tenants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Acme Corporation",
    "subdomain": "acme",
    "tenancyModel": "shared"
  }'
```

Save the `id` from the response.

### 2. Create a User

```bash
curl -X POST http://localhost:3000/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@acme.com",
    "password": "SecurePassword123!",
    "firstName": "John",
    "lastName": "Doe",
    "tenantId": "<tenant-id-from-step-1>",
    "role": "admin"
  }'
```

### 3. Login

```bash
curl -X POST http://localhost:3000/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@acme.com",
    "password": "SecurePassword123!",
    "tenantId": "<tenant-id>"
  }'
```

Save the `access_token` from the response.

### 4. Use the API

All subsequent requests need the tenant ID and auth token:

```bash
# Get current user
curl http://localhost:3000/v1/users \
  -H "Authorization: Bearer <access-token>" \
  -H "x-tenant-id: <tenant-id>"

# Create subscription
curl -X POST http://localhost:3000/v1/billing/subscriptions \
  -H "Authorization: Bearer <access-token>" \
  -H "x-tenant-id: <tenant-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "<plan-id>"
  }'
```

## Testing the Features

### Revenue Metrics

```bash
# Calculate MRR
curl http://localhost:3000/v1/revenue/mrr?period=2024-01 \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>"

# Calculate ARR
curl http://localhost:3000/v1/revenue/arr?period=2024-01 \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>"
```

### Data Export

```bash
# Request data export
curl -X POST http://localhost:3000/v1/data-portability/export \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "format": "json",
    "includedData": ["users", "subscriptions"]
  }'

# Check export status
curl http://localhost:3000/v1/data-portability/export/<export-id> \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>"
```

### Webhooks

```bash
# Create webhook
curl -X POST http://localhost:3000/v1/webhooks \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://your-app.com/webhooks",
    "events": ["user.created", "subscription.updated"]
  }'
```

### Onboarding

```bash
# Initialize onboarding
curl -X POST http://localhost:3000/v1/onboarding/initialize \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>"

# Get onboarding progress
curl http://localhost:3000/v1/onboarding/progress \
  -H "Authorization: Bearer <token>" \
  -H "x-tenant-id: <tenant-id>"
```

## Common Issues

### Database Connection Error

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -U postgres -l`

### Port Already in Use

Change the port in `.env`:
```
PORT=3001
```

### TypeORM Synchronization

In development, TypeORM auto-syncs the schema. In production, use migrations:
```bash
npm run typeorm migration:generate -- -n InitialMigration
npm run typeorm migration:run
```

## Next Steps

1. Review the [ARCHITECTURE.md](./ARCHITECTURE.md) for design decisions
2. Check [README.md](./README.md) for full feature list
3. Customize pricing plans in the database
4. Set up monitoring and alerts
5. Configure production environment variables
6. Set up CI/CD pipeline

## Production Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Set NODE_ENV=production
- [ ] Disable TypeORM synchronize (use migrations)
- [ ] Set up database backups
- [ ] Configure SSL/TLS
- [ ] Set up monitoring (Sentry, etc.)
- [ ] Configure rate limiting
- [ ] Set up log aggregation
- [ ] Review security settings
- [ ] Set up disaster recovery procedures
