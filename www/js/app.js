const $ = id => document.getElementById(id);

const status = $('status');
const heard = $('heard');
const mic = $('mic');

let recognition;
let lastCommand = '';

function say(message) {
  status.textContent = message;

  if (!('speechSynthesis' in window)) return;

  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(message);
  voice.lang = 'ru-RU';
  voice.rate = 0.95;
  speechSynthesis.speak(voice);
}

function openApp(name, url, packageName) {
  say('Бале, фармон иҷро шуд!');
  const intent =
    `intent://${url.replace(/^https?:\/\//, '')}` +
    `#Intent;scheme=https;package=${packageName};end`;

  window.location.href = intent;
}

function runCommand(command) {
  const text = command.toLowerCase().trim();
  lastCommand = text;
  heard.textContent = 'Фармони ту: ' + command;

  if (text.includes('instagram') || text.includes('инстаграм')) {
    openApp('Instagram', 'https://www.instagram.com',
      'com.instagram.android');
  } else if (text.includes('youtube') || text.includes('ютуб')) {
    openApp('YouTube', 'https://www.youtube.com',
      'com.google.android.youtube');
  } else if (text.includes('tiktok') || text.includes('тикток')) {
    openApp('TikTok', 'https://www.tiktok.com',
      'com.zhiliaoapp.musically');
  } else if (text.includes('telegram') || text.includes('телеграм')) {
    openApp('Telegram', 'https://t.me',
      'org.telegram.messenger');
  } else if (text.includes('камера')) {
    say('Кушодани камераро месанҷам.');
    window.location.href = 'intent:#Intent;action=android.media.action.IMAGE_CAPTURE;end';
  } else if (text.includes('google') || text.includes('гугл')) {
    say('Google кушода мешавад.');
    window.location.href = 'https://www.google.com';
  } else if (text.includes('браузер') || text.includes('интернет')) {
    say('Интернет кушода мешавад.');
    window.location.href = 'https://www.google.com';
  } else if (text.includes('салом')) {
    say('Салом! Ман ORION ҳастам. Фармони навбатиро гӯй.');
  } else {
    say('Фармонро шунидам, аммо ҳоло иҷрояшро намедонам.');
  }
}

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'tg-TJ';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    status.textContent = 'ORION гӯш мекунад...';
    mic.classList.add('listening');
  };

  recognition.onresult = event => {
    const command = event.results[0][0].transcript;
    runCommand(command);
  };

  recognition.onerror = event => {
    status.textContent = 'Хатои микрофон: ' + event.error;
  };

  recognition.onend = () => {
    mic.classList.remove('listening');
  };
} else {
  status.textContent = 'Браузер шинохти овозро дастгирӣ намекунад.';
}

const OrionService = window.capacitorExports?.registerPlugin?.('OrionService');

mic.addEventListener('click', async () => {
  if (OrionService) {
    try {
      await OrionService.start();
      status.textContent = 'Хидмати ORION фаъол шуд.';
    } catch (error) {
      status.textContent = 'Хидмати Android оғоз нашуд: ' + error.message;
    }
  }

  if (recognition) {
    try {
      recognition.start();
    } catch (error) {
      status.textContent = 'Каме интизор шав ва боз пахш кун.';
    }
  }
});

$('speak').addEventListener('click', () => {
  say('Салом! Ман KAWKAZ ORION ҳастам.');
});

$('youtube').addEventListener('click', () => {
  window.location.href = 'https://www.youtube.com';
});

$('browser').addEventListener('click', () => {
  window.location.href = 'https://www.google.com';
});

$('chat').addEventListener('click', () => {
  say('Қисми суҳбати зеҳни сунъӣ баъдтар пайваст мешавад.');
});

$('settings').addEventListener('click', () => {
  say('Танзимоти ORION.');
});

console.log('KAWKAZ ORION SYSTEM READY');
