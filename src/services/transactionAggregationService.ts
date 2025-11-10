import { Transaction, TransactionFilter, PaginationParams, PaginatedResponse } from '@/types';
import { BankAService, BankBService, BankCService } from './bankServices';
import logger from '@/utils/logger';

export class TransactionAggregationService {
  private bankServices: Array<BankAService | BankBService | BankCService>;

  constructor() {
    this.bankServices = [
      new BankAService(),
      new BankBService(),
      new BankCService(),
    ];
  }

  async aggregateTransactions(
    customerId: string,
    filters: TransactionFilter,
    pagination: PaginationParams
  ): Promise<PaginatedResponse<Transaction>> {
    logger.info('Starting transaction aggregation', { customerId, filters, pagination });

    try {
      // Fetch transactions from all banking systems in parallel
      const transactionPromises = this.bankServices.map(service =>
        service.fetchTransactions(customerId, filters.startDate, filters.endDate)
      );

      const bankTransactions = await Promise.all(transactionPromises);
      
      // Flatten and combine all transactions
      let allTransactions: Transaction[] = bankTransactions.flat();

      // Apply filters
      allTransactions = this.applyFilters(allTransactions, filters);

      // Sort by date (newest first)
      allTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      // Apply pagination
      const paginatedResult = this.applyPagination(allTransactions, pagination);

      logger.info('Transaction aggregation completed', {
        totalTransactions: allTransactions.length,
        returnedTransactions: paginatedResult.data.length,
        pagination: paginatedResult.pagination,
      });

      return paginatedResult;
    } catch (error) {
      logger.error('Transaction aggregation failed', { error, customerId, filters });
      throw new Error('Failed to aggregate transactions');
    }
  }

  private applyFilters(transactions: Transaction[], filters: TransactionFilter): Transaction[] {
    return transactions.filter(transaction => {
      // Category filter
      if (filters.category && transaction.category !== filters.category) {
        return false;
      }

      // Type filter
      if (filters.type && transaction.type !== filters.type) {
        return false;
      }

      // Status filter
      if (filters.status && transaction.status !== filters.status) {
        return false;
      }

      // Amount range filter
      if (filters.minAmount !== undefined && transaction.amount < filters.minAmount) {
        return false;
      }

      if (filters.maxAmount !== undefined && transaction.amount > filters.maxAmount) {
        return false;
      }

      // Bank systems filter
      if (filters.bankSystems && filters.bankSystems.length > 0) {
        return filters.bankSystems.includes(transaction.bankSystem);
      }

      return true;
    });
  }

  private applyPagination(
    transactions: Transaction[],
    pagination: PaginationParams
  ): PaginatedResponse<Transaction> {
    const { page, limit } = pagination;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedData = transactions.slice(startIndex, endIndex);
    const total = transactions.length;
    const totalPages = Math.ceil(total / limit);

    return {
      data: paginatedData,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async getTransactionById(transactionId: string, customerId: string): Promise<Transaction | null> {
    logger.info('Fetching transaction by ID', { transactionId, customerId });

    try {
      // In a real-world scenario, we would query specific banking systems
      // For this mock implementation, we'll aggregate and search
      const filters: TransactionFilter = { customerId };
      const pagination: PaginationParams = { page: 1, limit: 1000 }; // Large limit to get all

      const result = await this.aggregateTransactions(customerId, filters, pagination);
      const transaction = result.data.find(t => t.id === transactionId);

      if (!transaction) {
        logger.warn('Transaction not found', { transactionId, customerId });
        return null;
      }

      return transaction;
    } catch (error) {
      logger.error('Failed to fetch transaction by ID', { error, transactionId, customerId });
      throw new Error('Failed to fetch transaction');
    }
  }
}