export default function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.6)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000}}>
      <div style={{background:'#1e1e2e',border:'1px solid #45475a',borderRadius:12,padding:'2rem',maxWidth:400,width:'90%',textAlign:'center'}}>
        <p style={{color:'#cdd6f4',fontSize:'1.1rem',marginBottom:'1.5rem'}}>{message}</p>
        <div style={{display:'flex',gap:'1rem',justifyContent:'center'}}>
          <button onClick={onCancel} style={{padding:'0.6rem 1.5rem',borderRadius:8,border:'1px solid #45475a',background:'transparent',color:'#cdd6f4',cursor:'pointer'}}>Скасувати</button>
          <button onClick={onConfirm} style={{padding:'0.6rem 1.5rem',borderRadius:8,border:'none',background:'#f38ba8',color:'#1e1e2e',fontWeight:700,cursor:'pointer'}}>Видалити</button>
        </div>
      </div>
    </div>
  );
}
