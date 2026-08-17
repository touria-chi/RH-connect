import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { changePassword } from '../../api/authApi';
import { useAuth } from '../../hooks/useAuth';
import Logo from '../../components/Logo';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, setUserMustChangePassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await changePassword(currentPassword, newPassword);
      setUserMustChangePassword(false);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du changement de mot de passe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <aside className="auth-brand-panel">
        <div className="auth-brand-content">
          <Logo size={44} />
          <h2>Sécurisez votre compte avant de continuer.</h2>
          <p>
            Pour votre première connexion, choisissez un nouveau mot de passe
            personnel que vous seul connaissez.
          </p>
        </div>
        <span className="auth-brand-footer">© {new Date().getFullYear()} RH Connect — Tous droits réservés</span>
      </aside>

      <div className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="mobile-only-logo" style={{ marginBottom: 24 }}>
              <Logo />
            </div>
            <span className="eyebrow">Dernière étape</span>
            <h1>Nouveau mot de passe</h1>
            <p>
              Bonjour {user?.email}, définissez un nouveau mot de passe avant de continuer.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <Input
              label="Mot de passe actuel"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Input
              label="Nouveau mot de passe"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            {error && <div className="form-error-banner">{error}</div>}

            <Button type="submit" variant="primary" loading={loading}>
              Valider
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}