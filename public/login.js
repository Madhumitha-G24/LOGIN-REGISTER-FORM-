const outputLogin = document.getElementById('output');
const postDataLogin = async (url, data) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const result = await postDataLogin('/api/auth/login', data);
  if (result && result.user) {
    localStorage.setItem('username', result.user.username);
    localStorage.setItem('role', result.user.role);
    window.location.href = '/welcome.html';
  } else {
    outputLogin.textContent = JSON.stringify(result, null, 2);
  }
});