import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/Navbar';

const ROLE_LABELS = {
  ADMIN: 'Administrateur',
  RH: 'Ressources Humaines',
  MANAGER: 'Manager',
  EMPLOYE: 'Employé',
};

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <Navbar />
      <div className="page-content">
        <span className="eyebrow">Tableau de bord</span>
        <h1 style={{ marginTop: 10 }}>Bienvenue, {user?.email}</h1>
        <p>Vous êtes connecté(e) en tant que {ROLE_LABELS[user?.role] || user?.role}.</p>
      </div>
    </div>
  );
}