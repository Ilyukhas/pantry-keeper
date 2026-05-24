import React from 'react';
import { FaPlus, FaTags, FaTrash } from 'react-icons/fa';

const CategoriesSection = ({
    categories,
    items,
    categoryName,
    setCategoryName,
    saving,
    onCreateCategory,
    onDeleteCategory,
}) => (
    <section className="split-grid">
        <div className="card-panel">
            <div className="section-heading">
                <div>
                    <span>Категории</span>
                    <h2>Группируйте предметы</h2>
                </div>
            </div>
            <form className="inline-form" onSubmit={onCreateCategory}>
                <input
                    value={categoryName}
                    onChange={(event) => setCategoryName(event.target.value)}
                    placeholder="Например: Консервы, Инструменты, Бытовая химия"
                />
                <button className="primary-btn" type="submit" disabled={saving}>
                    <FaPlus /> Добавить
                </button>
            </form>
        </div>

        <div className="card-panel list-panel">
            {categories.length === 0 ? (
                <div className="empty-list compact">
                    <FaTags />
                    <h3>Категорий пока нет</h3>
                    <p>Создайте категорию и используйте её в карточке предмета.</p>
                </div>
            ) : categories.map((category) => (
                <div key={category.id} className="list-row">
                    <div>
                        <strong>{category.name}</strong>
                        <span>{items.filter((item) => item.category?.id === category.id).length} предметов</span>
                    </div>
                    <button className="icon-btn danger" type="button" onClick={() => onDeleteCategory(category)}>
                        <FaTrash />
                    </button>
                </div>
            ))}
        </div>
    </section>
);

export default CategoriesSection;
