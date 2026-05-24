import React from 'react';
import { FaSave } from 'react-icons/fa';
import Modal from './common/Modal';

const ItemModal = ({
    mode,
    itemForm,
    setItemForm,
    categories,
    locations,
    saving,
    onClose,
    onSubmit,
}) => (
    <Modal
        title={mode === 'edit' ? 'Редактировать предмет' : 'Добавить предмет'}
        subtitle="Название обязательно, остальные поля можно заполнить позже."
        onClose={onClose}
    >
        <form className="stack-form modal-form" onSubmit={onSubmit}>
            <label>
                Название *
                <input
                    value={itemForm.name}
                    onChange={(event) => setItemForm((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="Например: Рис басмати"
                    autoFocus
                />
            </label>

            <label>
                Описание
                <textarea
                    rows="3"
                    value={itemForm.description}
                    onChange={(event) => setItemForm((prev) => ({ ...prev, description: event.target.value }))}
                    placeholder="Количество, заметки, производитель"
                />
            </label>

            <label>
                Срок годности
                <input
                    type="date"
                    value={itemForm.expirationDate}
                    onChange={(event) => setItemForm((prev) => ({ ...prev, expirationDate: event.target.value }))}
                />
            </label>

            <div className="form-grid-two">
                <label>
                    Категория
                    <select
                        value={itemForm.categoryId}
                        onChange={(event) => setItemForm((prev) => ({ ...prev, categoryId: event.target.value }))}
                    >
                        <option value="">Без категории</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                </label>

                <label>
                    Место хранения
                    <select
                        value={itemForm.locationId}
                        onChange={(event) => setItemForm((prev) => ({ ...prev, locationId: event.target.value }))}
                    >
                        <option value="">Без места</option>
                        {locations.map((location) => (
                            <option key={location.id} value={location.id}>{location.name}</option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="modal-actions">
                <button className="secondary-btn" type="button" onClick={onClose}>Отмена</button>
                <button className="primary-btn" type="submit" disabled={saving}>
                    {saving ? <span className="spinner small" /> : <FaSave />}
                    {mode === 'edit' ? 'Сохранить' : 'Добавить'}
                </button>
            </div>
        </form>
    </Modal>
);

export default ItemModal;
