import {Document, Types} from "mongoose";

export interface IShoppingItem extends Document {
  _id: Types.ObjectId;
  name: string;
  bought: boolean;
  createdAt: Date;
}

export interface IShoppingItemUpdateRequest {
  bought: boolean;
}

export interface ShoppingItemServiceResult {
  errors: {
    message: string;
  }
}
export interface ShoppingItemServiceDeleteResult {
  message: string;
}
export type ShoppingItemResponse = IShoppingItem | IShoppingItem[] | ShoppingItemServiceResult | ShoppingItemServiceDeleteResult;
