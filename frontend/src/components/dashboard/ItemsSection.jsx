import React from 'react';
import {
    FaBoxes,
    FaCalendarAlt,
    FaClock,
    FaEdit,
    FaFilter,
    FaMapMarkerAlt,
    FaPlus,
    FaSearch,
    FaTags,
    FaTrash,
} from 'react-icons/fa';
import { formatDate, getStatusMeta } from './utils/dashboardUtils.jsx';

const ItemsSection = ({
    filters,
    setFilters,
    categories,
    locations,
    dataLoading,
    filteredItems,
    onCreateItem,
    onEditItem,
    onDeleteItem,
}) => (
    <section className="card-panel">
        <div className="toolbar">
            <label className="search-box">
                <FaSearch />
                <input
                    value={filters.query}
                    onChange={(event) => setFilters((prev) => ({ ...prev, query: event.target.value }))}
                    placeholder="Поиск по названию, описанию, категории или месту"
                />
            </label>

            <div className="filter-row">
                <label>
                    <FaFilter />
                    <select
                        value={filters.status}
                        onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
                    >
                        <option value="ALL">Все статусы</option>
                        <option value="ACTIVE">Активные</option>
                        <option value="EXPIRING">Истекают скоро</option>
                        <option value="EXPIRED">Просроченные</option>
                    </select>
                </label>

                <select
                    value={filters.categoryId}
                    onChange={(event) => setFilters((prev) => ({ ...prev, categoryId: event.target.value }))}
                >
                    <option value="">Все категории</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>

                <select
                    value={filters.locationId}
                    onChange={(event) => setFilters((prev) => ({ ...prev, locationId: event.target.value }))}
                >
                    <option value="">Все места</option>
                    {locations.map((location) => (
                        <option key={location.id} value={location.id}>{location.name}</option>
                    ))}
                </select>
            </div>
        </div>

        {dataLoading ? (
            <div className="inline-loader"><div className="spinner" /> Загружаем предметы...</div>
        ) : filteredItems.length === 0 ? (
            <div className="empty-list">
                <FaBoxes />
                <h3>Предметы не найдены</h3>
                <p>Добавьте первый предмет или измените фильтры поиска.</p>
                <button className="primary-btn" type="button" onClick={onCreateItem}>
                    <FaPlus  style={{ color: '#fff'}}/> Добавить предмет
                </button>
            </div>
        ) : (
            <div className="items-grid">
                {filteredItems.map((item) => {
                    const status = getStatusMeta(item);
                    return (
                        <article key={item.id} className="item-card">
                            <div className="item-card-head">
                                <div>
                                    <span className={`status-badge ${status.className}`}>{status.icon} {status.label}</span>
                                    <h3>{item.name}</h3>
                                </div>
                                <div className="card-actions">
                                    <button className="icon-btn" type="button" onClick={() => onEditItem(item)} aria-label="Редактировать">
                                        <FaEdit />
                                    </button>
                                    <button className="icon-btn danger" type="button" onClick={() => onDeleteItem(item)} aria-label="Удалить">
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>

                            <p className="item-description">{item.description || 'Описание не добавлено'}</p>

                            <div className="item-meta-grid">
                                <span><FaCalendarAlt /> Добавлен: {formatDate(item.addedDate)}</span>
                                <span><FaClock /> Срок: {formatDate(item.expirationDate)}</span>
                                <span><FaTags /> {item.category?.name || 'Без категории'}</span>
                                <span><FaMapMarkerAlt /> {item.location?.name || 'Без места'}</span>
                            </div>

                            <div className="item-footnote">{status.hint}</div>
                        </article>
                    );
                })}
            </div>
        )}
    </section>
);

export default ItemsSection;
