import { Link } from 'react-router-dom';
import '../styles/App.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <h1>HealthCare</h1>
      </Link>
    </nav>
  );
};

export default Navbar;