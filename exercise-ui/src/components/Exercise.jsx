import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { MdDeleteOutline, MdEdit } from 'react-icons/md';
import { formatDate } from '../api';

/** One table row. Delete needs a second click within 3 seconds to confirm. */
function Exercise({ exercise, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 3000);
    return () => clearTimeout(timer);
  }, [confirming]);

  return (
    <tr>
      <td className="name">{exercise.name}</td>
      <td>{exercise.reps}</td>
      <td>{exercise.weight} <span className="pill">{exercise.unit}</span></td>
      <td>{formatDate(exercise.date)}</td>
      <td className="actions">
        <Link
          to={`/edit/${encodeURIComponent(exercise._id)}`}
          className="icon-btn"
          aria-label={`Edit ${exercise.name}`}
          title="Edit"
        >
          <MdEdit aria-hidden />
        </Link>
        <button
          type="button"
          className={`icon-btn danger${confirming ? ' confirm' : ''}`}
          aria-label={confirming ? `Confirm delete ${exercise.name}` : `Delete ${exercise.name}`}
          title={confirming ? 'Click again to delete' : 'Delete'}
          onClick={() => (confirming ? onDelete(exercise) : setConfirming(true))}
        >
          <MdDeleteOutline aria-hidden />
        </button>
      </td>
    </tr>
  );
}

export default Exercise;
