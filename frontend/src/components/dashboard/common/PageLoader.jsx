import React from 'react';

const PageLoader = ({ text = 'Загрузка...' }) => (
    <div className="page-loader">
        <div className="loader-card">
            <div className="spinner" />
            <span>{text}</span>
        </div>
    </div>
);

export default PageLoader;
