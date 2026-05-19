export default function InventoryQuickView({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-modal" onClick={e=>e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}>✕</button>
        <img src={item.photo} alt={item.inventory_name} />
        <div className="qv-info"><h2>{item.inventory_name}</h2><p>{item.description}</p></div>
      </div>
    </div>
  );
}
