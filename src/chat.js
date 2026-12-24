const enc = new TextEncoder();

async function makeKey(passphrase) {
  const base = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: enc.encode('metaverse-room'), iterations: 600000, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function startChat(socket) {
  const key = await makeKey(prompt('Enter the room passphrase') || '');
  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;left:10px;bottom:10px;width:280px;color:white;background:#000a;padding:8px';
  panel.innerHTML = '<div id="log" style="max-height:150px;overflow:auto"></div><input id="text" placeholder="Type and press Enter" style="width:95%">';
  document.body.appendChild(panel);
  const log = panel.querySelector('#log');
  const input = panel.querySelector('#text');

  function show(line) {
    const p = document.createElement('div');
    p.textContent = line;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }

  input.onkeydown = async (e) => {
    if (e.key !== 'Enter' || !input.value) return;
    const text = input.value;
    input.value = '';
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(text));
    socket.emit('chat', { iv: Array.from(iv), data: Array.from(new Uint8Array(data)) });
    show('You: ' + text);
  };

  socket.on('chat', async (m) => {
    try {
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: new Uint8Array(m.iv) }, key, new Uint8Array(m.data));
      show(m.user + ': ' + new TextDecoder().decode(plain));
    } catch {
      show(m.user + ': [cannot decrypt: wrong passphrase]');
    }
  });
}