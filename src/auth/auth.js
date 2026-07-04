// =============================
// AUTH MANAGER
// =============================

const LOGIN_KEY = "isLoggedIn";

// Login

export function login() {

    localStorage.setItem(LOGIN_KEY, "true");

}

// Logout

export function logout() {

    localStorage.removeItem(LOGIN_KEY);

}

// Check Login

export function isAuthenticated() {

    return localStorage.getItem(LOGIN_KEY) === "true";

}