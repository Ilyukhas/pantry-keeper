import React from 'react';
import { FaWarehouse } from 'react-icons/fa';

const EmptyDashboard = () => (
    <section className="empty-dashboard card-panel">
        <div className="empty-illustration"><FaWarehouse /></div>
        <h1>Создайте первую кладовку</h1>
        <p>После создания вы сможете добавлять предметы, категории и места хранения.</p>
    </section>
);

export default EmptyDashboard;
