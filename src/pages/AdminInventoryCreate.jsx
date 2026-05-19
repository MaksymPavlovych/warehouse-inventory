import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createInventory } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';
export default function AdminInventoryCreate() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (data) => {
    setLoading(true);
    try { await createInventory(data); navigate('/admin'); }
    finally { setLoading(false); }
  };
  return <div className="page"><h1>➕ Новий елемент</h1><InventoryForm onSubmit={handleSubmit} loading={loading} /></div>;
}
