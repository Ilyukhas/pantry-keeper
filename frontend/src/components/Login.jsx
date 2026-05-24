import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowRight, FaLock, FaUser, FaWarehouse } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { getApiErrorMessage } from '../api/axios';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);

    const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!form.username.trim() || !form.password) {
            toast.error('Введите имя пользователя и пароль');
            return;
        }

        setLoading(true);
        try {
            await login(form.username, form.password);
            toast.success('Добро пожаловать!');
            navigate('/dashboard', { replace: true });
        } catch (error) {
            toast.error(getApiErrorMessage(error, 'Неверное имя пользователя или пароль'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-hero" aria-hidden="true">
                <div className="hero-badge"><FaWarehouse /> PantryKeeper</div>
                <h1>Порядок в кладовке без таблиц и заметок</h1>
                <p>Следите за запасами, категориями, местами хранения и сроками годности в одном интерфейсе.</p>
                <div className="hero-metrics">
                    <span>📦 Инвентарь</span>
                    <span>⏰ Сроки</span>
                    <span>🏷️ Категории</span>
                </div>
            </section>

            <section className="auth-card" aria-label="Форма входа">
                <div className="auth-logo"><FaWarehouse /></div>
                <h2>Вход</h2>
                <p className="muted">Войдите, чтобы управлять своей кладовкой.</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label className="input-shell">
                        <span><FaUser /> Имя пользователя</span>
                        <input
                            type="text"
                            autoComplete="username"
                            value={form.username}
                            onChange={(event) => updateField('username', event.target.value)}
                            placeholder="Например, Александр"
                        />
                    </label>

                    <label className="input-shell">
                        <span><FaLock /> Пароль</span>
                        <input
                            type="password"
                            autoComplete="current-password"
                            value={form.password}
                            onChange={(event) => updateField('password', event.target.value)}
                            placeholder="Введите пароль"
                        />
                    </label>

                    <button className="primary-btn wide" type="submit" disabled={loading}>
                        {loading ? <span className="spinner small" /> : <FaArrowRight />}
                        {loading ? 'Входим...' : 'Войти'}
                    </button>
                </form>

                <p className="auth-switch">
                    Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
                </p>
            </section>
        </main>
    );
};

export default Login;
