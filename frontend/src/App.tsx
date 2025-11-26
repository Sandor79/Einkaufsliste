import {useState, useEffect} from 'react';
import {Modal} from './components/MessageModal';
import './assets/App.css';
import {useShoppingAPI} from "./hooks/useShoppingAPI.tsx";
import {ShoppingList} from "./components/ShoppingList.tsx";

const App = () => {
  const {items, loading, error, success, addItem, toggleItem, deleteItem, clearMessages} = useShoppingAPI();
  const [newItemName, setNewItemName] = useState('');

  /**
   * Starte Timeout zum Ausblenden der Messages
   */
  useEffect(() => {
    if (error || success) {
      const timeout = setTimeout(clearMessages, 4000);
      return () => {
        clearTimeout(timeout);
      }
    }
  }, [error, success, clearMessages]);

  /**
   * UI Component
   */
  return (
    <>
      <div className="app">
        <header className="app-header">
          <h1>📝 Meine Einkaufsliste</h1>
          <p>Organisiere deine Einkäufe einfach und effizient</p>
        </header>

        <main className="app-main">
          {/* Formular für neue Items */}
          <form onSubmit={(event) => {
            event.preventDefault();
            addItem(newItemName, setNewItemName);
          }} className="add-item-form">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Was willst du einkaufen?"
              name="Was willst du einkaufen?"
              className="item-input"
              disabled={loading}
            />
            <button type="submit" disabled={loading || !newItemName.trim()} className="add-button">
              {loading ? 'Hinzufügen...' : 'Hinzufügen'}
            </button>
          </form>

          {/* Liste mit Items */}
          <ShoppingList items={items} toggleItem={toggleItem} deleteItem={deleteItem} />

          {/* Statistik (nur bei Items anzeigen) */}
          {items.length > 0 && (
            <div className="stats">
            <span>
              Gesamt: {items.length} |
              Erledigt: {items.filter(item => item.bought).length} |
              Ausstehend: {items.filter(item => !item.bought).length}
            </span>
            </div>
          )}
        </main>

      </div>
      <Modal error={ error } success={ success } clearMessages={ clearMessages } />
    </>
  );
};

export default App;
