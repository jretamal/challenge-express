"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElementService = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
class ElementService {
    jsonPath;
    constructor() {
        // Resolve relative to this file's compiled location (dist/services/)
        // or fallback to source location
        this.jsonPath = path_1.default.join(__dirname, '../data/elements.json');
    }
    async getAllElements() {
        try {
            try {
                const data = await promises_1.default.readFile(this.jsonPath, 'utf-8');
                return JSON.parse(data);
            }
            catch (err) {
                // Fallback to absolute workspace path in dev environment
                const fallbackPath = path_1.default.join(process.cwd(), 'src/data/elements.json');
                const data = await promises_1.default.readFile(fallbackPath, 'utf-8');
                return JSON.parse(data);
            }
        }
        catch (error) {
            console.error('Error reading elements.json:', error);
            throw new Error('Could not read elements data');
        }
    }
}
exports.ElementService = ElementService;
