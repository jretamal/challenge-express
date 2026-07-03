import fs from 'fs/promises';
import path from 'path';
import { Element } from '../types/element.types';

export class ElementService {
  private jsonPath: string;

  constructor() {
    // Resolve relative to this file's compiled location (dist/services/)
    // or fallback to source location
    this.jsonPath = path.join(__dirname, '../data/elements.json');
  }

  async getAllElements(): Promise<Element[]> {
    try {
      try {
        const data = await fs.readFile(this.jsonPath, 'utf-8');
        return JSON.parse(data);
      } catch (err) {
        // Fallback to absolute workspace path in dev environment
        const fallbackPath = path.join(process.cwd(), 'src/data/elements.json');
        const data = await fs.readFile(fallbackPath, 'utf-8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error reading elements.json:', error);
      throw new Error('Could not read elements data');
    }
  }
}
