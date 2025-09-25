import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/Api';

export default function Register({ setIsAuthenticated, setCurrentUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role] = useState('customer'); 
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const form = e.target;
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    try {
      const data = await registerUser(name, email, password, role);

      localStorage.setItem('token', data.token);
      setIsAuthenticated(true);
      setCurrentUser(data.user);

      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="col-md-4">
        <h2 className="text-center mb-4">Регистрация</h2>
        <form className="needs-validation" onSubmit={onSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="usernameInput" className="form-label">Имя пользователя</label>
            <input
              type="text"
              className="form-control"
              id="usernameInput"
              value={name}
              required
              onChange={e => setName(e.target.value)}
            />
            <div className="invalid-feedback">
              Выберите имя пользователя
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              id="emailInput"
              value={email}
              required
              onChange={e => setEmail(e.target.value)}
            />
            <div className="invalid-feedback">
              Введите действительный e-mail
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="passwordInput" className="form-label">Пароль</label>
            <input
              type="password"
              className="form-control"
              id="passwordInput"
              value={password}
              required
              minLength={8}
              onChange={e => setPassword(e.target.value)}
            />
            <div className="invalid-feedback">
              Пароль должен быть не короче 8 символов
            </div>
          </div>

          <button className="btn btn-primary w-100" type="submit">Зарегистрироваться</button>
          {error && <p className="text-danger mt-2">{error}</p>}
          <p className="text-muted mt-2">
            Уже есть аккаунт? <a href="/login" className="text-reset">Войти</a>.
          </p>
        </form>
      </div>
    </div>
  );
}
