export interface Transaction {
  id: string;
  customerId: string;
  amount: number;
  currency: string;
  description: string;
  category: TransactionCategory;
  date: string;
  type: TransactionType;
  status: TransactionStatus;
  bankSystem: string;
  metadata?: Record<string, unknown>;
}

export enum TransactionCategory {
  GROCERIES = 'groceries',
  ENTERTAINMENT = 'entertainment',
  TRANSPORT = 'transport',
  UTILITIES = 'utilities',
  HEALTHCARE = 'healthcare',
  EDUCATION = 'education',
  SHOPPING = 'shopping',
  DINING = 'dining',
  TRAVEL = 'travel',
  INVESTMENT = 'investment',
  TRANSFER = 'transfer',
  OTHER = 'other',
}

export enum TransactionType {
  DEBIT = 'debit',
  CREDIT = 'credit',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export interface TransactionFilter {
  customerId?: string;
  startDate?: string;
  endDate?: string;
  category?: TransactionCategory;
  type?: TransactionType;
  status?: TransactionStatus;
  minAmount?: number;
  maxAmount?: number;
  bankSystems?: string[];
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface AuthUser {
  id: string;
  username: string;
  role: UserRole;
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export interface JwtPayload {
  userId: string;
  username: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}