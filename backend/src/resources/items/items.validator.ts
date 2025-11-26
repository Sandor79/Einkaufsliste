export const ItemsValidator = {
  isNameValid(name: unknown): boolean {
    if ( typeof name !== "string" || !name ) {
      return false;
    } else if ( name === "" ) {
      return false;
    }
    return name.length >= 3;
  },
  isIdValid(id: unknown): boolean {
    if ( typeof id !== "string" || !id ) {
      return false;
    } else if ( id === "" ) {
      return false;
    }
    return true;
  },
  isBoughtValid( bought: unknown): boolean {
    return typeof bought === "boolean";
  }
}
