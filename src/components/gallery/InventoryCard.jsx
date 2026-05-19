export default function InventoryCard({ item, onClick, isFav, onToggleFav }) {
  return (
    <div className="gallery-card" onClick={onClick}>
      <div className="card-img-wrap">
        <img src={item.photo} alt={item.inventory_name} />
        <button className={`fav-btn ${isFav?'active':''}`} onClick={e=>{e.stopPropagation();onToggleFav(item);}}>
          {isFav?'❤️':'🤍'}
        </button>
      </div>
      <div className="card-body"><h3>{item.inventory_name}</h3></div>
    </div>
  );
}
