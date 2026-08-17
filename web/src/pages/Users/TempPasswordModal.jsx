import { useState } from 'react';
import Modal from '../../components/Modal';
import Button from '../../components/Button';

export default function TempPasswordModal({ createdUser, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(createdUser.temporaryPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // silencieux : le mot de passe reste visible à l'écran pour copie manuelle
    }
  };

  return (
    <Modal title="Utilisateur créé" onClose={onClose}>
      <p style={{ marginBottom: 18 }}>
        Communiquez ces identifiants à <strong>{createdUser.email}</strong>. Un changement
        de mot de passe lui sera demandé à la première connexion.
      </p>

      <div className="temp-credentials">
        <div className="temp-credentials-row">
          <span className="temp-credentials-label">Email</span>
          <span className="temp-credentials-value">{createdUser.email}</span>
        </div>
        <div className="temp-credentials-row">
          <span className="temp-credentials-label">Mot de passe temporaire</span>
          <span className="temp-credentials-value temp-credentials-password">
            {createdUser.temporaryPassword}
          </span>
        </div>
      </div>

      <div className="modal-actions">
        <Button variant="secondary" onClick={handleCopy}>
          {copied ? 'Copié ✓' : 'Copier le mot de passe'}
        </Button>
        <Button variant="primary" onClick={onClose}>
          Terminer
        </Button>
      </div>
    </Modal>
  );
}