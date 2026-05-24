import React from 'react';
import { FaEdit, FaMapMarkerAlt, FaPlus, FaSave, FaTrash } from 'react-icons/fa';

const LocationsSection = ({
    locations,
    items,
    locationForm,
    setLocationForm,
    editingLocation,
    setEditingLocation,
    saving,
    onCreateLocation,
    onRenameLocation,
    onStartRenameLocation,
    onDeleteLocation,
}) => (
    <section className="split-grid">
        <div className="card-panel">
            <div className="section-heading">
                <div>
                    <span>Места хранения</span>
                    <h2>Стеллажи, полки, коробки</h2>
                </div>
            </div>
            <form className="stack-form" onSubmit={onCreateLocation}>
                <label>
                    Название
                    <input
                        value={locationForm.name}
                        onChange={(event) => setLocationForm((prev) => ({ ...prev, name: event.target.value }))}
                        placeholder="Например: Полка 1"
                    />
                </label>
                <label>
                    Родительское место
                    <select
                        value={locationForm.parentId}
                        onChange={(event) => setLocationForm((prev) => ({ ...prev, parentId: event.target.value }))}
                    >
                        <option value="">Без родителя</option>
                        {locations.map((location) => (
                            <option key={location.id} value={location.id}>{location.name}</option>
                        ))}
                    </select>
                </label>
                <button className="primary-btn wide" type="submit" disabled={saving}>
                    <FaPlus /> Создать место
                </button>
            </form>
        </div>

        <div className="card-panel list-panel">
            {editingLocation && (
                <form className="rename-box" onSubmit={onRenameLocation}>
                    <input
                        value={editingLocation.name}
                        onChange={(event) => setEditingLocation((prev) => ({ ...prev, name: event.target.value }))}
                        autoFocus
                    />
                    <button className="primary-btn" type="submit" disabled={saving}><FaSave /> Сохранить</button>
                    <button className="secondary-btn" type="button" onClick={() => setEditingLocation(null)}>Отмена</button>
                </form>
            )}

            {locations.length === 0 ? (
                <div className="empty-list compact">
                    <FaMapMarkerAlt />
                    <h3>Места не созданы</h3>
                    <p>Добавьте места хранения, чтобы быстро находить предметы.</p>
                </div>
            ) : locations.map((location) => (
                <div key={location.id} className="list-row">
                    <div>
                        <strong>{location.name}</strong>
                        <span>Уровень {location.level || 1} · {items.filter((item) => item.location?.id === location.id).length} предметов</span>
                    </div>
                    <div className="row-actions">
                        <button className="icon-btn" type="button" onClick={() => onStartRenameLocation(location)}>
                            <FaEdit />
                        </button>
                        <button className="icon-btn danger" type="button" onClick={() => onDeleteLocation(location)}>
                            <FaTrash />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </section>
);

export default LocationsSection;
