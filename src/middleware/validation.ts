import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import logger from '@/utils/logger';

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      logger.warn('Validation failed:', { error: error.details, body: req.body });
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.details.map(detail => detail.message),
        timestamp: new Date().toISOString(),
      });
      return;
    }
    
    next();
  };
};

export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.query);
    
    if (error) {
      logger.warn('Query validation failed:', { error: error.details, query: req.query });
      res.status(400).json({
        success: false,
        error: 'Query validation failed',
        details: error.details.map(detail => detail.message),
        timestamp: new Date().toISOString(),
      });
      return;
    }
    
    next();
  };
};