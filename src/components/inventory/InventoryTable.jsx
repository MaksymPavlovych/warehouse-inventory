import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../../store/InventoryContext';
import ConfirmModal from './ConfirmModal';
export default function InventoryTable() {
  const { items, loading, error, removeItem } = useInventory();
  const [confirmId, setConfirmId] = useState(null);
  const navigate = useNavigate();
  if (loading) return <div className="state-msg">⏳ Завантаження...</div>;
  if (error) return <div className="state-msg error">{error}</div>;
  if (!items.length) return <div className="state-msg">📦 Інвентар порожній</div>;
  return (
    <>
      {confirmId && <ConfirmModal message="Видалити цей елемент?" onConfirm={async () => { await removeItem(confirmId); setConfirmId(null); }} onCancel={() => setConfirmId(null)} />}
      <table className="admin-table">
        <thead><tr><th>Назва</th><th>Опис</th><th>Фото</th><th>Дії</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.inventory_name}</td>
              <td>{item.description}</td>
              <td><img src={item.photo} alt={item.inventory_name} style={{width:60,height:45,objectFit:'cover',borderRadius:6}} /></td>
              <td>
                <div style={{display:'flex',gap:'0.5rem'}}>
                  <button className="btn-action" onClick={() => navigate(`/admin/${item.id}`)}>👁</button>
                  <button className="btn-action" onClick={() => navigate(`/admin/${item.id}/edit`)}>✏️</button>
                  <button className="btn-action del" onClick={() => setConfirmId(item.id)}>🗑</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
