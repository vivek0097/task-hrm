import { NavLink } from "react-router-dom";

const NavItem = ({to, children}) => (
  <NavLink
    to={to}
    className={({isActive}) => `block px-3 py-2 rounded ${isActive ? 'bg-red-50 border-l-4 border-red-500 text-red-700' : 'text-gray-700'}`}
  >
    {children}
  </NavLink>
);

export default function Sidebar(){
  return (
    <div className="bg-gray-100 p-4 rounded shadow-sm">
      <h3 className="text-red-600 font-bold text-lg text-center mb-3">Menu</h3>
      <nav className="space-y-1">
        <NavItem to="/">Dashboard</NavItem>
        <NavItem to="/employees">Employees</NavItem>
        <NavItem to="/projects">Projects</NavItem>
        <NavItem to="/reports">Reports</NavItem>
        <NavItem to="/settings">Settings</NavItem>
      </nav>
    </div>
  );
}
