"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsValidator = void 0;
exports.ItemsValidator = {
    isNameValid(name) {
        if (typeof name !== "string" || !name) {
            return false;
        }
        else if (name === "") {
            return false;
        }
        return name.length >= 3;
    },
    isIdValid(id) {
        if (typeof id !== "string" || !id) {
            return false;
        }
        else if (id === "") {
            return false;
        }
        return true;
    },
    isBoughtValid(bought) {
        return typeof bought === "boolean";
    }
};
