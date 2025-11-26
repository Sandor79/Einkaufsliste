import React from "react";
import {ShoppingItem} from "../types";

interface MessageModalProps {
  items: ShoppingItem[];
  toggleItem: Function
  deleteItem: Function
}

export const ShoppingList: React.FC<MessageModalProps> = ({
                                                            items,
                                                            toggleItem,
                                                            deleteItem,
                                                          }) => {

  return (
    <div className="items-list">
      {items.length === 0 ? (
        <p className="empty-state">Deine Einkaufsliste ist leer. Füge oben ein Produkt hinzu!</p>
      ) : items.map((item, index) => (
        <div key={item._id} className={`item-card ${item.bought ? 'bought' : ''}`}>
          <div className="item-content" key={index}>
            <label className="checkbox-container">
              <input
                type="checkbox"
                name="bought-status"
                checked={item.bought}
                onChange={() => toggleItem(item._id, item.bought)}
                className="checkbox"
              />
              <span className="checkmark"></span>
            </label>
            <span className="item-name">{item.name}</span>
          </div>
          <button
            onClick={() => deleteItem(item._id)}
            className="delete-button"
            title="Löschen"
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  )
}