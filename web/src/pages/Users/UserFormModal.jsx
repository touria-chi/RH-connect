import { useState } from 'react';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { createUser, updateUser } from '../../api/userApi';
import { ROLE_OPTIONS } from '../../utils/roles';

// mode: 'create' | 'edit'
export default function UserFormModal({ mode, user, onClose, onSuccess }) {
  const isEdit = mode === 'edit';

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role, setRole] = useState(user?.role || 'EMPLOYE');
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (!firstName.trim()) next.firstName = 'Le prénom est obligatoire';
    if (!lastName.trim()) next.lastName = 'Le nom est obligatoire';
    if (!isEdit && !email.trim()) next.email = "L'email est obligatoire";
    if (!isEdit && email && !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Email invalide';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalError('');
    if (!validate()) return;

    setLoading(true);
    try {
      if (isEdit) {
        const updated = await updateUser(user.id, { firstName, lastName, role });
        onSuccess({ type: 'updated', user: updated });
      } else {
        const created = await createUser({ firstName, lastName, email, role });
        onSuccess({ type: 'created', user: created });
      }
    } catch (err) {
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) {
        setErrors(backendErrors);
      } else {
        setGlobalError(
          err.response?.data?.message || "Une erreur est survenue, veuillez réessayer"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? "Modifier l'utilisateur" : 'Nouvel utilisateur'}
      onClose={onClose}
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <Input
          label="Prénom"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errors.firstName}
          placeholder="Fatima"
          required
        />
        <Input
          label="Nom"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          error={errors.lastName}
          placeholder="El Amrani"
          required
        />

        {!isEdit && (
          <Input
            label="Adresse email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="fatima.elamrani@entreprise.com"
            required
          />
        )}
        {isEdit && (
          <div className="form-field">
            <label>Adresse email</label>
            <input value={user.email} disabled />
          </div>
        )}

        <div className="form-field">
          <label>Rôle</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {globalError && <div className="form-error-banner">{globalError}</div>}

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            {isEdit ? 'Enregistrer' : 'Créer'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}