import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import InventoryTable from '../components/inventory/InventoryTable';
export default function AdminInventory() {
  const { fetchItems } = useInventory();
  const navigate = useNavigate();
  useEffect(() => { fetchItems(); }, [fetchItems]);
  return (
    <div className="page">
      <div className="page-header">
        <h1>📦 Адмін-панель</h1>
        <button className="btn-primary" onClick={() => navigate('/admin/create')}>+ Додати</button>
      </div>
      <InventoryTable />
    </div>
  );
}
