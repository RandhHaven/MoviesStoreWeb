// src/pages/PlansAdminPage.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { PageSection } from '@/components/PageSection';
import { DeletePlanDialog } from '@/features/commerce/components/DeletePlanDialog';
import { PlanFormDialog } from '@/features/commerce/components/PlanFormDialog';
import { PlanStatusDialog } from '@/features/commerce/components/PlanStatusDialog';
import { PlansTable } from '@/features/commerce/components/PlansTable';
import { usePlansAdmin } from '@/features/commerce/hooks/usePlansAdmin';

const PlansAdminPage = () => {
  const page = usePlansAdmin();
  const { plans, formDialog, statusDialog, deleteDialog, notice, closeDialog } = page;

  return (
    <PageSection
      title="Planes"
      subtitle="Define qué se ofrece a los consumidores. Un plan en uso no se borra: se desactiva."
      actions={
        <Button variant="primary" onClick={page.openCreate}>
          Nuevo plan
        </Button>
      }
    >
      {notice && (
        <Alert variant="success" onClose={page.dismissNotice}>
          {notice}
        </Alert>
      )}

      {plans.length > 0 ? (
        <PlansTable
          plans={plans}
          onEdit={page.openEdit}
          onChangeStatus={page.openStatus}
          onDelete={page.openDelete}
        />
      ) : (
        <EmptyState title="Todavía no hay planes" text="Sin planes, nadie puede suscribirse." />
      )}

      {formDialog && <PlanFormDialog plan={formDialog.plan} onClose={closeDialog} onSaved={page.handleSaved} />}
      {statusDialog && (
        <PlanStatusDialog plan={statusDialog.plan} onClose={closeDialog} onSaved={page.handleStatusSaved} />
      )}
      {deleteDialog && (
        <DeletePlanDialog
          plan={deleteDialog.plan}
          onClose={closeDialog}
          onDeleted={page.handleDeleted}
          onDeactivated={page.handleStatusSaved}
        />
      )}
    </PageSection>
  );
};

export default PlansAdminPage;
