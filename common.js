/**
 * common.js
 * 提供登录态存取 & 统一登录检查
 */

/* 保存登录信息（简单示例，仅 username） */
function saveLogin(username) {
  localStorage.setItem('login', username);
}

/* 读取当前登录用户 */
function getUser() {
  return localStorage.getItem('login');
}

/* 检查是否已登录：未登录则跳 404.html */
function checkLogin() {
  if (!getUser()) {
    location.href = '404.html';
  }
}
