"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElementController = void 0;
const element_service_1 = require("../services/element.service");
class ElementController {
    elementService;
    constructor() {
        this.elementService = new element_service_1.ElementService();
    }
    getElements = async (req, res, next) => {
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
        }
        catch (error) {
            next(error);
        }
    };
}
exports.ElementController = ElementController;
