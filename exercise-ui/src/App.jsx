import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router';
import { MdFitnessCenter } from 'react-icons/md';
import HomePage from './pages/HomePage';
import AddExercisePage from './pages/AddExercisePage';
import EditExercisePage from './pages/EditExercisePage';
import Navigation from './components/Navigation';
import { ToastProvider } from './toast';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <div className="shell">
          <header className="topbar">
            <Link to="/" className="brand">
              <span className="brand-mark"><MdFitnessCenter aria-hidden /></span>
              <span>
                <h1>Exercise Tracker</h1>
                <p>Log your lifts. Watch the numbers climb.</p>
              </span>
            </Link>
            <Navigation />
          </header>

          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/add" element={<AddExercisePage />} />
              <Route path="/edit/:id" element={<EditExercisePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer>© {new Date().getFullYear()} Matthew Paccione</footer>
        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
