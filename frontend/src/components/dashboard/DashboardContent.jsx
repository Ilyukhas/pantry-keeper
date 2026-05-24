import React from 'react';
import EmptyDashboard from './EmptyDashboard';
import HeroPanel from './HeroPanel';
import StatsGrid from './StatsGrid';
import DashboardTabs from './DashboardTabs';
import ItemsSection from './ItemsSection';
import CategoriesSection from './CategoriesSection';
import LocationsSection from './LocationsSection';
import SettingsSection from './SettingsSection';

const DashboardContent = ({ dashboard }) => {
    const {
        selectedPantry,
        dataLoading,
        saving,
        items,
        categories,
        locations,
        stats,
        activeTab,
        settingsForm,
        categoryName,
        locationForm,
        editingLocation,
        filters,
        filteredItems,
        setActiveTab,
        setSettingsForm,
        setCategoryName,
        setLocationForm,
        setEditingLocation,
        setFilters,
        updatePantry,
        deletePantry,
        createCategory,
        deleteCategory,
        createLocation,
        startRenameLocation,
        renameLocation,
        deleteLocation,
        openCreateItem,
        openEditItem,
        deleteItem,
        refreshCurrentPantry,
    } = dashboard;

    if (!selectedPantry) {
        return <EmptyDashboard />;
    }

    return (
        <>
            <HeroPanel
                pantry={selectedPantry}
                dataLoading={dataLoading}
                onRefresh={refreshCurrentPantry}
                onCreateItem={openCreateItem}
            />

            <StatsGrid stats={stats} />

            <DashboardTabs activeTab={activeTab} onChange={setActiveTab} />

            {activeTab === 'items' && (
                <ItemsSection
                    filters={filters}
                    setFilters={setFilters}
                    categories={categories}
                    locations={locations}
                    dataLoading={dataLoading}
                    filteredItems={filteredItems}
                    onCreateItem={openCreateItem}
                    onEditItem={openEditItem}
                    onDeleteItem={deleteItem}
                />
            )}

            {activeTab === 'categories' && (
                <CategoriesSection
                    categories={categories}
                    items={items}
                    categoryName={categoryName}
                    setCategoryName={setCategoryName}
                    saving={saving}
                    onCreateCategory={createCategory}
                    onDeleteCategory={deleteCategory}
                />
            )}

            {activeTab === 'locations' && (
                <LocationsSection
                    locations={locations}
                    items={items}
                    locationForm={locationForm}
                    setLocationForm={setLocationForm}
                    editingLocation={editingLocation}
                    setEditingLocation={setEditingLocation}
                    saving={saving}
                    onCreateLocation={createLocation}
                    onRenameLocation={renameLocation}
                    onStartRenameLocation={startRenameLocation}
                    onDeleteLocation={deleteLocation}
                />
            )}

            {activeTab === 'settings' && (
                <SettingsSection
                    settingsForm={settingsForm}
                    setSettingsForm={setSettingsForm}
                    saving={saving}
                    onUpdatePantry={updatePantry}
                    onDeletePantry={deletePantry}
                />
            )}
        </>
    );
};

export default DashboardContent;
