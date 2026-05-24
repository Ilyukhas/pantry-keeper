import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { getApiErrorMessage } from '../../../api/axios';
import { useAuth } from '../../../context/AuthContext';
import {
    emptyItemForm,
    getDaysLeft,
    getStatusMeta,
    normalize,
    toId,
} from '../utils/dashboardUtils.jsx';

const defaultFilters = {
    query: '',
    status: 'ALL',
    categoryId: '',
    locationId: '',
};

export const useDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [pantries, setPantries] = useState([]);
    const [selectedPantryId, setSelectedPantryId] = useState(null);
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [locations, setLocations] = useState([]);

    const [pageLoading, setPageLoading] = useState(true);
    const [dataLoading, setDataLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('items');

    const [pantryForm, setPantryForm] = useState({ name: '', description: '' });
    const [settingsForm, setSettingsForm] = useState({ name: '', description: '' });
    const [categoryName, setCategoryName] = useState('');
    const [locationForm, setLocationForm] = useState({ name: '', parentId: '' });
    const [editingLocation, setEditingLocation] = useState(null);

    const [filters, setFilters] = useState(defaultFilters);
    const [itemModal, setItemModal] = useState({ open: false, mode: 'create' });
    const [itemForm, setItemForm] = useState(emptyItemForm);

    const selectedPantry = useMemo(
        () => pantries.find((pantry) => pantry.id === Number(selectedPantryId)) || null,
        [pantries, selectedPantryId]
    );

    const loadPantries = async () => {
        setPageLoading(true);
        try {
            const response = await api.get('/pantries');
            const list = Array.isArray(response.data) ? response.data : [];

            setPantries(list);
            setSelectedPantryId((prev) => {
                if (prev && list.some((pantry) => pantry.id === Number(prev))) {
                    return Number(prev);
                }
                return list[0]?.id || null;
            });
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось загрузить кладовки'));
        } finally {
            setPageLoading(false);
        }
    };

    const loadPantryDetails = async (pantryId) => {
        if (!pantryId) {
            setItems([]);
            setCategories([]);
            setLocations([]);
            return;
        }

        setDataLoading(true);
        try {
            const [itemsResponse, categoriesResponse, locationsResponse] = await Promise.all([
                api.get(`/items/pantry/${pantryId}`),
                api.get(`/categories/pantry/${pantryId}`),
                api.get(`/locations/pantry/${pantryId}`),
            ]);

            setItems(Array.isArray(itemsResponse.data) ? itemsResponse.data : []);
            setCategories(Array.isArray(categoriesResponse.data) ? categoriesResponse.data : []);
            setLocations(Array.isArray(locationsResponse.data) ? locationsResponse.data : []);
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось загрузить данные кладовки'));
        } finally {
            setDataLoading(false);
        }
    };

    useEffect(() => {
        loadPantries();
    }, []);

    useEffect(() => {
        loadPantryDetails(selectedPantryId);
        setFilters(defaultFilters);
        setActiveTab('items');
    }, [selectedPantryId]);

    useEffect(() => {
        setSettingsForm({
            name: selectedPantry?.name || '',
            description: selectedPantry?.description || '',
        });
    }, [selectedPantry]);

    const stats = useMemo(() => {
        const expired = items.filter((item) => getStatusMeta(item).key === 'EXPIRED').length;
        const expiringSoon = items.filter((item) => getStatusMeta(item).key === 'EXPIRING').length;

        return {
            total: items.length,
            active: items.length - expired,
            expired,
            expiringSoon,
        };
    }, [items]);

    const filteredItems = useMemo(() => {
        const query = normalize(filters.query);

        return items
            .filter((item) => {
                const status = getStatusMeta(item).key;
                const matchesQuery = !query
                    || normalize(item.name).includes(query)
                    || normalize(item.description).includes(query)
                    || normalize(item.category?.name).includes(query)
                    || normalize(item.location?.name).includes(query);

                const matchesStatus = filters.status === 'ALL' || filters.status === status;
                const matchesCategory = !filters.categoryId || item.category?.id === Number(filters.categoryId);
                const matchesLocation = !filters.locationId || item.location?.id === Number(filters.locationId);

                return matchesQuery && matchesStatus && matchesCategory && matchesLocation;
            })
            .sort((a, b) => {
                const aDays = getDaysLeft(a.expirationDate);
                const bDays = getDaysLeft(b.expirationDate);

                if (aDays === null && bDays === null) return a.name.localeCompare(b.name, 'ru');
                if (aDays === null) return 1;
                if (bDays === null) return -1;
                return aDays - bDays;
            });
    }, [items, filters]);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const createPantry = async (event) => {
        event.preventDefault();
        const name = pantryForm.name.trim();

        if (!name) {
            toast.error('Введите название кладовки');
            return;
        }

        setSaving(true);
        try {
            const response = await api.post('/pantries', {
                name,
                description: pantryForm.description.trim(),
            });

            setPantries((prev) => [...prev, response.data]);
            setSelectedPantryId(response.data.id);
            setPantryForm({ name: '', description: '' });
            toast.success('Кладовка создана');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось создать кладовку'));
        } finally {
            setSaving(false);
        }
    };

    const updatePantry = async (event) => {
        event.preventDefault();
        if (!selectedPantryId) return;

        const name = settingsForm.name.trim();
        if (!name) {
            toast.error('Название кладовки не может быть пустым');
            return;
        }

        setSaving(true);
        try {
            const response = await api.put(`/pantries/${selectedPantryId}`, {
                name,
                description: settingsForm.description.trim(),
            });

            setPantries((prev) => prev.map((pantry) => (pantry.id === selectedPantryId ? response.data : pantry)));
            toast.success('Кладовка обновлена');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось обновить кладовку'));
        } finally {
            setSaving(false);
        }
    };

    const deletePantry = async () => {
        if (!selectedPantryId || !selectedPantry) return;

        const confirmed = window.confirm(`Удалить кладовку «${selectedPantry.name}» вместе со всеми данными?`);
        if (!confirmed) return;

        setSaving(true);
        try {
            await api.delete(`/pantries/${selectedPantryId}`);
            const nextPantries = pantries.filter((pantry) => pantry.id !== selectedPantryId);

            setPantries(nextPantries);
            setSelectedPantryId(nextPantries[0]?.id || null);
            toast.success('Кладовка удалена');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось удалить кладовку'));
        } finally {
            setSaving(false);
        }
    };

    const createCategory = async (event) => {
        event.preventDefault();
        if (!selectedPantryId) return;

        const name = categoryName.trim();
        if (!name) {
            toast.error('Введите название категории');
            return;
        }

        setSaving(true);
        try {
            const response = await api.post(`/categories/pantry/${selectedPantryId}`, { name });

            setCategories((prev) => [...prev, response.data]);
            setCategoryName('');
            toast.success('Категория создана');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось создать категорию'));
        } finally {
            setSaving(false);
        }
    };

    const deleteCategory = async (category) => {
        const confirmed = window.confirm(`Удалить категорию «${category.name}»?`);
        if (!confirmed) return;

        setSaving(true);
        try {
            await api.delete(`/categories/${category.id}/pantry/${selectedPantryId}`);
            setCategories((prev) => prev.filter((item) => item.id !== category.id));
            await loadPantryDetails(selectedPantryId);
            toast.success('Категория удалена');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось удалить категорию'));
        } finally {
            setSaving(false);
        }
    };

    const createLocation = async (event) => {
        event.preventDefault();
        if (!selectedPantryId) return;

        const name = locationForm.name.trim();
        if (!name) {
            toast.error('Введите название места');
            return;
        }

        setSaving(true);
        try {
            const response = await api.post(`/locations/pantry/${selectedPantryId}`, {
                name,
                parentId: toId(locationForm.parentId),
            });

            setLocations((prev) => [...prev, response.data]);
            setLocationForm({ name: '', parentId: '' });
            toast.success('Место хранения создано');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось создать место хранения'));
        } finally {
            setSaving(false);
        }
    };

    const startRenameLocation = (location) => {
        setEditingLocation({ id: location.id, name: location.name });
    };

    const renameLocation = async (event) => {
        event.preventDefault();
        if (!editingLocation) return;

        const name = editingLocation.name.trim();
        if (!name) {
            toast.error('Название места не может быть пустым');
            return;
        }

        setSaving(true);
        try {
            await api.put(`/locations/${editingLocation.id}`, null, { params: { name } });
            setLocations((prev) => prev.map((location) => (
                location.id === editingLocation.id ? { ...location, name } : location
            )));
            setEditingLocation(null);
            toast.success('Место хранения переименовано');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось переименовать место'));
        } finally {
            setSaving(false);
        }
    };

    const deleteLocation = async (location) => {
        const confirmed = window.confirm(`Удалить место «${location.name}»?`);
        if (!confirmed) return;

        setSaving(true);
        try {
            await api.delete(`/locations/${location.id}`);
            setLocations((prev) => prev.filter((item) => item.id !== location.id));
            await loadPantryDetails(selectedPantryId);
            toast.success('Место хранения удалено');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось удалить место хранения'));
        } finally {
            setSaving(false);
        }
    };

    const openCreateItem = () => {
        setItemForm(emptyItemForm);
        setItemModal({ open: true, mode: 'create' });
    };

    const openEditItem = (item) => {
        setItemForm({
            id: item.id,
            name: item.name || '',
            description: item.description || '',
            expirationDate: item.expirationDate || '',
            categoryId: item.category?.id ? String(item.category.id) : '',
            locationId: item.location?.id ? String(item.location.id) : '',
        });
        setItemModal({ open: true, mode: 'edit' });
    };

    const closeItemModal = () => {
        setItemModal({ open: false, mode: 'create' });
        setItemForm(emptyItemForm);
    };

    const submitItem = async (event) => {
        event.preventDefault();
        if (!selectedPantryId) return;

        const name = itemForm.name.trim();
        if (!name) {
            toast.error('Введите название предмета');
            return;
        }

        const payload = {
            name,
            description: itemForm.description.trim(),
            expirationDate: itemForm.expirationDate || null,
            categoryId: toId(itemForm.categoryId),
            locationId: toId(itemForm.locationId),
        };

        setSaving(true);
        try {
            if (itemModal.mode === 'edit' && itemForm.id) {
                await api.put(`/items/${itemForm.id}/pantry/${selectedPantryId}`, payload);
                toast.success('Предмет обновлён');
            } else {
                await api.post(`/items/pantry/${selectedPantryId}`, payload);
                toast.success('Предмет добавлен');
            }

            closeItemModal();
            await loadPantryDetails(selectedPantryId);
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось сохранить предмет'));
        } finally {
            setSaving(false);
        }
    };

    const deleteItem = async (item) => {
        const confirmed = window.confirm(`Удалить предмет «${item.name}»?`);
        if (!confirmed) return;

        setSaving(true);
        try {
            await api.delete(`/items/${item.id}/pantry/${selectedPantryId}`, {
                params: { reason: 'Удалено пользователем' },
            });
            setItems((prev) => prev.filter((current) => current.id !== item.id));
            toast.success('Предмет удалён');
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Не удалось удалить предмет'));
        } finally {
            setSaving(false);
        }
    };

    const refreshCurrentPantry = () => loadPantryDetails(selectedPantryId);

    return {
        user,
        pageLoading,
        dataLoading,
        saving,
        pantries,
        selectedPantryId,
        selectedPantry,
        items,
        categories,
        locations,
        stats,
        activeTab,
        pantryForm,
        settingsForm,
        categoryName,
        locationForm,
        editingLocation,
        filters,
        filteredItems,
        itemModal,
        itemForm,
        setSelectedPantryId,
        setActiveTab,
        setPantryForm,
        setSettingsForm,
        setCategoryName,
        setLocationForm,
        setEditingLocation,
        setFilters,
        setItemForm,
        handleLogout,
        createPantry,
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
        closeItemModal,
        submitItem,
        deleteItem,
        refreshCurrentPantry,
    };
};
