import {ShoppingItem} from "./items.model";
import {IShoppingItem, IShoppingItemUpdateRequest} from "./items.interface";
import {ItemsValidator} from "./items.validator";

// Error Messages
const ID_INVALIDE = `Id must be a string`
const NAME_INVALIDE = `Name must be a string`
const BOUGHT_INVALID = `Bought id must be a boolean`
const ITEM_NOT_FOUND = `Item not found`
const ENTRY_DELETED = "Entry successfully deleted";

export const ShoppingItemService = {
  async getAll() {
    try {
      return await ShoppingItem.find({});
    } catch (e) {
      return errorMessageHandler(e)
    }
  },
  async create(name: string | unknown) {
    try {
      if (!ItemsValidator.isNameValid(name)) {
        return errorMessageHandler(NAME_INVALIDE)
      }

      const newShoppingItem = new ShoppingItem({name});
      return await newShoppingItem.save()
    } catch (e) {
      return errorMessageHandler(e)
    }
  },
  async update(id: string | unknown, data: IShoppingItemUpdateRequest) {
    try {
      if (!ItemsValidator.isIdValid(id)) {
        return errorMessageHandler(ID_INVALIDE)
      }
      if (!ItemsValidator.isBoughtValid(data?.bought)) {
        return errorMessageHandler(BOUGHT_INVALID)
      }

      const updatedShoppingItem: IShoppingItem | unknown = await ShoppingItem.findOneAndUpdate(
        {_id: id as string},    // query
        {bought: data.bought},  // update data
        {new: true}             // return updated dokument (Object)
      )

      if (!updatedShoppingItem) {
        return errorMessageHandler(ITEM_NOT_FOUND)
      }

      return updatedShoppingItem as IShoppingItem

    } catch (e) {
      return errorMessageHandler(e)
    }
  },

  async delete(id: string) {
    if (!ItemsValidator.isIdValid(id)) {
      return errorMessageHandler(ID_INVALIDE)
    }

    const deletedShoppingItem = await ShoppingItem.findByIdAndDelete(id);

    if (!deletedShoppingItem) {
      return errorMessageHandler(ITEM_NOT_FOUND)
    }
    return {
      message: ENTRY_DELETED
    }
  }
}

// Helpers
export const errorMessageHandler = (error: unknown) => {
  if (error instanceof Error) {
    return {
      errors: {
        message: error.message,
      }
    }
  }
  return {
    errors: {
      message: error as string,
    }
  }
}
