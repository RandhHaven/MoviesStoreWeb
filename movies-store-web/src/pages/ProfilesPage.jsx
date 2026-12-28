// src/pages/ProfilesPage.jsx
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { AddProfileCard } from '@/features/profiles/components/AddProfileCard';
import { DeleteProfileDialog } from '@/features/profiles/components/DeleteProfileDialog';
import { ProfileCard } from '@/features/profiles/components/ProfileCard';
import { ProfileFormDialog } from '@/features/profiles/components/ProfileFormDialog';
import { useProfilesPage } from '@/features/profiles/hooks/useProfilesPage';
import './ProfilesPage.css';

const ProfilesPage = () => {
  const { logout } = useAuth();
  const page = useProfilesPage();
  const { profiles, canAdd, managing, formDialog, deleteDialog } = page;
  const isEmpty = profiles.length === 0;

  return (
    <div className="profiles-page">
      <h1 className="profiles-page-title">{managing ? 'Administrar perfiles' : '¿Quién está viendo?'}</h1>

      {isEmpty ? (
        <EmptyState title="Crea tu primer perfil" text="Cada perfil tiene su propia lista, su progreso y sus valoraciones.">
          <Button variant="danger" onClick={page.openCreate}>
            Crear perfil
          </Button>
        </EmptyState>
      ) : (
        <div className="profiles-page-list">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              managing={managing}
              onSelect={page.handleSelect}
              onEdit={page.openEdit}
              onDelete={page.openDelete}
            />
          ))}
          <AddProfileCard disabled={!canAdd} onClick={page.openCreate} />
        </div>
      )}

      {!isEmpty && !canAdd && (
        <p className="profiles-page-limit">Llegaste al máximo de perfiles de tu cuenta. La cantidad depende de tu plan.</p>
      )}

      <div className="profiles-page-actions">
        {!isEmpty && (
          <Button variant={managing ? 'primary' : 'default'} onClick={page.toggleManaging}>
            {managing ? 'Listo' : 'Administrar perfiles'}
          </Button>
        )}
        <Button onClick={logout}>Cerrar sesión</Button>
      </div>

      {formDialog && (
        <ProfileFormDialog profile={formDialog.profile} onClose={page.closeDialog} onSaved={page.handleSaved} />
      )}
      {deleteDialog && (
        <DeleteProfileDialog
          profile={deleteDialog.profile}
          onClose={page.closeDialog}
          onDeleted={page.handleDeleted}
        />
      )}
    </div>
  );
};

export default ProfilesPage;
