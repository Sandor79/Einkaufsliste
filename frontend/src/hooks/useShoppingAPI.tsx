/**
 * Custom Hook für API-Interaktionen der Einkaufsliste
 * Zentrale Logik für CRUD-Operationen
 */

import {useEffect, useState} from 'react';
import {ShoppingItem} from '../types';

const API_BASE_URL = '/api';

interface APIState {
  items: ShoppingItem[];
  loading: boolean;
  error?: string;
  success?: string;
}

/**
 * Hook für alle Shopping-API-Operationen
 */
export const useShoppingAPI = () => {
  const [state, setState] = useState<APIState>({
    items: [],
    loading: false,
    error: undefined,
    success: undefined
  });

  /**
   * Hilfsfunktion für State-Updates - erweitert für funktionale Updates
   */
  const updateState = (updater: Partial<APIState> | ((prev: APIState) => Partial<APIState>)) => {
    if (typeof updater === 'function') {
      setState(prev => ({...prev, ...updater(prev)}));
    } else {
      setState(prev => ({...prev, ...updater}));
    }
  };


  /**
   * Alle Items von der API laden
   */
  const fetchItems = async () => {
    updateState({loading: true, error: undefined, success: undefined});

    try {
      const response = await fetch(`${API_BASE_URL}/items`);

      if (!response.ok) {
        throw new Error('Fehler beim Abrufen der Einträge');
      }

      const responseJson = await response.json();

      if (responseJson && responseJson.success) {
        updateState({items: responseJson.data});
      } else {
        updateState({error: responseJson.errors?.message});
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unbekannter Fehler';
      updateState({error: message});
      console.error('Fehler beim Abrufen der Einträge:', error);
    } finally {
      updateState({loading: false});
    }
  };

  /**
   * Neues Item zur Liste hinzufügen
   */
  const addItem = async (name: string, setName: Function) => {
    updateState({loading: true, error: undefined, success: undefined});

    try {
      const response = await fetch(`${API_BASE_URL}/items/`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name})
      });

      if (!response.ok) {
        throw new Error('Fehler beim Hinzufügen');
      }

      const responseJson = await response.json();

      if (responseJson && responseJson.success) {
        updateState(prev => ({
          items: [responseJson.data, ...prev.items],
          success: 'Eintrag erfolgreich hinzugefügt'
        }));
      } else {
        updateState({
          error: responseJson.errors?.message || 'Fehler beim Hinzufügen'
        });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Netzwerkfehler';
      updateState({error: message});
      console.error('Fehler beim Hinzufügen des Eintrags:', error);
    } finally {
      setName('');
      updateState({
        loading: false
      });
    }
  };

  /**
   * Kaufstatus eines Items umschalten
   */
  const toggleItem = async (id: string, currentStatus: boolean) => {
    updateState({loading: true, error: undefined, success: undefined});

    try {
      const response = await fetch(`${API_BASE_URL}/items/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({bought: !currentStatus})
      });

      if (!response.ok) {
        throw new Error('Fehler beim Abrufen der Einträge');
      }

      const responseJson = await response.json();

      if (responseJson && responseJson.success) {
        updateState(prev => ({
          items: prev.items.map(item => item._id === id ? responseJson.data : item),
          success: 'Status erfolgreich aktualisiert'
        }));
      } else {
        updateState({error: responseJson.errors?.message || 'Fehler beim Aktualisieren'});
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Netzwerkfehler';
      updateState({error: message});
      console.error('Fehler beim Aktualisieren des Eintrags:', error);
    } finally {
      updateState({loading: false});
    }
  };

  /**
   * Item aus der Liste löschen
   */
  const deleteItem = async (id: string) => {
    updateState({loading: true, error: undefined, success: undefined});

    try {
      const response = await fetch(`${API_BASE_URL}/items/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Fehler beim Löschen des Eintrages');
      }

      const responseJson = await response.json();

      if (responseJson && responseJson.success) {
        updateState(prev => ({
          items: prev.items.filter(item => item._id !== id),
          success: 'Eintrag erfolgreich gelöscht'
        }));
      } else {
        updateState({error: responseJson.errors?.message || 'Fehler beim Löschen'});
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Netzwerkfehler';
      updateState({error: message});
      console.error('Fehler beim Löschen des Eintrags:', error);
    } finally {
      updateState({loading: false});
    }
  };

  const clearMessages = () => updateState(() => ({error: undefined, success: undefined}))


  /**
   * Initiales Laden aller vorhandenen Items
   */
  useEffect(() => {
    fetchItems();
  }, []);

  return {
    items: state.items,
    loading: state.loading,
    error: state.error,
    success: state.success,
    fetchItems,
    addItem,
    toggleItem,
    deleteItem,
    clearMessages
  };
};