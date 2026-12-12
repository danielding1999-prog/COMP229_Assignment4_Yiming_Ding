import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../useAuth';

function emptyValues(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, '']));
}

function RecordManager({ endpoint, title, fields, createLabel = 'Add record' }) {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [values, setValues] = useState(() => emptyValues(fields));
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest(endpoint)
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);

  const refresh = async () => {
    setRecords(await apiRequest(endpoint));
    setError('');
  };

  const startEditing = (record) => {
    setEditingId(record._id);
    setValues(Object.fromEntries(fields.map((field) => {
      const value = record[field.name];
      return [field.name, field.type === 'date' && value ? value.slice(0, 10) : (value || '')];
    })));
    setError('');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setValues(emptyValues(fields));
  };

  const save = async (event) => {
    event.preventDefault();
    const payload = { ...values };
    try {
      await apiRequest(editingId ? `${endpoint}/${editingId}` : endpoint, {
        method: editingId ? 'PUT' : 'POST',
        body: payload
      });
      cancelEditing();
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await apiRequest(`${endpoint}/${id}`, { method: 'DELETE' });
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section className="record-manager">
      <h2>{title}</h2>
      {error && <p className="form-message error" role="alert">{error}</p>}
      {loading ? <p>Loading...</p> : records.length === 0
        ? <p>No {title.toLowerCase()} have been added yet.</p>
        : <div className="record-list">
          {records.map((record) => (
            <article className="record-card" key={record._id}>
              <h3>{record.title || `${record.firstname} ${record.lastname}`}</h3>
              {record.institution && <p><strong>Institution:</strong> {record.institution}</p>}
              {record.completion && <p><strong>Completed:</strong> {record.completion.slice(0, 10)}</p>}
              {record.description && <p>{record.description}</p>}
              {record.email && <p><strong>Email:</strong> {record.email}</p>}
              {record.message && <p><strong>Message:</strong> {record.message}</p>}
              {isAdmin && <div className="record-actions">
                <button type="button" onClick={() => startEditing(record)}>Edit</button>
                <button type="button" className="secondary-button" onClick={() => remove(record._id)}>Delete</button>
              </div>}
            </article>
          ))}
        </div>}

      {isAdmin && (editingId || createLabel) && (
        <form className="app-form record-form" onSubmit={save}>
          <h3>{editingId ? 'Edit record' : createLabel}</h3>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              {field.type === 'textarea'
                ? <textarea required={field.required !== false} value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} />
                : <input
                  type={field.type || 'text'}
                  required={field.required !== false}
                  value={values[field.name]}
                  onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                />}
            </label>
          ))}
          <div className="record-actions">
            <button type="submit">{editingId ? 'Save changes' : 'Save'}</button>
            {editingId && <button type="button" className="secondary-button" onClick={cancelEditing}>Cancel</button>}
          </div>
        </form>
      )}
    </section>
  );
}

export default RecordManager;
