const box = document.createElement('div');
box.style.cssText = 'position:fixed;inset:0;z-index:10;background:#111;color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px';
box.innerHTML = `
  <h2>Metaverse Room</h2>
  <input id="user" placeholder="Username">
  <input id="pass" type="password" placeholder="Password (8+ characters)">
  <button id="register">Register</button>
  <button id="login">Login</button>
  <p id="msg"></p>`;
document.body.appendChild(box);

async function send(path) {
  const res = await fetch('/api/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: box.querySelector('#user').value,
      password: box.querySelector('#pass').value
    })
  });
  const data = await res.json();
  if (!res.ok) box.querySelector('#msg').textContent = data.error;
    else if (path === 'login') { box.remove(); dispatchEvent(new Event('logged-in')); }
  else box.querySelector('#msg').textContent = 'Registered! Now click Login';
}

box.querySelector('#register').onclick = () => send('register');
box.querySelector('#login').onclick = () => send('login');