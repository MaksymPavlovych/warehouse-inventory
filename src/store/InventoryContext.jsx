import { createContext, useContext, useState, useCallback } from 'react';
import { getInventory, deleteInventory } from '../services/inventoryApi';
const InventoryContext = createContext();
export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchItems = useCallback(async () => {
    setLoading(true); setError(null);
    try { const data = await getInventory(); setItems(data); }
    catch (e) { setError('Помилка завантаження даних'); }
    finally { setLoading(false); }
  }, []);
  const removeItem = useCallback(async (id) => {
    await deleteInventory(id);
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);
  return (
    <InventoryContext.Provider value={{ items, loading, error, fetchItems, removeItem }}>
      {children}
    </InventoryContext.Provider>
  );
}
export const useInventory = () => useContext(InventoryContext);
