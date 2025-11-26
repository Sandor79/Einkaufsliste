"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMessageHandler = exports.ShoppingItemService = void 0;
const items_model_1 = require("./items.model");
const items_validator_1 = require("./items.validator");
// Error Messages
const ID_INVALIDE = `Id must be a string`;
const NAME_INVALIDE = `Name must be a string`;
const BOUGHT_INVALID = `Bought id must be a boolean`;
const ITEM_NOT_FOUND = `Item not found`;
const ENTRY_DELETED = "Entry successfully deleted";
exports.ShoppingItemService = {
    async getAll() {
        try {
            return await items_model_1.ShoppingItem.find({});
        }
        catch (e) {
            return (0, exports.errorMessageHandler)(e);
        }
    },
    async create(name) {
        try {
            if (!items_validator_1.ItemsValidator.isNameValid(name)) {
                return (0, exports.errorMessageHandler)(NAME_INVALIDE);
            }
            const newShoppingItem = new items_model_1.ShoppingItem({ name });
            return await newShoppingItem.save();
        }
        catch (e) {
            return (0, exports.errorMessageHandler)(e);
        }
    },
    async update(id, data) {
        try {
            if (!items_validator_1.ItemsValidator.isIdValid(id)) {
                return (0, exports.errorMessageHandler)(ID_INVALIDE);
            }
            if (!items_validator_1.ItemsValidator.isBoughtValid(data?.bought)) {
                return (0, exports.errorMessageHandler)(BOUGHT_INVALID);
            }
            const updatedShoppingItem = await items_model_1.ShoppingItem.findOneAndUpdate({ _id: id }, // query
            { bought: data.bought }, // update data
            { new: true } // return updated dokument (Object)
            );
            if (!updatedShoppingItem) {
                return (0, exports.errorMessageHandler)(ITEM_NOT_FOUND);
            }
            return updatedShoppingItem;
        }
        catch (e) {
            return (0, exports.errorMessageHandler)(e);
        }
    },
    async delete(id) {
        if (!items_validator_1.ItemsValidator.isIdValid(id)) {
            return (0, exports.errorMessageHandler)(ID_INVALIDE);
        }
        const deletedShoppingItem = await items_model_1.ShoppingItem.findByIdAndDelete(id);
        if (!deletedShoppingItem) {
            return (0, exports.errorMessageHandler)(ITEM_NOT_FOUND);
        }
        return {
            message: ENTRY_DELETED
        };
    }
};
// Helpers
const errorMessageHandler = (error) => {
    if (error instanceof Error) {
        return {
            errors: {
                message: error.message,
            }
        };
    }
    return {
        errors: {
            message: error,
        }
    };
};
exports.errorMessageHandler = errorMessageHandler;
