import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowRight, FaEnvelope, FaLock, FaUser, FaWarehouse } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const updateField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

    const validate = () => {
        if (!form.username.trim() || !form.email.trim() || !form.password) {
            return 'Заполните все поля';
        }

        if (form.username.trim().length < 3) {
            return 'Имя пользователя должно быть минимум 3 символа';
        }

        if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
            return 'Введите корректный email';
        }

        if (form.password.length < 6) {
            return 'Пароль должен быть минимум 6 символов';
        }

        return null;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const validationError = validate();

        if (validationError) {
            toast.error(validationError);
            return;
        }

        setLoading(true);
        try {
            await register(form.username, form.email, form.password);
            toast.success('Аккаунт создан. Теперь войдите в систему.');
            navigate('/login', { replace: true });
        } catch (error) {
            toast.error(error.message || 'Ошибка регистрации');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-hero" aria-hidden="true">
                <div className="hero-badge"><FaWarehouse /> PantryKeeper</div>
                <h1>Создайте личный учёт запасов за минуту</h1>
                <p>Добавляйте кладовки, места хранения, категории и предметы, чтобы ничего не терялось и не портилось.</p>
                <div className="hero-metrics">
                    <span>✨ Новый дизайн</span>
                    <span>🔐 JWT-вход</span>
                    <span>⚡ Быстро</span>
                </div>
            </section>

            <section className="auth-card" aria-label="Форма регистрации">
                <div className="auth-logo"><FaWarehouse /></div>
                <h2>Регистрация</h2>
                <p className="muted">Создайте аккаунт для работы с приложением.</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label className="input-shell">
                        <span><FaUser /> Имя пользователя</span>
                        <input
                            type="text"
                            autoComplete="username"
                            value={form.username}
                            onChange={(event) => updateField('username', event.target.value)}
                            placeholder="минимум 3 символа"
                        />
                    </label>

                    <label className="input-shell">
                        <span><FaEnvelope /> Email</span>
                        <input
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(event) => updateField('email', event.target.value)}
                            placeholder="you@example.com"
                        />
                    </label>

                    <label className="input-shell">
                        <span><FaLock /> Пароль</span>
                        <input
                            type="password"
                            autoComplete="new-password"
                            value={form.password}
                            onChange={(event) => updateField('password', event.target.value)}
                            placeholder="минимум 6 символов"
                        />
                    </label>

                    <button className="primary-btn wide" type="submit" disabled={loading}>
                        {loading ? <span className="spinner small" /> : <FaArrowRight />}
                        {loading ? 'Создаём...' : 'Создать аккаунт'}
                    </button>
                </form>

                <p className="auth-switch">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </section>
        </main>
    );
};

export default Register;
