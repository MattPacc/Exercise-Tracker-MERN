import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { MdAdd, MdArrowDownward, MdArrowUpward, MdSearch } from 'react-icons/md';
import Exercise from './Exercise';
import { toIsoDate, weightInKg } from '../api';

const COLUMNS = [
  { key: 'name', label: 'Exercise', value: e => e.name.toLowerCase() },
  { key: 'reps', label: 'Reps', value: e => e.reps },
  { key: 'weight', label: 'Weight', value: e => weightInKg(e) },
  { key: 'date', label: 'Date', value: e => toIsoDate(e.date) },
];

/** Searchable, sortable table of exercises. */
function ExerciseList({ exercises, onDelete }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' });

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const column = COLUMNS.find(c => c.key === sort.key);
    const sign = sort.dir === 'asc' ? 1 : -1;
    return exercises
      .filter(e => !q || e.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const x = column.value(a);
        const y = column.value(b);
        return x < y ? -sign : x > y ? sign : 0;
      });
  }, [exercises, query, sort]);

  const toggleSort = key =>
    setSort(s => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));

  if (exercises.length === 0) {
    return (
      <div className="empty">
        <div className="big" aria-hidden>🏋️</div>
        <p>No exercises yet. Log your first one to start tracking progress.</p>
        <Link to="/add" className="btn"><MdAdd aria-hidden /> Log exercise</Link>
      </div>
    );
  }

  return (
    <>
      <div className="toolbar">
        <label className="search" style={{ position: 'relative' }}>
          <MdSearch aria-hidden style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', opacity: 0.6 }} />
          <input
            type="search"
            placeholder="Search exercises…"
            aria-label="Search exercises"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ paddingLeft: 32 }}
          />
        </label>
        <Link to="/add" className="btn"><MdAdd aria-hidden /> Log exercise</Link>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {COLUMNS.map(c => (
                <th
                  key={c.key}
                  aria-sort={sort.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  <button type="button" onClick={() => toggleSort(c.key)}>
                    {c.label}
                    {sort.key === c.key &&
                      (sort.dir === 'asc' ? <MdArrowUpward aria-hidden /> : <MdArrowDownward aria-hidden />)}
                  </button>
                </th>
              ))}
              <th><span hidden>Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(exercise => (
              <Exercise key={exercise._id} exercise={exercise} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="empty">No exercises match “{query}”.</p>}
      </div>
    </>
  );
}

export default ExerciseList;
