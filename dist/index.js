"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const element_routes_1 = __importDefault(require("./routes/element.routes"));
const error_middleware_1 = require("./middleware/error.middleware");
const app = (0, express_1.default)();
const PORT = 3000;
// Enable CORS specifically for the Angular 19 frontend
app.use((0, cors_1.default)({
    origin: 'http://localhost:4200',
    methods: ['GET'],
    allowedHeaders: ['Content-Type'],
    credentials: true
}));
// Body parsing middlewares
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// API Routes
app.use('/api/v1', element_routes_1.default);
// Error Handling Middleware for non-existent routes
app.use(error_middleware_1.notFoundHandler);
// Global Error Handler Middleware
app.use(error_middleware_1.errorHandler);
// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Endpoint available at http://localhost:${PORT}/api/v1/elements`);
});
