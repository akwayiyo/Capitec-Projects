import { Request, Response } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { config } from '@/config';
import { UserRole, ApiResponse } from '@/types';
import logger from '@/utils/logger';

// Mock user database (in production, this would be a real database)
const mockUsers = [
  {
    id: '1',
    username: 'admin',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: 'password'
    role: UserRole.ADMIN,
  },
  {
    id: '2',
    username: 'user',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: 'password'
    role: UserRole.USER,
  },
];

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string;
    role: UserRole;
  };
}

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password }: LoginRequest = req.body;

    logger.info('Login attempt', { username });

    // Find user
    const user = mockUsers.find(u => u.username === username);
    if (!user) {
      logger.warn('Login failed - user not found', { username });
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      logger.warn('Login failed - invalid password', { username });
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    // Generate JWT token
    const payload = {
      userId: user.id,
      username: user.username,
      role: user.role,
    };
    
    const token = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn,
    } as any);

    logger.info('Login successful', { username, userId: user.id });

    const response: ApiResponse<LoginResponse> = {
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      },
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(response);
  } catch (error) {
    logger.error('Login error', { error, body: req.body });
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as ApiResponse);
  }
};

export const validateToken = (req: Request, res: Response): void => {
  // If we reach this point, the token is valid (middleware already verified it)
  const response: ApiResponse = {
    success: true,
    message: 'Token is valid',
    data: req.user,
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(response);
};