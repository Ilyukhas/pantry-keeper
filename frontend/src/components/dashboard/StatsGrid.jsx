import React from 'react';
import { FaBoxes, FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';
import StatCard from './common/StatCard';

const StatsGrid = ({ stats }) => (
    <section className="stats-grid">
        <StatCard icon={<FaBoxes />} label="Всего" value={stats.total} tone="blue" />
        <StatCard icon={<FaCheckCircle />} label="Активные" value={stats.active} tone="green" />
        <StatCard icon={<FaClock />} label="Истекают скоро" value={stats.expiringSoon} tone="amber" />
        <StatCard icon={<FaExclamationTriangle />} label="Просрочены" value={stats.expired} tone="red" />
    </section>
);

export default StatsGrid;
