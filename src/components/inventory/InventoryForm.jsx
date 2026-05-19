import { useState } from 'react';
export default function InventoryForm({ initial = {}, onSubmit, loading }) {
  const [form, setForm] = useState({ inventory_name: initial.inventory_name||'', description: initial.description||'', photo: initial.photo||'' });
  const [errors, setErrors] = useState({});
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.inventory_name.trim()) errs.inventory_name = "Назва обов'язкова";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };
  return (
    <form onSubmit={handleSubmit} className="inv-form">
      <div className="form-group">
        <label>Назва *</label>
        <input value={form.inventory_name} onChange={e => setForm(p=>({...p,inventory_name:e.target.value}))} placeholder="Назва інвентарю" />
        {errors.inventory_name && <span className="form-error">{errors.inventory_name}</span>}
      </div>
      <div className="form-group">
        <label>Опис</label>
        <textarea value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))} placeholder="Опис" rows={3} />
      </div>
      <div className="form-group">
        <label>URL фото</label>
        <input value={form.photo} onChange={e => setForm(p=>({...p,photo:e.target.value}))} placeholder="https://..." />
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Збереження...' : 'Зберегти'}</button>
    </form>
  );
}
