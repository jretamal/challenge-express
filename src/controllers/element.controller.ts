import { Request, Response, NextFunction } from 'express';
import { ElementService } from '../services/element.service';

export class ElementController {
  private elementService: ElementService;

  constructor() {
    this.elementService = new ElementService();
  }

  getElements = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const elements = await this.elementService.getAllElements();
      
      // Ensure only (id, name, alias, description, category) are returned, as requested
      const sanitizedElements = elements.map(el => ({
        id: el.id,
        name: el.name,
        alias: el.alias,
        description: el.description,
        category: el.category
      }));

      res.status(200).json(sanitizedElements);
    } catch (error) {
      next(error);
    }
  };
}
