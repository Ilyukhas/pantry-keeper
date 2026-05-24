import React from 'react';
import { FaClock, FaPlus } from 'react-icons/fa';

const HeroPanel = ({ pantry, dataLoading, onRefresh, onCreateItem }) => (
    <section className="hero-panel">
        <div>
            <span className="eyebrow">Текущая кладовка</span>
            <h1>{pantry.name}</h1>
            <p>{pantry.description || 'Описание не добавлено'}</p>
        </div>
        <div className="hero-actions">
            <button className="secondary-btn" type="button" onClick={onRefresh} disabled={dataLoading}>
                {dataLoading ? <span className="spinner small" /> : <FaClock />}
                Обновить
            </button>
            <button className="primary-btn" type="button" onClick={onCreateItem}>
                <FaPlus /> Добавить предмет
            </button>
        </div>
    </section>
);

export default HeroPanel;
