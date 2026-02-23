import { NavLink } from "react-router-dom";
import { sustainabilityData } from "../data/sustainabilityData";

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Sidebar Navigation">
      <nav>
        <NavLink to="/" className="nav-item">
          🏠 Home
        </NavLink>

        <p className="sidebar-title">Categories</p>

        {sustainabilityData.map(category => (
          <NavLink
            key={category.id}
            to={`/category/${category.id}`}
            className="nav-item"
          >
            🌱 {category.title}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}