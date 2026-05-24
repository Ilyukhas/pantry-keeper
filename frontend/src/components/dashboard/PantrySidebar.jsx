import React from 'react';
import { FaPlus, FaWarehouse } from 'react-icons/fa';

const PantrySidebar = ({
    pantries,
    selectedPantryId,
    pantryForm,
    setPantryForm,
    saving,
    onSelectPantry,
    onCreatePantry,
}) => (
    <aside className="sidebar-card">
        <div className="section-heading compact">
            <div>
                <span>Кладовки</span>
                <h2>{pantries.length}</h2>
            </div>
        </div>

        <div className="pantry-list">
            {pantries.map((pantry) => (
                <button
                    key={pantry.id}
                    className={`pantry-item ${pantry.id === selectedPantryId ? 'active' : ''}`}
                    type="button"
                    onClick={() => onSelectPantry(pantry.id)}
                >
                    <FaWarehouse />
                    <span>{pantry.name}</span>
                </button>
            ))}
        </div>

        <form className="mini-form" onSubmit={onCreatePantry}>
            <h3>Новая кладовка</h3>
            <input
                value={pantryForm.name}
                onChange={(event) => setPantryForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="Название"
            />
            <textarea
                rows="3"
                value={pantryForm.description}
                onChange={(event) => setPantryForm((prev) => ({ ...prev, description: event.target.value }))}
                placeholder="Описание"
            />
            <button className="primary-btn wide" type="submit" disabled={saving}>
                <FaPlus /> Создать
            </button>
        </form>
    </aside>
);

export default PantrySidebar;
