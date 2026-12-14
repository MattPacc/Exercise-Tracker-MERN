import { NavLink } from 'react-router';

function Navigation() {
  return (
    <nav aria-label="Main">
      <NavLink to="/" end>Workouts</NavLink>
      <NavLink to="/add">Log exercise</NavLink>
    </nav>
  );
}

export default Navigation;
