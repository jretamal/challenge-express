"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const element_controller_1 = require("../controllers/element.controller");
const router = (0, express_1.Router)();
const elementController = new element_controller_1.ElementController();
router.get('/elements', elementController.getElements);
exports.default = router;
