import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';
import Logo from './Logo';

const ROLE_LINKS = {
  ADMIN: [{ to: '/dashboard', label: 'Tableau de bord' }, { to: '/users', label: 'Utilisateurs' }],
  RH: [{ to: '/dashboard', label: 'Tableau de bord' }, { to: '/users', label: 'Utilisateurs' }],
  MANAGER: [{ to: '/dashboard', label: 'Tableau de bord' }, { to: '/equipe', label: 'Mon équipe' }],
  EMPLOYE: [{ to: '/dashboard', label: 'Tableau de bord' }],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const links = ROLE_LINKS[user.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Logo size={32} />
        {links.map((link) => (
          <Link key={link.to} to={link.to}>{link.label}</Link>
        ))}
      </div>
      <div className="navbar-user">
        <span>{user.email} ({user.role})</span>
        <Button variant="secondary" onClick={handleLogout}>Déconnexion</Button>
      </div>
    </nav>
  );
}