import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { getApiErrorMessage } from '../api/axios';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth должен использоваться внутри AuthProvider');
    }
    return context;
};

const readStoredUser = () => {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch {
        localStorage.removeItem('user');
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = readStoredUser();

        if (token) {
            api.defaults.headers.common.Authorization = `Bearer ${token}`;
            setUser(storedUser || { username: 'Пользователь' });
        }

        setLoading(false);
    }, []);

    const login = async (username, password) => {
        const response = await api.post('/auth/login', {
            username: username.trim(),
            password,
        });

        const { message, success } = response.data || {};

        if (!success || !message) {
            throw new Error(message || 'Не удалось войти');
        }

        const normalizedUser = { username: username.trim() };
        localStorage.setItem('token', message);
        localStorage.setItem('user', JSON.stringify(normalizedUser));
        api.defaults.headers.common.Authorization = `Bearer ${message}`;
        setUser(normalizedUser);

        return normalizedUser;
    };

    const register = async (username, email, password) => {
        try {
            const response = await api.post('/auth/register', {
                username: username.trim(),
                email: email.trim(),
                password,
            });

            const { message, success } = response.data || {};
            if (!success) {
                throw new Error(message || 'Не удалось зарегистрироваться');
            }

            return true;
        } catch (error) {
            throw new Error(getApiErrorMessage(error, 'Ошибка регистрации'));
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete api.defaults.headers.common.Authorization;
        setUser(null);
    };

    const value = useMemo(() => ({
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
    }), [user, loading]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
