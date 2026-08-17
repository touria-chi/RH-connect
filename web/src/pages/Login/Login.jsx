import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Logo from '../../components/Logo';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userData = await login(email, password);
      if (userData.mustChangePassword) {
        navigate('/change-password');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Panneau de marque — visible sur desktop, masqué sur mobile */}
      <aside className="auth-brand-panel">
        <div className="auth-brand-content">
          <Logo size={44} />
          <h2>La gestion RH de votre équipe, simplifiée.</h2>
          <p>
            Congés, présences, contrats et rôles : tout votre pôle RH centralisé
            dans un seul espace, accessible sur ordinateur comme sur mobile.
          </p>
        </div>

        <div className="auth-brand-card">
          <span className="stat-label">Taux de complétion des dossiers</span>
          <div className="stat-value">72%</div>
          <div className="stat-bar">
            <div className="stat-bar-fill" />
          </div>
        </div>

        <span className="auth-brand-footer">© {new Date().getFullYear()} RH Connect — Tous droits réservés</span>
      </aside>

      {/* Panneau formulaire */}
      <div className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="mobile-only-logo" style={{ marginBottom: 24 }}>
              <Logo />
            </div>
            <span className="eyebrow">Espace employé</span>
            <h1>Connexion</h1>
            <p>Entrez vos identifiants pour accéder à votre espace RH Connect.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <Input
              label="Adresse email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@entreprise.com"
              required
            />
            <Input
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            {error && <div className="form-error-banner">{error}</div>}

            <Button type="submit" variant="primary" loading={loading}>
              Se connecter
            </Button>
          </form>

          <p className="auth-footnote">
            Accès perdu ou compte bloqué ? Contactez votre administrateur RH.
          </p>
        </div>
      </div>
    </div>
  );
}