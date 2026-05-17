const pages = document.querySelectorAll('.page');
const chatBox = document.getElementById('chat-box');
const input = document.getElementById('user-input');

function go(id) {
  pages.forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

function addMessage(role, text) {
  const div = document.createElement('div');

  div.className = `message ${role}`;

  div.innerHTML = text.replace(/\n/g, '<br>');

  chatBox.appendChild(div);

  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = input.value.trim();

  if (!message) return;

  addMessage('user', message);

  input.value = '';

  try {

    const response = await fetch('https://YOUR-VERCEL-PROJECT.vercel.app/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message
      })
    });

    const data = await response.json();

    if (data.reply) {
      addMessage('ai', data.reply);
    } else {
      addMessage('ai', 'Ошибка AI ответа');
    }

  } catch (error) {
    console.error(error);

    addMessage('ai', 'Ошибка подключения к AI серверу');
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}
