
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <NavLink 
        to="/" 
        style={({ isActive }) => ({ color: isActive ? 'red' : 'black' })}
      >
        בית
      </NavLink>
      
      <NavLink 
        to="/about" 
        style={({ isActive }) => ({ color: isActive ? 'red' : 'black' })}
      >
        אודות
      </NavLink>
      
      <NavLink 
        to="/characters" 
        style={({ isActive }) => ({ color: isActive ? 'red' : 'black' })}
      >
        דמויות
      </NavLink>
    </nav>
  );
};

export default Navbar;