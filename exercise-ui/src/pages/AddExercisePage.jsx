import { useNavigate } from 'react-router';
import ExerciseForm from '../components/ExerciseForm';
import { createExercise } from '../api';
import { useToast } from '../toast';

function AddExercisePage() {
  const navigate = useNavigate();
  const showToast = useToast();

  const addExercise = async exercise => {
    try {
      await createExercise(exercise);
      showToast(`Logged ${exercise.name}`);
      navigate('/');
    } catch {
      showToast("Couldn't save that exercise. Check the values and try again.", 'error');
    }
  };

  return (
    <section className="card">
      <h2>Log an exercise</h2>
      <p className="subtitle">Record a set: what you did, how many reps, and how heavy.</p>
      <ExerciseForm submitLabel="Log exercise" onSubmit={addExercise} />
    </section>
  );
}

export default AddExercisePage;
