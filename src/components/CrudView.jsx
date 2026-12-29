import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';

function badgeClass(value) {
  const v = String(value || '').toUpperCase();
  if (['DELIVERED', 'CONFIRMED', 'RELEASED', 'ADMIN', 'TRUE'].includes(v)) return 'status-green';
  if (['IN_TRANSIT', 'BOOKED', 'SPACE_RELEASED', 'LOADED', 'OPERATOR'].includes(v)) return 'status-blue';
  if (['PENDING', 'REQUESTED', 'AT_PORT', 'AT_CUSTOMS', 'EMPTY'].includes(v)) return 'status-amber';
  if (['CANCELLED', 'CUSTOMS_HOLD'].includes(v)) return 'status-red';
  return 'status-slate';
}

export default function CrudView({
  title,
  entityName,
  rows,
  columns,
  fields,
  onSave,
  onDelete,
  allowCreate = true,
  allowEdit = true,
}) {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
  }, [rows, search]);

  const openCreate = () => {
    const defaults = {};
    fields.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? (f.type === 'checkbox' ? true : '');
    });
    setForm(defaults);
    setEditing({ isNew: true });
  };

  const openEdit = (row) => {
    setForm({ ...row });
    setEditing(row);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      fields.forEach((f) => {
        if (f.type === 'number' && payload[f.name] !== '' && payload[f.name] != null) {
          payload[f.name] = Number(payload[f.name]);
        }
      });
      await onSave(payload, editing?.isNew ? null : editing.id);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{title} ({filtered.length})</h3>
        <div className="toolbar">
          <input
            className="search-input"
            placeholder={`Search ${entityName.toLowerCase()}s...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {allowCreate && (
            <button className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} /> Add {entityName}
            </button>
          )}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => <th key={c.key}>{c.label}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1}>
                  <div className="empty-state">No {entityName.toLowerCase()} records found.</div>
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id}>
                  {columns.map((c) => {
                    const val = c.render ? c.render(row) : row[c.key];
                    return (
                      <td key={c.key}>
                        {c.badge ? (
                          <span className={`status-badge ${badgeClass(val)}`}>
                            {String(val ?? '-').replaceAll('_', ' ')}
                          </span>
                        ) : (
                          val ?? '-'
                        )}
                      </td>
                    );
                  })}
                  <td>
                    <div className="actions-cell">
                      {allowEdit && (
                        <button className="btn btn-icon" title="Edit" onClick={() => openEdit(row)}>
                          <Pencil size={14} />
                        </button>
                      )}
                      {onDelete && (
                        <button className="btn btn-danger-soft" title="Delete" onClick={() => onDelete(row.id)}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing.isNew ? `New ${entityName}` : `Edit ${entityName}`}</h3>
              <button className="btn btn-icon" onClick={() => setEditing(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  {fields.map((f) => (
                    <div className={`field ${f.full ? 'full' : ''}`} key={f.name}>
                      <label>{f.label}</label>
                      {f.type === 'select' ? (
                        <select
                          required={f.required}
                          value={form[f.name] ?? ''}
                          onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        >
                          {f.options.map((o) => (
                            <option key={o} value={o}>{o.replaceAll('_', ' ')}</option>
                          ))}
                        </select>
                      ) : f.type === 'textarea' ? (
                        <textarea
                          rows={2}
                          value={form[f.name] ?? ''}
                          onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        />
                      ) : f.type === 'checkbox' ? (
                        <select
                          value={String(form[f.name] ?? true)}
                          onChange={(e) => setForm({ ...form, [f.name]: e.target.value === 'true' })}
                        >
                          <option value="true">Active</option>
                          <option value="false">Inactive</option>
                        </select>
                      ) : (
                        <input
                          type={f.type || 'text'}
                          step={f.type === 'number' ? 'any' : undefined}
                          required={f.required}
                          placeholder={f.placeholder}
                          value={form[f.name] ?? ''}
                          onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
