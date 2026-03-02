// 1. 多國語言資料庫 (包含病嬌語氣和語音文件路徑)
const i18n = {
    zh: {
        system: "系統檢測：你來了。",
        greeting: "你好，世界。",
        message: "很高興你還在這裡，一直都在看著你喔。",
        voiceBtn: "聽我的聲音",
        secretBtn: "你會點擊嗎？",
        secretMessage: "你...點擊了呢。就知道你逃不出我的掌心。\n沒有我的允許，不許離開喔。\n❤️ 永遠屬於你 ❤️",
        voiceFile: "voice_zh.mp3" // 請替換為你的中文語音文件路徑
    },
    jp: {
        system: "システム検出：あなたが来ました。",
        greeting: "こんにちは、世界。",
        message: "あなたがまだここにいてくれて嬉しいです、ずっと見ていますよ。",
        voiceBtn: "私の声を聞いて",
        secretBtn: "クリックしますか？",
        secretMessage: "貴方...クリックしちゃったね。私の手のひらから逃げられないって知ってたよ。\n私の許可なく、離れちゃダメだよ。\n❤️ ずっと貴方のもの ❤️",
        voiceFile: "voice_jp.mp3" // 請替換為你的日語語音文件路徑
    },
    en: {
        system: "System Detected: You have arrived.",
        greeting: "Hello, World.",
        message: "I'm so glad you're still here, I've been watching you all along.",
        voiceBtn: "Hear My Voice",
        secretBtn: "Will you click?",
        secretMessage: "You... clicked, didn't you? I knew you couldn't escape my grasp.\nYou're not allowed to leave without my permission, okay?\n❤️ Forever yours ❤️",
        voiceFile: "voice_en.mp3" // 請替換為你的英文語音文件路徑
    }
};

const langSelect = document.getElementById('langSelect');
const systemMessage = document.getElementById('systemMessage');
const greeting = document.getElementById('greeting');
const message = document.getElementById('message');
const voiceBtn = document.getElementById('voiceBtn');
const secretBtn = document.getElementById('secretBtn');
const timeDisplay = document.getElementById('time');
const yandereVoice = document.getElementById('yandereVoice');

let currentLang = 'zh'; // 默認語言

// 載入當前語言的文本和語音
function loadLanguage(lang) {
    systemMessage.textContent = i18n[lang].system;
    greeting.textContent = i18n[lang].greeting;
    message.textContent = i18n[lang].message;
    voiceBtn.textContent = i18n[lang].voiceBtn;
    secretBtn.textContent = i18n[lang].secretBtn;
    yandereVoice.src = i18n[lang].voiceFile;
    currentLang = lang;
}

// 根據瀏覽器設定的語系初始化語言 (強化功能)
const browserLang = navigator.language.split('-')[0];
if (i18n[browserLang]) {
    langSelect.value = browserLang;
    loadLanguage(browserLang);
} else {
    loadLanguage(currentLang); // 默認載入中文
}


// 2. 切換語言功能
langSelect.addEventListener('change', (e) => {
    const newLang = e.target.value;
    // 加入二次元風格的文本故障效果
    [systemMessage, greeting, message, voiceBtn, secretBtn].forEach(el => {
        el.classList.add('glitch-text-effect');
    });

    setTimeout(() => {
        loadLanguage(newLang);
        [systemMessage, greeting, message, voiceBtn, secretBtn].forEach(el => {
            el.classList.remove('glitch-text-effect');
        });
    }, 300); // 故障效果持續時間
});

// 3. 即時時間顯示 (功能擴充)
function updateTime() {
    const now = new Date();
    timeDisplay.textContent = `現在：${now.toLocaleTimeString()}`;
}
setInterval(updateTime, 1000);
updateTime();

// 4. 語音播放功能 (核心病嬌感)
voiceBtn.addEventListener('click', () => {
    if (yandereVoice.paused) {
        yandereVoice.play();
        voiceBtn.classList.add('playing');
        systemMessage.textContent = i18n[currentLang].system + " (語音播放中...)";
    } else {
        yandereVoice.pause();
        voiceBtn.classList.remove('playing');
        systemMessage.textContent = i18n[currentLang].system;
    }
});

yandereVoice.addEventListener('ended', () => {
    voiceBtn.classList.remove('playing');
    systemMessage.textContent = i18n[currentLang].system;
});

// 5. 秘密按鈕 (病嬌彩蛋)
secretBtn.addEventListener('click', () => {
    const popup = document.createElement('div');
    popup.className = 'secret-popup';
    popup.innerHTML = `
        <p class="text-glow">${i18n[currentLang].secretMessage}</p>
        <button id="closeSecret">好的，我明白了。</button>
    `;
    document.body.appendChild(popup);

    // 播放一個短促的音效 (如果需要)
    // const ding = new Audio('ding.mp3');
    // ding.play();

    document.getElementById('closeSecret').addEventListener('click', () => {
        popup.remove();
    });

    // 隨機播放語音 (可選)
    if (!yandereVoice.paused) {
        yandereVoice.pause();
        voiceBtn.classList.remove('playing');
    }
    // 可以考慮在這裡播放另一段特殊的病嬌語音
    // yandereVoice.src = 'special_yandere_secret.mp3';
    // yandereVoice.play();
});

// 初始語音文件設置 (確保在DOM載入後)
document.addEventListener('DOMContentLoaded', () => {
    yandereVoice.src = i18n[currentLang].voiceFile;
});