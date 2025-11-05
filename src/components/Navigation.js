import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#f0f0f0' }}>
      <Link to="/" style={{ margin: '0 1rem' }}>Accueil</Link>
      <Link to="/a-propos" style={{ margin: '0 1rem' }}>Contacts</Link>
    </nav>
  );
}

export default Navigation;