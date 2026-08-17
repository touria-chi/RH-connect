import { useEffect, useMemo, useState } from 'react';
import Navbar from '../../components/Navbar';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import UserFormModal from './UserFormModal';
import TempPasswordModal from './TempPasswordModal';
import { listUsers, activateUser, deactivateUser } from '../../api/userApi';
import { ROLE_LABELS, ROLE_OPTIONS } from '../../utils/roles';

const ROLE_BADGE_TONE = {
  ADMIN: 'navy',
  RH: 'orange',
  MANAGER: 'mint',
  EMPLOYE: 'slate',
};

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [formModal, setFormModal] = useState(null); // { mode: 'create' | 'edit', user? }
  const [createdUser, setCreatedUser] = useState(null); // pour TempPasswordModal
  const [pendingId, setPendingId] = useState(null); // id en cours d'activation/désactivation

  const fetchUsers = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await listUsers();
      setUsers(data);
    } catch (err) {
      setLoadError("Impossible de charger la liste des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const fullName = `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase();
      const matchesSearch = fullName.includes(search.toLowerCase());
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'ACTIVE' && u.active) ||
        (statusFilter === 'INACTIVE' && !u.active);
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const handleToggleStatus = async (user) => {
    setPendingId(user.id);
    try {
      if (user.active) {
        await deactivateUser(user.id);
      } else {
        await activateUser(user.id);
      }
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, active: !u.active } : u))
      );
    } catch (err) {
      setLoadError("Impossible de modifier le statut de cet utilisateur");
    } finally {
      setPendingId(null);
    }
  };

  const handleFormSuccess = ({ type, user }) => {
    if (type === 'created') {
      setCreatedUser(user); // { id, email, temporaryPassword, role }
      fetchUsers();
    } else {
      setUsers((prev) => prev.map((u) => (u.id === user.id ? user : u)));
    }
    setFormModal(null);
  };

  return (
    <div>
      <Navbar />
      <div className="page-content">
        <div className="page-header-row">
          <div>
            <span className="eyebrow">Administration</span>
            <h1 style={{ marginTop: 10 }}>Utilisateurs</h1>
            <p>Gérez les comptes, leurs rôles et leur statut d'accès.</p>
          </div>
          <Button variant="primary" onClick={() => setFormModal({ mode: 'create' })}>
            + Nouvel utilisateur
          </Button>
        </div>

        <div className="filters-bar">
          <input
            className="filters-search"
            type="text"
            placeholder="Rechercher un nom ou un email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
            <option value="ALL">Tous les rôles</option>
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">Tous les statuts</option>
            <option value="ACTIVE">Actifs</option>
            <option value="INACTIVE">Désactivés</option>
          </select>
        </div>

        {loadError && <div className="form-error-banner" style={{ marginBottom: 16 }}>{loadError}</div>}

        <div className="table-card">
          <table className="users-table">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5} className="table-empty">Chargement...</td>
                </tr>
              )}

              {!loading && filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="table-empty">Aucun utilisateur trouvé</td>
                </tr>
              )}

              {!loading && filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td><Badge tone={ROLE_BADGE_TONE[u.role] || 'navy'}>{ROLE_LABELS[u.role] || u.role}</Badge></td>
                  <td>
                    <Badge tone={u.active ? 'success' : 'error'}>
                      {u.active ? 'Actif' : 'Désactivé'}
                    </Badge>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="table-link-btn"
                        onClick={() => setFormModal({ mode: 'edit', user: u })}
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        className={u.active ? 'table-link-btn danger' : 'table-link-btn success'}
                        disabled={pendingId === u.id}
                        onClick={() => handleToggleStatus(u)}
                      >
                        {pendingId === u.id
                          ? '...'
                          : u.active
                          ? 'Désactiver'
                          : 'Activer'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {formModal && (
        <UserFormModal
          mode={formModal.mode}
          user={formModal.user}
          onClose={() => setFormModal(null)}
          onSuccess={handleFormSuccess}
        />
      )}

      {createdUser && (
        <TempPasswordModal createdUser={createdUser} onClose={() => setCreatedUser(null)} />
      )}
    </div>
  );
}