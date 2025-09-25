import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/Api';

export default function Login({ setIsAuthenticated, setCurrentUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await loginUser(email, password);
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user)); // сохраняем user
        setIsAuthenticated(true);
        setCurrentUser(data.user);
        navigate('/');
      }
      else {
        setError('Неверный email или пароль');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="col-md-4">
        <h2 className="text-center mb-4">Вход</h2>
        <form className="loginForm" onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              id="emailInput"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="passwordInput" className="form-label">Пароль</label>
            <input
              type="password"
              className="form-control"
              id="passwordInput"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <p className="text-muted">
              Впервые у нас? <a href="/register" className="text-reset">Зарегистрироваться</a>.
            </p>
          </div>
          <button type="submit" className="btn btn-primary">Войти</button>
          {error && <p className="text-danger mt-2">{error}</p>}
        </form>
      </div>
    </div>
  );
}
