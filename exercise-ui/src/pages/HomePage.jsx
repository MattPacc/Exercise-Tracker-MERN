import { useEffect, useState } from 'react';
import ExerciseList from '../components/ExerciseList';
import StatsBar from '../components/StatsBar';
import { deleteExercise, listExercises } from '../api';
import { useToast } from '../toast';

function HomePage() {
  const [exercises, setExercises] = useState(null);
  const [error, setError] = useState(false);
  const showToast = useToast();

  useEffect(() => {
    listExercises()
      .then(data => setExercises(Array.isArray(data) ? data : []))
      .catch(() => setError(true));
  }, []);

  const onDelete = async exercise => {
    try {
      await deleteExercise(exercise._id);
      setExercises(current => current.filter(e => e._id !== exercise._id));
      showToast(`Deleted ${exercise.name}`);
    } catch {
      showToast(`Couldn't delete ${exercise.name}`, 'error');
    }
  };

  return (
    <>
      {exercises && exercises.length > 0 && <StatsBar exercises={exercises} />}

      <section className="card">
        <h2>Your workouts</h2>
        <p className="subtitle">Click a column to sort. Edit or delete any entry from its row.</p>

        {error ? (
          <p className="empty">Couldn't reach the server. Is the API running on port 3000?</p>
        ) : exercises === null ? (
          <div aria-busy="true" aria-label="Loading">
            <div className="skeleton" /><div className="skeleton" /><div className="skeleton" />
          </div>
        ) : (
          <ExerciseList exercises={exercises} onDelete={onDelete} />
        )}
      </section>
    </>
  );
}

export default HomePage;
