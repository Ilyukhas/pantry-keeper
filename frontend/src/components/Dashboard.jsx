import React from 'react';
import { useDashboard } from './dashboard/hooks/useDashboard';
import PageLoader from './dashboard/common/PageLoader';
import Topbar from './dashboard/Topbar';
import PantrySidebar from './dashboard/PantrySidebar';
import DashboardContent from './dashboard/DashboardContent';
import ItemModal from './dashboard/ItemModal';

const Dashboard = () => {
    const dashboard = useDashboard();

    if (dashboard.pageLoading) {
        return <PageLoader text="Загружаем кладовки..." />;
    }

    return (
        <div className="dashboard-page">
            <Topbar user={dashboard.user} onLogout={dashboard.handleLogout} />

            <div className="dashboard-layout">
                <PantrySidebar
                    pantries={dashboard.pantries}
                    selectedPantryId={dashboard.selectedPantryId}
                    pantryForm={dashboard.pantryForm}
                    setPantryForm={dashboard.setPantryForm}
                    saving={dashboard.saving}
                    onSelectPantry={dashboard.setSelectedPantryId}
                    onCreatePantry={dashboard.createPantry}
                />

                <main className="content-area">
                    <DashboardContent dashboard={dashboard} />
                </main>
            </div>

            {dashboard.itemModal.open && (
                <ItemModal
                    mode={dashboard.itemModal.mode}
                    itemForm={dashboard.itemForm}
                    setItemForm={dashboard.setItemForm}
                    categories={dashboard.categories}
                    locations={dashboard.locations}
                    saving={dashboard.saving}
                    onClose={dashboard.closeItemModal}
                    onSubmit={dashboard.submitItem}
                />
            )}
        </div>
    );
};

export default Dashboard;
