import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getInventoryItem, updateInventory } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';
export default function AdminInventoryEdit() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { getInventoryItem(id).then(setItem); }, [id]);
  const handleSubmit = async (data) => {
    setLoading(true);
    try { await updateInventory(id, data); navigate('/admin'); }
    finally { setLoading(false); }
  };
  if (!item) return <div className="state-msg">⏳ Завантаження...</div>;
  return <div className="page"><h1>✏️ Редагування</h1><InventoryForm initial={item} onSubmit={handleSubmit} loading={loading} /></div>;
}
