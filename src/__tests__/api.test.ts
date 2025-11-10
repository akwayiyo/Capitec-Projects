import request from 'supertest';
import app from '../index';

describe('Health Check', () => {
  it('should return 200 OK', async () => {
    const response = await request(app)
      .get('/api/v1/health')
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body.data).toHaveProperty('status', 'healthy');
  });
});

describe('Authentication', () => {
  it('should login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({
        username: 'admin',
        password: 'password'
      })
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body.data).toHaveProperty('token');
    expect(response.body.data.user).toHaveProperty('username', 'admin');
  });

  it('should reject invalid credentials', async () => {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({
        username: 'admin',
        password: 'wrongpassword'
      })
      .expect(401);

    expect(response.body).toHaveProperty('success', false);
    expect(response.body).toHaveProperty('error', 'Invalid credentials');
  });
});

describe('Transactions', () => {
  let authToken: string;

  beforeAll(async () => {
    const loginResponse = await request(app)
      .post('/api/v1/auth/login')
      .send({
        username: 'admin',
        password: 'password'
      });
    
    authToken = loginResponse.body.data.token;
  });

  it('should get transactions when authenticated', async () => {
    const response = await request(app)
      .get('/api/v1/transactions')
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body.data).toHaveProperty('data');
    expect(response.body.data).toHaveProperty('pagination');
    expect(Array.isArray(response.body.data.data)).toBe(true);
  });

  it('should reject unauthenticated requests', async () => {
    const response = await request(app)
      .get('/api/v1/transactions')
      .expect(401);

    expect(response.body).toHaveProperty('success', false);
    expect(response.body).toHaveProperty('error', 'Access token required');
  });

  it('should filter transactions by category', async () => {
    const response = await request(app)
      .get('/api/v1/transactions?category=groceries')
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    // All returned transactions should have category 'groceries'
    if (response.body.data.data.length > 0) {
      response.body.data.data.forEach((transaction: any) => {
        expect(transaction.category).toBe('groceries');
      });
    }
  });

  it('should get transaction summary', async () => {
    const response = await request(app)
      .get('/api/v1/transactions/summary')
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body.data).toHaveProperty('totalTransactions');
    expect(response.body.data).toHaveProperty('totalCredits');
    expect(response.body.data).toHaveProperty('totalDebits');
    expect(response.body.data).toHaveProperty('categoryBreakdown');
    expect(response.body.data).toHaveProperty('bankSystemBreakdown');
  });
});