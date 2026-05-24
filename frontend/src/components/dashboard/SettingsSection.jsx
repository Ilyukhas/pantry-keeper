import React from 'react';
import { FaSave, FaTrash } from 'react-icons/fa';

const SettingsSection = ({
    settingsForm,
    setSettingsForm,
    saving,
    onUpdatePantry,
    onDeletePantry,
}) => (
    <section className="card-panel settings-panel">
        <div className="section-heading">
            <div>
                <span>Настройки</span>
                <h2>Параметры кладовки</h2>
            </div>
        </div>

        <form className="stack-form" onSubmit={onUpdatePantry}>
            <label>
                Название
                <input
                    value={settingsForm.name}
                    onChange={(event) => setSettingsForm((prev) => ({ ...prev, name: event.target.value }))}
                />
            </label>
            <label>
                Описание
                <textarea
                    rows="4"
                    value={settingsForm.description}
                    onChange={(event) => setSettingsForm((prev) => ({ ...prev, description: event.target.value }))}
                />
            </label>
            <div className="settings-actions">
                <button className="primary-btn" type="submit" disabled={saving}>
                    <FaSave /> Сохранить
                </button>
                <button className="danger-btn" type="button" onClick={onDeletePantry} disabled={saving}>
                    <FaTrash /> Удалить кладовку
                </button>
            </div>
        </form>
    </section>
);

export default SettingsSection;
