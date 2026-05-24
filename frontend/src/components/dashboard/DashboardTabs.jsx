import React from 'react';
import { FaClipboardList, FaCog, FaMapMarkerAlt, FaTags } from 'react-icons/fa';

const tabs = [
    { key: 'items', label: 'Предметы', icon: <FaClipboardList /> },
    { key: 'categories', label: 'Категории', icon: <FaTags /> },
    { key: 'locations', label: 'Места', icon: <FaMapMarkerAlt /> },
    { key: 'settings', label: 'Настройки', icon: <FaCog /> },
];

const DashboardTabs = ({ activeTab, onChange }) => (
    <nav className="tabs" aria-label="Разделы">
        {tabs.map((tab) => (
            <button
                key={tab.key}
                className={activeTab === tab.key ? 'active' : ''}
                type="button"
                onClick={() => onChange(tab.key)}
            >
                {tab.icon} {tab.label}
            </button>
        ))}
    </nav>
);

export default DashboardTabs;
