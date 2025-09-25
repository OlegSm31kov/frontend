// src/services/Api.js
const API_URL = "http://localhost:5172/api";

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(response) {
  if (response.status === 204) return null;
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    // optional: window.location.href = '/login';
    throw new Error('Неправильная почта или пароль');
  }
  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;
  if (!response.ok) {
    const errMessage = (payload && (payload.error || payload.message)) || response.statusText;
    throw new Error(errMessage);
  }
  return payload;
}


/* AUTH */
export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
}

export async function registerUser(registerDto) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registerDto),
  });
  return handleResponse(res);
}

/* PRODUCTS */
export async function getAllProducts() {
  const res = await fetch(`${API_URL}/Product`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  return handleResponse(res);
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}/Product/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  return handleResponse(res);
}

/* CART */
export async function getCart() {
  const res = await fetch(`${API_URL}/cart`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  return handleResponse(res);
}

export async function addToCart(productId, quantity = 1) {
  const res = await fetch(`${API_URL}/cart/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ productId, quantity }),
  });
  return handleResponse(res);
}

export async function updateCartQuantity(productId, quantity) {
  const res = await fetch(`${API_URL}/cart/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ productId, quantity }),
  });
  return handleResponse(res);
}

export async function removeFromCart(productId) {
  const res = await fetch(`${API_URL}/cart/remove/${productId}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res);
}

export async function clearCart() {
  const res = await fetch(`${API_URL}/cart/clear`, {
    method: "DELETE",
    headers: { ...getAuthHeader() },
  });
  return handleResponse(res);
}

/* ORDER */

export async function createOrder(request) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(request)
  });

  if (!response.ok) {
    throw new Error(`Ошибка при создании заказа: ${response.status}`);
  }

  return await response.json();
}


export async function getOrders() {
  const token = localStorage.getItem("token"); 
  const res = await fetch(`${API_URL}/order`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    console.error("Ошибка при получении заказов", res.status);
    throw new Error(`Ошибка при получении заказов: ${res.status}`);
  }

  return res.json();
}


export async function getOrderById(orderId) {
  const res = await fetch(`${API_URL}/order/${orderId}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  if (!res.ok) throw new Error("Ошибка при получении заказа");
  return res.json();
}

