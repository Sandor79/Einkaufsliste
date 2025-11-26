// items.service.test.ts
import {errorMessageHandler, ShoppingItemService} from '../src/resources/items/items.service';
import { ShoppingItem } from '../src/resources/items/items.model';
import { ItemsValidator } from '../src/resources/items/items.validator';
import { IShoppingItem, IShoppingItemUpdateRequest } from '../src/resources/items/items.interface';

// Mocking the dependencies
jest.mock('../src/resources/items/items.model');
jest.mock('../src/resources/items/items.validator');

const validId = '507f1f77bcf86cd799439011';

const mockShoppingItem = {
  _id: validId,
  name: 'Test Item',
  bought: false,
  createdAt: new Date(),
  save: jest.fn(),
} as unknown as IShoppingItem;

describe('ShoppingItemService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getAll', () => {
    it('should return all shopping items', async () => {
      // Arrange
      const mockItems = [mockShoppingItem, { ...mockShoppingItem, _id: '507f1f77bcf86cd799439012' }];
      (ShoppingItem.find as jest.Mock).mockResolvedValue(mockItems);

      // Act
      const result = await ShoppingItemService.getAll();

      // Assert
      expect(result).toEqual(mockItems);
      expect(ShoppingItem.find).toHaveBeenCalledTimes(1);
    });

    it('should handle errors correctly', async () => {
      // Arrange
      const mockError = new Error('Database error');
      (ShoppingItem.find as jest.Mock).mockRejectedValue(mockError);

      // Act
      const result = await ShoppingItemService.getAll();

      // Assert
      expect(result).toEqual({ errors: { message: 'Database error' } });
    });
  });

  describe('create', () => {
    it('should create a new item with valid name', async () => {
      // Arrange
      const validName = 'Test Item';
      const mockNewItem = { ...mockShoppingItem, name: validName };

      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem as jest.MockedClass<typeof ShoppingItem>).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockNewItem)
      } as any));

      // Act
      const result = await ShoppingItemService.create(validName);

      // Assert
      expect(ItemsValidator.isNameValid).toHaveBeenCalledWith(validName);
      expect(ShoppingItem).toHaveBeenCalledWith({ name: validName });
      expect(result).toEqual(mockNewItem);
    });

    it('should return error for invalid name type', async () => {
      // Arrange
      const invalidName = 123;
      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.create(invalidName);

      // Assert
      expect(result).toEqual({ errors: { message: 'Name must be a string' } });
      expect(ShoppingItem).not.toHaveBeenCalled();
    });

    it('should return error for empty name', async () => {
      // Arrange
      const emptyName = '';
      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.create(emptyName);

      // Assert
      expect(result).toEqual({ errors: { message: 'Name must be a string' } });
    });

    it('should return error for null name', async () => {
      // Arrange
      const nullName = null;
      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.create(nullName);

      // Assert
      expect(result).toEqual({ errors: { message: 'Name must be a string' } });
    });

    it('should return error for undefined name', async () => {
      // Arrange
      const undefinedName = undefined;
      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.create(undefinedName);

      // Assert
      expect(result).toEqual({ errors: { message: 'Name must be a string' } });
    });

    it('should handle database save errors', async () => {
      // Arrange
      const validName = 'Test Item';
      const dbError = new Error('Database save failed');

      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem as jest.MockedClass<typeof ShoppingItem>).mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(dbError)
      } as any));

      // Act
      const result = await ShoppingItemService.create(validName);

      // Assert
      expect(result).toEqual({ errors: { message: 'Database save failed' } });
    });

    it('should handle special characters in name', async () => {
      // Arrange
      const specialName = 'Café & Kaffee ☕';
      const mockNewItem = { ...mockShoppingItem, name: specialName };

      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem as jest.MockedClass<typeof ShoppingItem>).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockNewItem)
      } as any));

      // Act
      const result = await ShoppingItemService.create(specialName);

      // Assert
      expect(result).toEqual(mockNewItem);
    });

    it('should handle long names correctly', async () => {
      // Arrange
      const longName = 'A'.repeat(100);
      const mockNewItem = { ...mockShoppingItem, name: longName };

      (ItemsValidator.isNameValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem as jest.MockedClass<typeof ShoppingItem>).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockNewItem)
      } as any));

      // Act
      const result = await ShoppingItemService.create(longName);

      // Assert
      expect(result).toEqual(mockNewItem);
    });
  });


  describe('update', () => {
    it('should update item with valid data', async () => {
      // Arrange
      const updateData: IShoppingItemUpdateRequest = { bought: true };
      const updatedItem = { ...mockShoppingItem, bought: true };

      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(true);
      (ItemsValidator.isBoughtValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem.findOneAndUpdate as jest.Mock).mockResolvedValue(updatedItem);

      // Act
      const result = await ShoppingItemService.update(validId, updateData);

      // Assert
      expect(result).toEqual(updatedItem);
      expect(ItemsValidator.isBoughtValid).toHaveBeenCalledWith(true);
    });

    it('should return error for invalid bought value', async () => {
      // Arrange
      const invalidData: IShoppingItemUpdateRequest = { bought: 'invalid' as any };
      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(true);
      (ItemsValidator.isBoughtValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.update(validId, invalidData);

      // Assert
      expect(result).toEqual({ errors: { message: 'Bought id must be a boolean' } });
      expect(ShoppingItem.findOneAndUpdate).not.toHaveBeenCalled();
    });

    it('should return error when update fails', async () => {
      // Arrange
      const updateData: IShoppingItemUpdateRequest = { bought: true };
      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(true);
      (ItemsValidator.isBoughtValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem.findOneAndUpdate as jest.Mock).mockResolvedValue(null);

      // Act
      const result = await ShoppingItemService.update(validId, updateData);

      // Assert
      expect(result).toEqual({ errors: { message: 'Item not found' }});
    });
  });

  describe('delete', () => {
    it('should delete item with valid id', async () => {
      // Arrange
      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem.findByIdAndDelete as jest.Mock).mockResolvedValue(mockShoppingItem);

      // Act
      const result = await ShoppingItemService.delete(validId);

      // Assert
      expect(result).toEqual({ message: 'Entry successfully deleted' });
      expect(ShoppingItem.findByIdAndDelete).toHaveBeenCalledWith(validId);
    });

    it('should return error for invalid id', async () => {
      // Arrange
      const invalidId = '';
      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(false);

      // Act
      const result = await ShoppingItemService.delete(invalidId);

      // Assert
      expect(result).toEqual({ errors: { message: 'Id must be a string' }});
      expect(ShoppingItem.findByIdAndDelete).not.toHaveBeenCalled();
    });

    it('should return error when deletion fails', async () => {
      // Arrange
      (ItemsValidator.isIdValid as jest.Mock).mockReturnValue(true);
      (ShoppingItem.findByIdAndDelete as jest.Mock).mockResolvedValue(null);

      // Act
      const result = await ShoppingItemService.delete(validId);

      // Assert
      expect(result).toEqual({errors: { message: 'Item not found' }});
    });
  });

  describe('errorMessageHandler', () => {
    it('should handle Error instances correctly', () => {
      // Arrange
      const error = new Error('Test error');

      // Act
      const result = errorMessageHandler(error);

      // Assert
      expect(result).toEqual({ errors: { message: 'Test error' }});
    });

    it('should handle unknown error types correctly', () => {
      // Arrange
      const unknownError = 'Unknown error type';

      // Act
      const result = errorMessageHandler(unknownError);

      // Assert
      expect(result.errors.message).toBe(unknownError);
    });
  });
});