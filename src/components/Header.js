import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ isAuthenticated, setIsAuthenticated, currentUser, setCurrentUser }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/"><code>NASHEL RECORDS_</code></Link>
        <div className="navbar-nav d-flex flex-row">
          {isAuthenticated ? (
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="userDropdown"
                role="button"
                onClick={(e) => {
                  e.preventDefault(); // блокирует добавление # в адрес
                  setMenuOpen(!menuOpen);
                }}
              >
                {currentUser?.name || 'Профиль'}
              </a>
              {menuOpen && (
                <ul className="dropdown-menu show" aria-labelledby="userDropdown">
                  <li>
                    <Link className="dropdown-item" to="/orders">Заказы</Link>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>Выйти</button>
                  </li>
                </ul>
              )}
            </li>
          ) : (
            <Link className="nav-link" to="/login">Войти</Link>
          )}
          <Link className="nav-link ms-3" to="/cart">Корзина</Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
