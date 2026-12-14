// Small client for the exercise REST API, plus date helpers.
// The API stores dates as MM-DD-YY; the browser date picker uses YYYY-MM-DD.

async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

const exercisePath = id => `/exercises/${encodeURIComponent(id)}`;

export const listExercises = () => request('/exercises');
export const getExercise = id => request(exercisePath(id));
export const createExercise = exercise =>
  request('/exercises', { method: 'POST', body: JSON.stringify(exercise) });
export const updateExercise = (id, exercise) =>
  request(exercisePath(id), { method: 'PUT', body: JSON.stringify(exercise) });
export const deleteExercise = id => request(exercisePath(id), { method: 'DELETE' });

/** "2025-01-05" -> "01-05-25" */
export function toApiDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${month}-${day}-${year.slice(-2)}`;
}

/** "01-05-25" -> "2025-01-05" */
export function toIsoDate(apiDate = '') {
  const [month, day, year] = apiDate.split('-');
  if (!month || !day || !year) return '';
  return `20${year}-${month}-${day}`;
}

/** "01-05-25" -> "Jan 5, 2025" */
export function formatDate(apiDate) {
  const iso = toIsoDate(apiDate);
  const date = iso && new Date(`${iso}T00:00:00`);
  if (!date || Number.isNaN(date.getTime())) return apiDate;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export const todayIso = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
};

const KG_PER_LB = 0.45359237;

/** Weight in kilograms, whatever unit it was logged in. */
export const weightInKg = ({ weight, unit }) => (unit === 'lbs' ? weight * KG_PER_LB : weight);
