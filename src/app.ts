import express, { Request, Response, NextFunction } from 'express';
import contentRoutes from './routes/contentRoutes';
import { ApiResponse } from './models/schemas';

const app = express();

// Middleware
app.use(express.json());

// CORS (permisivo, pensado para desarrollo y la herramienta tools/api-tester.html)
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// Set Content-Type header for all responses
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.type('application/json');
  next();
});

// Routes
app.use('/api', contentRoutes);

// 404 handler for undefined routes
app.use((_req: Request, res: Response) => {
  res.type('application/json').status(404).json({
    success: false,
    error: 'Endpoint not found'
  } as ApiResponse<never>);
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.type('application/json').status(500).json({
    success: false,
    error: 'Internal server error'
  } as ApiResponse<never>);
});

export default app;
