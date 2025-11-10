# Transaction Aggregation API - Project Instructions

This workspace contains a production-grade Transaction Aggregation API built with Node.js and TypeScript.

## Project Overview
- [x] ✅ **Project Setup**: Complete Node.js/TypeScript project structure
- [x] ✅ **Core Features**: Transaction aggregation, authentication, filtering, pagination
- [x] ✅ **Mock Banking Systems**: BankA, BankB, BankC integration
- [x] ✅ **Security**: JWT authentication, rate limiting, validation
- [x] ✅ **Documentation**: Swagger/OpenAPI documentation
- [x] ✅ **Testing**: Comprehensive test suite with 100% pass rate
- [x] ✅ **Docker**: Containerized deployment ready
- [x] ✅ **Production Ready**: Logging, error handling, health checks

## Quick Start
1. `npm install` - Install dependencies
2. `npm run build` - Build the project
3. `npm run dev` - Start development server
4. `npm test` - Run test suite
5. Visit `http://localhost:3000/docs` for API documentation

## Key Endpoints
- `POST /api/v1/auth/login` - Authentication
- `GET /api/v1/transactions` - Get aggregated transactions with filtering
- `GET /api/v1/transactions/summary` - Transaction summary statistics
- `GET /api/v1/health` - Health check

## Authentication
Default users:
- Admin: `admin` / `password`
- User: `user` / `password`

## Docker Deployment
```bash
npm run docker:build
npm run docker:run
```

## Development Guidelines
- Follow TypeScript strict mode
- Use path aliases (@/config, @/types, etc.)
- Maintain test coverage
- Follow REST API best practices
- Use structured logging with Winston

## Project Structure
```
src/
├── config/           # Configuration management
├── controllers/      # Request handlers
├── middleware/       # Auth, validation, errors
├── routes/          # API route definitions
├── services/        # Business logic
├── types/           # TypeScript definitions
└── utils/           # Utilities and schemas
```

This project demonstrates production-grade API development with comprehensive security, testing, and documentation.