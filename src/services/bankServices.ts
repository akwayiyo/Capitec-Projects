import { Transaction, TransactionCategory, TransactionType, TransactionStatus } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import logger from '@/utils/logger';

export abstract class BaseBankService {
  protected bankName: string;

  constructor(bankName: string) {
    this.bankName = bankName;
  }

  abstract fetchTransactions(customerId: string, startDate?: string, endDate?: string): Promise<Transaction[]>;

  protected generateMockTransaction(customerId: string, overrides?: Partial<Transaction>): Transaction {
    const categories = Object.values(TransactionCategory);
    const types = Object.values(TransactionType);
    const statuses = Object.values(TransactionStatus);

    const baseTransaction: Transaction = {
      id: uuidv4(),
      customerId,
      amount: Math.round((Math.random() * 2000 + 10) * 100) / 100,
      currency: 'ZAR',
      description: this.generateDescription(),
      category: categories[Math.floor(Math.random() * categories.length)],
      date: this.generateRandomDate(),
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      bankSystem: this.bankName,
      metadata: {
        branch: this.generateBranchCode(),
        channel: this.generateChannel(),
      },
    };

    return { ...baseTransaction, ...overrides };
  }

  private generateDescription(): string {
    const descriptions = [
      'ATM Withdrawal',
      'Online Purchase',
      'Grocery Store',
      'Fuel Payment',
      'Restaurant Bill',
      'Subscription Payment',
      'Salary Deposit',
      'Transfer to Savings',
      'Medical Payment',
      'Utility Bill',
      'Insurance Premium',
      'Investment Contribution',
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
  }

  private generateRandomDate(): string {
    const start = new Date();
    start.setDate(start.getDate() - 90); // 90 days ago
    const end = new Date();
    
    const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return randomDate.toISOString();
  }

  private generateBranchCode(): string {
    return `${this.bankName.toUpperCase()}-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`;
  }

  private generateChannel(): string {
    const channels = ['ATM', 'Online', 'Mobile', 'Branch', 'POS'];
    return channels[Math.floor(Math.random() * channels.length)];
  }
}

export class BankAService extends BaseBankService {
  constructor() {
    super('BankA');
  }

  async fetchTransactions(customerId: string, startDate?: string, endDate?: string): Promise<Transaction[]> {
    logger.info(`Fetching transactions from ${this.bankName}`, { customerId, startDate, endDate });
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 100));
    
    const transactionCount = Math.floor(Math.random() * 20) + 5;
    const transactions: Transaction[] = [];
    
    for (let i = 0; i < transactionCount; i++) {
      transactions.push(this.generateMockTransaction(customerId));
    }
    
    return this.filterByDateRange(transactions, startDate, endDate);
  }

  private filterByDateRange(transactions: Transaction[], startDate?: string, endDate?: string): Transaction[] {
    if (!startDate && !endDate) return transactions;
    
    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      const start = startDate ? new Date(startDate) : new Date('1900-01-01');
      const end = endDate ? new Date(endDate) : new Date('2100-12-31');
      
      return transactionDate >= start && transactionDate <= end;
    });
  }
}

export class BankBService extends BaseBankService {
  constructor() {
    super('BankB');
  }

  async fetchTransactions(customerId: string, startDate?: string, endDate?: string): Promise<Transaction[]> {
    logger.info(`Fetching transactions from ${this.bankName}`, { customerId, startDate, endDate });
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 700 + 200));
    
    const transactionCount = Math.floor(Math.random() * 15) + 3;
    const transactions: Transaction[] = [];
    
    for (let i = 0; i < transactionCount; i++) {
      transactions.push(this.generateMockTransaction(customerId, {
        // BankB tends to have higher amounts
        amount: Math.round((Math.random() * 5000 + 50) * 100) / 100,
      }));
    }
    
    return this.filterByDateRange(transactions, startDate, endDate);
  }

  private filterByDateRange(transactions: Transaction[], startDate?: string, endDate?: string): Transaction[] {
    if (!startDate && !endDate) return transactions;
    
    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      const start = startDate ? new Date(startDate) : new Date('1900-01-01');
      const end = endDate ? new Date(endDate) : new Date('2100-12-31');
      
      return transactionDate >= start && transactionDate <= end;
    });
  }
}

export class BankCService extends BaseBankService {
  constructor() {
    super('BankC');
  }

  async fetchTransactions(customerId: string, startDate?: string, endDate?: string): Promise<Transaction[]> {
    logger.info(`Fetching transactions from ${this.bankName}`, { customerId, startDate, endDate });
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 400 + 150));
    
    const transactionCount = Math.floor(Math.random() * 25) + 8;
    const transactions: Transaction[] = [];
    
    for (let i = 0; i < transactionCount; i++) {
      transactions.push(this.generateMockTransaction(customerId, {
        // BankC has more diverse transaction types
        currency: Math.random() > 0.8 ? 'USD' : 'ZAR',
      }));
    }
    
    return this.filterByDateRange(transactions, startDate, endDate);
  }

  private filterByDateRange(transactions: Transaction[], startDate?: string, endDate?: string): Transaction[] {
    if (!startDate && !endDate) return transactions;
    
    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      const start = startDate ? new Date(startDate) : new Date('1900-01-01');
      const end = endDate ? new Date(endDate) : new Date('2100-12-31');
      
      return transactionDate >= start && transactionDate <= end;
    });
  }
}