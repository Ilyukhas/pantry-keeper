import React from 'react';

const StatCard = ({ icon, label, value, tone }) => (
    <article className={`stat-card ${tone}`}>
        <div className="stat-icon">{icon}</div>
        <div>
            <p>{label}</p>
            <strong>{value}</strong>
        </div>
    </article>
);

export default StatCard;
