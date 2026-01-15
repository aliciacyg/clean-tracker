import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <nav className="nav">
      <NavLink to="/today">Today</NavLink>
      <NavLink to="/tasks">Tasks</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </nav>
  );
}
