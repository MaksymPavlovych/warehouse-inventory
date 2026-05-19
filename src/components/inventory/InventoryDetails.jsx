export default function InventoryDetails({ item }) {
  if (!item) return null;
  return (
    <div className="details-card">
      <img src={item.photo} alt={item.inventory_name} className="details-img" />
      <div className="details-info"><h2>{item.inventory_name}</h2><p>{item.description}</p></div>
    </div>
  );
}
