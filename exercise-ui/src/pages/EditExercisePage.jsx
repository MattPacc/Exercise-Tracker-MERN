import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import ExerciseForm from '../components/ExerciseForm';
import { getExercise, updateExercise } from '../api';
import { useToast } from '../toast';

/** Loads the exercise by the ID in the URL, so the page survives a refresh or a shared link. */
function EditExercisePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const [exercise, setExercise] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getExercise(id).then(setExercise).catch(() => setNotFound(true));
  }, [id]);

  const saveExercise = async changes => {
    try {
      await updateExercise(id, changes);
      showToast(`Saved ${changes.name}`);
      navigate('/');
    } catch {
      showToast("Couldn't save your changes. Check the values and try again.", 'error');
    }
  };

  return (
    <section className="card">
      <h2>Edit exercise</h2>
      {notFound ? (
        <div className="empty">
          <p>That exercise doesn't exist anymore.</p>
          <Link to="/" className="btn ghost">Back to workouts</Link>
        </div>
      ) : exercise === null ? (
        <div aria-busy="true" aria-label="Loading"><div className="skeleton" /><div className="skeleton" /></div>
      ) : (
        <>
          <p className="subtitle">Update any field, then save.</p>
          <ExerciseForm initial={exercise} submitLabel="Save changes" onSubmit={saveExercise} />
        </>
      )}
    </section>
  );
}

export default EditExercisePage;
