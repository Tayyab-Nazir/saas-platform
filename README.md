# Business-First SaaS Platform

A comprehensive NestJS-based SaaS platform implementing all critical requirements from the Business-First SaaS Architecture analysis.

## 🚀 Features

### Core Architecture
- ✅ **Multi-Tenancy**: Shared database with tenant isolation
- ✅ **API Versioning**: Built-in API versioning support
- ✅ **Security**: JWT authentication, RBAC, encryption support
- ✅ **Audit Trails**: Comprehensive audit logging

### Revenue & Billing
- ✅ **Subscription Management**: Full subscription lifecycle
- ✅ **Usage-Based Billing**: Track and bill for usage
- ✅ **Revenue Metrics**: MRR, ARR, NRR, LTV calculations
- ✅ **Pricing Plans**: Flexible tiered pricing
- ✅ **Invoicing**: Automated invoice generation

### Data & Compliance
- ✅ **Data Portability**: Export data in JSON, CSV, SQL formats
- ✅ **GDPR/CCPA Compliance**: Data deletion workflows
- ✅ **Data Retention**: Configurable retention policies
- ✅ **Regional Storage**: Support for regional data storage

### Observability & Resilience
- ✅ **SLA Tracking**: Monitor uptime and SLA metrics
- ✅ **Cost Tracking**: Tenant-level cost allocation
- ✅ **Monitoring**: Built-in observability metrics
- ✅ **Error Handling**: Comprehensive exception handling

### Developer Experience
- ✅ **Webhooks**: Event-driven webhook system
- ✅ **API Documentation**: Swagger/OpenAPI documentation
- ✅ **Developer Portal**: Ready for SDK generation

### User Experience
- ✅ **Onboarding**: Automated onboarding workflows
- ✅ **Self-Service**: User management APIs
- ✅ **Multi-User Support**: Team collaboration features

## 📦 Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your configuration
# - Database credentials
# - JWT secret
# - Stripe keys (if using)
# - Redis URL (if using)

# Run database migrations (TypeORM will auto-sync in development)
npm run start:dev
```

## 🗄️ Database Setup

The application uses PostgreSQL. Make sure you have PostgreSQL running:

```bash
# Using Docker
docker run -d \
  --name saas-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=saas_platform \
  -p 5432:5432 \
  postgres:15
```

## 🔧 Configuration

Key environment variables:

- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`: Database configuration
- `JWT_SECRET`: Secret key for JWT tokens
- `ENCRYPTION_KEY`: 32-character encryption key
- `STRIPE_SECRET_KEY`: Stripe API key for payments
- `REDIS_URL`: Redis connection URL (optional)
- `SLA_TARGET`: SLA target percentage (default: 99.9)

## 📚 API Documentation

Once the application is running, visit:
- Swagger UI: http://localhost:3000/api/docs
- API Base: http://localhost:3000/v1

## 🏗️ Architecture

### Module Structure

```
src/
├── tenants/          # Multi-tenancy management
├── users/            # User management
├── auth/             # Authentication & authorization
├── billing/          # Subscriptions, invoices, usage
├── revenue/          # Revenue metrics (MRR, ARR, NRR, LTV)
├── webhooks/         # Webhook infrastructure
├── data-portability/ # Data export & GDPR compliance
├── cost-tracking/    # Cost allocation per tenant
├── observability/    # SLA metrics & monitoring
├── onboarding/       # User onboarding flows
├── audit/            # Audit logging
└── common/           # Shared utilities, guards, decorators
```

### Key Design Decisions

1. **Multi-Tenancy**: Shared database with `tenantId` in all tenant-scoped entities
2. **API Versioning**: Header-based and path-based versioning support
3. **Security**: JWT-based authentication with tenant context
4. **Event-Driven**: Event emitter for async operations (webhooks, exports)
5. **TypeORM**: Database ORM with automatic migrations in development

## 🔐 Security Features

- JWT authentication
- Password hashing with bcrypt
- Tenant isolation guards
- RBAC (Role-Based Access Control)
- Audit trails for all operations
- Encryption support (ready for implementation)

## 📊 Revenue Metrics

The platform tracks:
- **MRR**: Monthly Recurring Revenue
- **ARR**: Annual Recurring Revenue
- **NRR**: Net Revenue Retention
- **LTV**: Customer Lifetime Value
- **CAC**: Customer Acquisition Cost (ready for implementation)

## 🚦 Usage Examples

### Create a Tenant
```bash
POST /v1/tenants
{
  "name": "Acme Corp",
  "subdomain": "acme",
  "tenancyModel": "shared"
}
```

### Create a User
```bash
POST /v1/users
{
  "email": "user@acme.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe",
  "tenantId": "<tenant-id>",
  "role": "admin"
}
```

### Login
```bash
POST /v1/auth/login
{
  "email": "user@acme.com",
  "password": "securepassword",
  "tenantId": "<tenant-id>"
}
```

### Create Subscription
```bash
POST /v1/billing/subscriptions
Authorization: Bearer <token>
{
  "planId": "<plan-id>"
}
```

### Request Data Export
```bash
POST /v1/data-portability/export
Authorization: Bearer <token>
{
  "format": "json",
  "includedData": ["users", "subscriptions", "invoices"]
}
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📈 Roadmap

### Immediate (P0)
- [x] Multi-tenancy architecture
- [x] Revenue metrics tracking
- [x] Data export capabilities
- [x] Basic SLA tracking
- [ ] Disaster recovery procedures
- [ ] Multi-region deployment

### Short-term (P1)
- [ ] Advanced webhook retry logic
- [ ] Cost optimization algorithms
- [ ] Developer portal MVP
- [ ] SDK generation
- [ ] Advanced analytics dashboard

### Long-term (P2)
- [ ] Marketplace/extensibility platform
- [ ] Advanced ML-based churn prediction
- [ ] Multi-currency support
- [ ] Advanced reporting

## 🤝 Contributing

This is a comprehensive SaaS platform template. Feel free to:
1. Fork the repository
2. Create feature branches
3. Submit pull requests

## 📄 License

This project is provided as-is for educational and commercial use.

## 🙏 Acknowledgments

Built based on the Business-First SaaS Architecture analysis, incorporating best practices for:
- Multi-tenancy
- Revenue operations
- Data compliance
- Developer experience
- Operational excellence
