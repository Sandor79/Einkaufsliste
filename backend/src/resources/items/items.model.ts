import { Schema, model, Document } from 'mongoose';
import {IShoppingItem} from "./items.interface";

// Define the ShoppingItem Schema
const shoppingItemSchema = new Schema<IShoppingItem>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  bought: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const ShoppingItem = model<IShoppingItem>('ShoppingItem', shoppingItemSchema);