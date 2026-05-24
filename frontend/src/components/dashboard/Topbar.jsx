import React from 'react';
import { FaSignOutAlt, FaWarehouse } from 'react-icons/fa';

const Topbar = ({ user, onLogout }) => (
    <header className="topbar">
        <div className="brand-mark">
            <div className="brand-icon"><FaWarehouse /></div>
            <div>
                <strong>PantryKeeper</strong>
                <span>умный учёт запасов</span>
            </div>
        </div>

        <div className="topbar-actions">
            <span className="user-pill">{user?.username || 'Пользователь'}</span>
            <button className="secondary-btn" type="button" onClick={onLogout}>
                <FaSignOutAlt /> Выйти
            </button>
        </div>
    </header>
);

export default Topbar;
