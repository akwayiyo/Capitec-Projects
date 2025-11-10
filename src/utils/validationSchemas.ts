import Joi from 'joi';
import { TransactionCategory, TransactionType, TransactionStatus } from '@/types';

export const loginSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().min(6).required(),
});

export const transactionQuerySchema = Joi.object({
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')).optional(),
  category: Joi.string().valid(...Object.values(TransactionCategory)).optional(),
  type: Joi.string().valid(...Object.values(TransactionType)).optional(),
  status: Joi.string().valid(...Object.values(TransactionStatus)).optional(),
  minAmount: Joi.number().min(0).optional(),
  maxAmount: Joi.number().min(Joi.ref('minAmount')).optional(),
  bankSystems: Joi.alternatives().try(
    Joi.string(),
    Joi.array().items(Joi.string())
  ).optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});

export const transactionIdSchema = Joi.object({
  id: Joi.string().uuid().required(),
});

export const summaryQuerySchema = Joi.object({
  startDate: Joi.date().iso().optional(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')).optional(),
});