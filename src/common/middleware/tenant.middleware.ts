import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    const tenantId = req.headers['x-tenant-id'] as string;
    
    if (tenantId) {
      // In a real implementation, you would fetch tenant from database
      // For now, we'll attach it to the request
      req['tenant'] = { id: tenantId };
    }

    next();
  }
}
