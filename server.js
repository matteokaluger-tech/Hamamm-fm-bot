const express = require('express');
const app = express();

const BOT_TOKEN = '8760351882:AAEkq3zva6OhRA9zSaaTrIQGpQTT-pg4Hzs';
const CHAT_ID = '6723056606';
const SITE_URL = 'https://hamamm.netlify.app';

let listeners = {};

setInterval(() => {
  const now = Date.now();
  Object.keys(listeners).forEach(key => {
    if (now - listeners[key] > 120000) delete listeners[key];
  });
}, 30000);

app.get('/api/ping', (req, res) => {
  const id = req.query.id || Date.now().toString();
  listeners[id] = Date.now();
  res.json({ status: 'ok', listeners: Object.keys(listeners).length });
});

async function sendStats() {
  const count = Object.keys(listeners).length;
  const time = new Date().toLocaleString('ru-RU');
  const message = `📊 Hamamm FM — статистика\n\n👥 Активных слушателей: ${count}\n🎵 Плейлист: 1.mp3 → 2.mp3\n📅 Время: ${time}\n\n🔗 Сайт: ${SITE_URL}`;
  try {
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message })
    });
    console.log('✅ Отправлено в Telegram');
  } catch(e) {
    console.error('❌ Ошибка отправки:', e.message);
  }
}

setInterval(sendStats, 1800000);

app.get('/', (req, res) => {
  res.send('Hamamm FM бот работает! 🤖');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🤖 Бот Hamamm FM запущен на порту ${PORT}!`);
  setTimeout(sendStats, 10000);
});
