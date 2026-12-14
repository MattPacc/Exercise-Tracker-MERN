import { useState } from 'react';
import { Link } from 'react-router';
import { toApiDate, toIsoDate, todayIso } from '../api';

const EMPTY = { name: '', reps: '', weight: '', unit: 'lbs', date: '' };

/**
 * Form shared by the add and edit pages. Uses browser validation, so the
 * submit only fires once every field is filled in with a sensible value.
 */
function ExerciseForm({ initial = EMPTY, submitLabel, onSubmit }) {
  const [form, setForm] = useState({
    ...initial,
    date: initial.date ? toIsoDate(initial.date) : todayIso(),
  });
  const [saving, setSaving] = useState(false);

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        reps: Number(form.reps),
        weight: Number(form.weight),
        unit: form.unit,
        date: toApiDate(form.date),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="name">Exercise</label>
          <input id="name" required maxLength={100} autoFocus
            placeholder="e.g. Bench press" value={form.name} onChange={set('name')} />
        </div>
        <div className="field">
          <label htmlFor="reps">Reps</label>
          <input id="reps" type="number" required min={1} step={1} inputMode="numeric"
            value={form.reps} onChange={set('reps')} />
        </div>
        <div className="field">
          <label htmlFor="weight">Weight</label>
          <div className="weight-row">
            <input id="weight" type="number" required min={1} step={1} inputMode="numeric"
              value={form.weight} onChange={set('weight')} />
            <select aria-label="Unit" value={form.unit} onChange={set('unit')}>
              <option value="lbs">lbs</option>
              <option value="kgs">kgs</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" type="date" required min="2000-01-01" max="2099-12-31"
            value={form.date} onChange={set('date')} />
        </div>
      </div>
      <div className="form-actions">
        <Link to="/" className="btn ghost">Cancel</Link>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ExerciseForm;
