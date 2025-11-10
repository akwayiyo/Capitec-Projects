# Transaction Aggregation API

A production-grade REST API that aggregates customer transaction data from multiple mock banking systems, providing a unified interface for transaction retrieval, filtering, and analysis.

## 🎯 Project Overview

This API solution addresses the challenge of consolidating transaction data from different banking systems into a single, consistent interface. It provides secure access to aggregated transaction data with comprehensive filtering, pagination, and authentication capabilities.

### Key Features

- **Multi-Banking System Integration**: Aggregates data from multiple mock banking systems (BankA, BankB, BankC)
- **JWT Authentication**: Secure token-based authentication system
- **Advanced Filtering**: Filter transactions by date range, category, type, status, amount, and banking system
- **Pagination Support**: Efficient pagination with configurable page sizes
- **Consistent JSON Schema**: Standardized response format across all endpoints
- **Production-Ready**: Includes logging, error handling, rate limiting, and security headers
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Docker Support**: Containerized deployment with health checks
- **TypeScript**: Full type safety and enhanced development experience

## 🏗️ Architecture

```
src/
├── config/           # Configuration management
├── controllers/      # Request handlers and business logic
├── middleware/       # Authentication, validation, error handling
├── routes/          # API route definitions
├── services/        # Business logic and external integrations
├── types/           # TypeScript type definitions
└── utils/           # Utility functions and validation schemas
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker (optional, for containerized deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd transaction-aggregation-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Build the application**
   ```bash
   npm run build
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

## 📚 API Documentation

Interactive API documentation is available at: `http://localhost:3000/docs`

### Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected endpoints:

1. **Login to get a token:**
   ```bash
   curl -X POST http://localhost:3000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"username": "admin", "password": "password"}'
   ```

2. **Use the token in subsequent requests:**
   ```bash
   curl -X GET http://localhost:3000/api/v1/transactions \
     -H "Authorization: Bearer YOUR_JWT_TOKEN"
   ```

### Default Users

- **Admin User**: `username: admin, password: password`
- **Regular User**: `username: user, password: password`

### Key Endpoints

#### Authentication
- `POST /api/v1/auth/login` - User authentication
- `GET /api/v1/auth/validate` - Token validation

#### Transactions
- `GET /api/v1/transactions` - Get aggregated transactions with filtering
- `GET /api/v1/transactions/{id}` - Get specific transaction by ID
- `GET /api/v1/transactions/summary` - Get transaction summary statistics

#### Health Check
- `GET /api/v1/health` - Service health status

### Example Requests

**Get transactions with filters:**
```bash
curl -X GET "http://localhost:3000/api/v1/transactions?startDate=2024-01-01&category=groceries&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Get transaction summary:**
```bash
curl -X GET "http://localhost:3000/api/v1/transactions/summary?startDate=2024-01-01&endDate=2024-12-31" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🐳 Docker Deployment

### Build and run with Docker

```bash
# Build the Docker image
npm run docker:build

# Run the container
npm run docker:run
```

### Using Docker Compose (recommended)

```bash
# Create docker-compose.yml
cat > docker-compose.yml << EOF
version: '3.8'
services:
  transaction-api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - JWT_SECRET=your-production-jwt-secret
    healthcheck:
      test: ["CMD", "node", "healthcheck.js"]
      interval: 30s
      timeout: 10s
      retries: 3
EOF

# Start the service
docker-compose up -d
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 3000 |
| `JWT_SECRET` | JWT signing secret | fallback-secret |
| `JWT_EXPIRES_IN` | Token expiration time | 24h |
| `LOG_LEVEL` | Logging level | info |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `DEFAULT_PAGE_SIZE` | Default pagination size | 20 |
| `MAX_PAGE_SIZE` | Maximum pagination size | 100 |

### Banking System Configuration

The API integrates with three mock banking systems:
- **BankA**: Generates 5-25 transactions per request
- **BankB**: Generates 3-18 transactions with higher amounts
- **BankC**: Generates 8-33 transactions with diverse currencies

## 📊 API Response Format

All API responses follow a consistent format:

```json
{
  "success": true|false,
  "data": {}, // Response data (when success=true)
  "error": "", // Error message (when success=false)
  "message": "", // Additional message
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Transaction Object Schema

```json
{
  "id": "uuid",
  "customerId": "string",
  "amount": 123.45,
  "currency": "ZAR",
  "description": "Transaction description",
  "category": "groceries|entertainment|transport|...",
  "date": "2024-01-01T00:00:00.000Z",
  "type": "debit|credit",
  "status": "pending|completed|failed|cancelled",
  "bankSystem": "BankA|BankB|BankC",
  "metadata": {
    "branch": "BANKA-001",
    "channel": "ATM|Online|Mobile|Branch|POS"
  }
}
```

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents API abuse
- **Security Headers**: Helmet.js for security headers
- **Input Validation**: Joi schema validation
- **CORS**: Configurable cross-origin resource sharing
- **Request Size Limits**: Prevents large payload attacks

## 📝 Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

### Code Quality

The project includes:
- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting
- **TypeScript**: Type safety and enhanced IDE support
- **Jest**: Testing framework with coverage reports

## 📈 Monitoring and Logging

- **Winston**: Structured logging with multiple transports
- **Morgan**: HTTP request logging
- **Health Checks**: Built-in health check endpoint
- **Error Tracking**: Comprehensive error handling and logging

## 🚀 Production Deployment

### Deployment Checklist

1. **Environment Configuration**
   - Set strong `JWT_SECRET`
   - Configure appropriate `CORS_ORIGIN`
   - Set `NODE_ENV=production`

2. **Security**
   - Use HTTPS in production
   - Configure proper rate limiting
   - Set up monitoring and alerting

3. **Performance**
   - Enable compression
   - Configure appropriate logging levels
   - Monitor resource usage

### Scaling Considerations

- **Horizontal Scaling**: The API is stateless and can be scaled horizontally
- **Load Balancing**: Use a load balancer for multiple instances
- **Caching**: Consider implementing Redis for session management
- **Database**: In production, replace mock services with real database connections

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

For support and questions:
- Create an issue in the repository
- Contact: api-support@capitecbank.co.za

---

**Built with ❤️ for Capitec Bank**