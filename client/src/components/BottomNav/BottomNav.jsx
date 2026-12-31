import { NavLink } from "react-router-dom";
import "./BottomNav.css";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" end>
        Home
      </NavLink>
      <NavLink to="/schedule" end>
        Classes
      </NavLink>
      <NavLink to="/profile" end>
        Profile
      </NavLink>
    </nav>
  );
}
