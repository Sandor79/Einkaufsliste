import {ItemsValidator} from "../src/resources/items/items.validator";

describe('ItemsValidator', () => {
  describe('isNameValid', () => {
    it('should return true, "Milk" is valid', async () => {
      // Arrange
      const name = 'Milk';

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(true);
    });

    it('should return false, "" is not valid', async () => {
      // Arrange
      const name = '';

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, true is not valid', async () => {
      // Arrange
      const name = true;

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, false is not valid', async () => {
      // Arrange
      const name = false;

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, 42 is not valid', async () => {
      // Arrange
      const name = 42;

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, null is not valid', async () => {
      // Arrange
      const name = null;

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, undefined is not valid', async () => {
      // Arrange
      const name = undefined;

      // Act
      const result = ItemsValidator.isNameValid(name);

      // Assert
      expect(result).toBe(false);
    });
  })

  describe('isIdValid', () => {
    it('should return true, "abcde" is valid', async () => {
      // Arrange
      const id = "abcde";

      // Act
      const result = ItemsValidator.isIdValid(id);

      // Assert
      expect(result).toBe(true);
    });

    it('should return true, "a" is valid', async () => {
      // Arrange
      const id = "a";

      // Act
      const result = ItemsValidator.isIdValid(id);

      // Assert
      expect(result).toBe(true);
    });

    it('should return false, 42 is not valid', async () => {
      // Arrange
      const id = 42;

      // Act
      const result = ItemsValidator.isIdValid(id);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, null is not valid', async () => {
      // Arrange
      const id = null;

      // Act
      const result = ItemsValidator.isIdValid(id);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, undefined is not valid', async () => {
      // Arrange
      const id = undefined;

      // Act
      const result = ItemsValidator.isIdValid(id);

      // Assert
      expect(result).toBe(false);
    });
  })


  describe('isBoughtValid', () => {
    it('should return true, true is valid', async () => {
      // Arrange
      const bought = true;

      // Act
      const result = ItemsValidator.isBoughtValid(bought);

      // Assert
      expect(result).toBe(true);
    });

    it('should return false, false is valid', async () => {
      // Arrange
      const bought = false;

      // Act
      const result = ItemsValidator.isBoughtValid(bought);

      // Assert
      expect(result).toBe(true);
    });

    it('should return false, "true" is not valid', async () => {
      // Arrange
      const bought = "true";

      // Act
      const result = ItemsValidator.isBoughtValid(bought);

      // Assert
      expect(result).toBe(false);
    });

    it('should return false, "false" is not valid', async () => {
      // Arrange
      const bought = "false";

      // Act
      const result = ItemsValidator.isBoughtValid(bought);

      // Assert
      expect(result).toBe(false);
    });

    it('should return 42, 42 is not valid', async () => {
      // Arrange
      const bought = 42;

      // Act
      const result = ItemsValidator.isBoughtValid(bought);

      // Assert
      expect(result).toBe(false);
    });
  })

})