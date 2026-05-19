import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getInventoryItem } from '../services/inventoryApi';
import InventoryDetails from '../components/inventory/InventoryDetails';
export default function AdminInventoryDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();
  useEffect(() => { getInventoryItem(id).then(setItem); }, [id]);
  return (
    <div className="page">
      <button className="btn-back" onClick={() => navigate('/admin')}>← Назад</button>
      <h1>🔍 Деталі</h1>
      <InventoryDetails item={item} />
    </div>
  );
}
