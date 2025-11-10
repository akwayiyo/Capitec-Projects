import { Request, Response } from 'express';
import { TransactionAggregationService } from '@/services/transactionAggregationService';
import { TransactionFilter, PaginationParams, ApiResponse, TransactionCategory, TransactionType, TransactionStatus } from '@/types';
import { config } from '@/config';
import logger from '@/utils/logger';

const transactionService = new TransactionAggregationService();

export const getTransactions = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user } = req;
    if (!user) {
      res.status(401).json({
        success: false,
        error: 'User not authenticated',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    // Extract query parameters
    const {
      startDate,
      endDate,
      category,
      type,
      status,
      minAmount,
      maxAmount,
      bankSystems,
      page = '1',
      limit = config.pagination.defaultPageSize.toString(),
    } = req.query;

    // Build filters
    const filters: TransactionFilter = {
      customerId: user.id,
    };

    if (startDate) filters.startDate = startDate as string;
    if (endDate) filters.endDate = endDate as string;
    if (category) filters.category = category as TransactionCategory;
    if (type) filters.type = type as TransactionType;
    if (status) filters.status = status as TransactionStatus;
    if (minAmount) filters.minAmount = parseFloat(minAmount as string);
    if (maxAmount) filters.maxAmount = parseFloat(maxAmount as string);
    if (bankSystems) {
      filters.bankSystems = Array.isArray(bankSystems) 
        ? bankSystems as string[]
        : [bankSystems as string];
    }

    // Build pagination
    const pageNum = Math.max(1, parseInt(page as string) || 1);
    const limitNum = Math.min(
      config.pagination.maxPageSize,
      Math.max(1, parseInt(limit as string) || config.pagination.defaultPageSize)
    );

    const pagination: PaginationParams = {
      page: pageNum,
      limit: limitNum,
    };

    logger.info('Fetching transactions', { userId: user.id, filters, pagination });

    const result = await transactionService.aggregateTransactions(user.id, filters, pagination);

    const response: ApiResponse = {
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(response);
  } catch (error) {
    logger.error('Error fetching transactions', { error, user: req.user });
    res.status(500).json({
      success: false,
      error: 'Failed to fetch transactions',
      timestamp: new Date().toISOString(),
    } as ApiResponse);
  }
};

export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user } = req;
    const { id } = req.params;

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'User not authenticated',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    if (!id) {
      res.status(400).json({
        success: false,
        error: 'Transaction ID is required',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    logger.info('Fetching transaction by ID', { userId: user.id, transactionId: id });

    const transaction = await transactionService.getTransactionById(id, user.id);

    if (!transaction) {
      res.status(404).json({
        success: false,
        error: 'Transaction not found',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    const response: ApiResponse = {
      success: true,
      data: transaction,
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(response);
  } catch (error) {
    logger.error('Error fetching transaction by ID', { error, user: req.user, transactionId: req.params.id });
    res.status(500).json({
      success: false,
      error: 'Failed to fetch transaction',
      timestamp: new Date().toISOString(),
    } as ApiResponse);
  }
};

export const getTransactionSummary = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user } = req;
    if (!user) {
      res.status(401).json({
        success: false,
        error: 'User not authenticated',
        timestamp: new Date().toISOString(),
      } as ApiResponse);
      return;
    }

    const { startDate, endDate } = req.query;

    const filters: TransactionFilter = {
      customerId: user.id,
    };

    if (startDate) filters.startDate = startDate as string;
    if (endDate) filters.endDate = endDate as string;

    // Get all transactions for summary
    const pagination: PaginationParams = { page: 1, limit: 10000 };
    const result = await transactionService.aggregateTransactions(user.id, filters, pagination);

    // Calculate summary statistics
    const transactions = result.data;
    const totalTransactions = transactions.length;
    const totalCredits = transactions
      .filter(t => t.type === TransactionType.CREDIT)
      .reduce((sum, t) => sum + t.amount, 0);
    const totalDebits = transactions
      .filter(t => t.type === TransactionType.DEBIT)
      .reduce((sum, t) => sum + t.amount, 0);

    const categoryBreakdown = transactions.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

    const bankSystemBreakdown = transactions.reduce((acc, t) => {
      acc[t.bankSystem] = (acc[t.bankSystem] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const summary = {
      totalTransactions,
      totalCredits: Math.round(totalCredits * 100) / 100,
      totalDebits: Math.round(totalDebits * 100) / 100,
      netAmount: Math.round((totalCredits - totalDebits) * 100) / 100,
      categoryBreakdown,
      bankSystemBreakdown,
      period: {
        startDate: filters.startDate,
        endDate: filters.endDate,
      },
    };

    logger.info('Generated transaction summary', { userId: user.id, summary });

    const response: ApiResponse = {
      success: true,
      data: summary,
      timestamp: new Date().toISOString(),
    };

    res.status(200).json(response);
  } catch (error) {
    logger.error('Error generating transaction summary', { error, user: req.user });
    res.status(500).json({
      success: false,
      error: 'Failed to generate transaction summary',
      timestamp: new Date().toISOString(),
    } as ApiResponse);
  }
};