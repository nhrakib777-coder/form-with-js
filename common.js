/**
 * common.js
 * Provides login-state access & unified login check
 */

/* Save login information (simple example, username only) */
function saveLogin(username) {
  localStorage.setItem('login', username);
}

/* Read the currently logged-in user */
function getUser() {
  return localStorage.getItem('login');
}

/* Check if logged in: If not logged in, redirect to 404.html */
function checkLogin() {
  if (!getUser()) {
    location.href = '404.html';
  }
}
