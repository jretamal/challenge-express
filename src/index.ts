import express from 'express';
import cors from 'cors';
import elementRoutes from './routes/element.routes';
import { notFoundHandler, errorHandler } from './middleware/error.middleware';

const app = express();
const PORT = 3000;

// Enable CORS specifically for the Angular 19 frontend
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET'],
  allowedHeaders: ['Content-Type'],
  credentials: true
}));

// Body parsing middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/v1', elementRoutes);

// Error Handling Middleware for non-existent routes
app.use(notFoundHandler);

// Global Error Handler Middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Endpoint available at http://localhost:${PORT}/api/v1/elements`);
});
