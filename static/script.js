async function translateText() {
    const text = inputText.value.trim();
    const target = lang.value;

    if (!text) {
        alert("أدخل نصًا");
        return;
    }

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        let translated = "";
        data[0].forEach(i => translated += i[0]);

        outputText.value = translated;

    } catch {
        alert("فشل الاتصال بالترجمة");
    }
}

// 🔊 نطق
function speakText(type) {
    const text = type === "input" ? inputText.value : outputText.value;
    if (!text.trim()) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = detectArabic(text) ? "ar-SA" : "en-US";

    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
}

// 🧠 كشف العربية
function detectArabic(text) {
    return /[\u0600-\u06FF]/.test(text);
}

// 🔁 تبديل اللغات
function swapLang() {
    const temp = inputText.value;
    inputText.value = outputText.value;
    outputText.value = temp;

    lang.value = lang.value === "ar" ? "en" : "ar";
}

// 💾 حفظ
function saveTranslation() {
    localStorage.setItem("savedInput", inputText.value);
    localStorage.setItem("savedOutput", outputText.value);
    alert("تم الحفظ ✅");
}

// 📂 تحميل
function loadTranslation() {
    inputText.value = localStorage.getItem("savedInput") || "";
    outputText.value = localStorage.getItem("savedOutput") || "";
}

// 🌙 Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
