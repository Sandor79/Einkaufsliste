"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingItemRouter = void 0;
const express_1 = require("express");
const items_service_1 = require("./items.service");
// helper funktion
const responseHandler = (res, result) => {
    if ("errors" in result && result?.errors) {
        return res.status(500).json({ message: result.errors.message });
    }
    return res.status(200).json({
        data: result,
        success: true
    });
};
const router = (0, express_1.Router)();
// define routes
router.route('/').get(async (req, res) => {
    const result = await items_service_1.ShoppingItemService.getAll();
    return responseHandler(res, result);
});
router.route('/:id').get(async (req, res) => {
    const id = req.params.id;
    const result = await items_service_1.ShoppingItemService.findUnique(id);
    return responseHandler(res, result);
});
router.route('/').post(async (req, res) => {
    const { name } = req.body;
    const result = await items_service_1.ShoppingItemService.create(name);
    console.log({ result });
    return responseHandler(res, result);
});
router.route('/:id').put(async (req, res) => {
    const id = req.params.id;
    const { bought } = req.body;
    const result = await items_service_1.ShoppingItemService.update(id, { bought: bought });
    return responseHandler(res, result);
});
router.route('/:id').delete(async (req, res) => {
    const id = req.params.id;
    const result = await items_service_1.ShoppingItemService.delete(id);
    return responseHandler(res, result);
});
exports.ShoppingItemRouter = router;
