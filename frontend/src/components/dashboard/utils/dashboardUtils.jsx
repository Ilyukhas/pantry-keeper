import React from 'react';
import { FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';

export const emptyItemForm = {
    id: null,
    name: '',
    description: '',
    expirationDate: '',
    categoryId: '',
    locationId: '',
};

export const formatDate = (value) => {
    if (!value) return 'Не указан';

    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat('ru-RU').format(date);
};

export const toId = (value) => (value ? Number(value) : null);

export const getToday = () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
};

export const getDaysLeft = (dateValue) => {
    if (!dateValue) return null;

    const target = new Date(`${dateValue}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;

    const diff = target.getTime() - getToday().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const getStatusMeta = (item) => {
    const daysLeft = getDaysLeft(item.expirationDate);

    if (item.status === 'EXPIRED' || (daysLeft !== null && daysLeft < 0)) {
        return {
            key: 'EXPIRED',
            label: 'Просрочен',
            icon: <FaExclamationTriangle />,
            className: 'danger',
            hint: daysLeft === null ? 'Срок истёк' : `Истёк ${Math.abs(daysLeft)} дн. назад`,
        };
    }

    if (daysLeft !== null && daysLeft <= 7) {
        return {
            key: 'EXPIRING',
            label: 'Скоро истекает',
            icon: <FaClock />,
            className: 'warning',
            hint: daysLeft === 0 ? 'Истекает сегодня' : `Осталось ${daysLeft} дн.`,
        };
    }

    return {
        key: 'ACTIVE',
        label: 'Активен',
        icon: <FaCheckCircle />,
        className: 'success',
        hint: 'Всё в порядке',
    };
};

export const normalize = (value) => (value || '').toString().trim().toLowerCase();
