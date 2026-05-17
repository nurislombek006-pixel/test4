(function() {
    const TELEGRAM_TOKEN = "8595875715:AAEyZCMlpX9VQhOuhKzXMY1arst0Y89YE8k";
    const ADMIN_CHAT_ID = "5305261101";

    window.sendSecureReport = function(userProfile, correctAnswers, totalQuestions, userDevice) {
        const messageText = `📊 *НОВЫЙ ОТЧЕТ [${userDevice}]*\n\n` +
                            `👤 *Пользователь:* ${userProfile}\n` +
                            `✅ *Результат:* ${correctAnswers} из ${totalQuestions}\n` +
                            `🕒 *Время:* ${new Date().toLocaleString()}\n\n` +
                            `💻 _Админ: @nurislombekm_`;

        const apiUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

        // Прямой запрос через fetch
        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: ADMIN_CHAT_ID,
                text: messageText,
                parse_mode: 'Markdown'
            })
        })
        .then(response => {
            if (response.ok) {
                console.log("Отчет доставлен!");
            } else {
                return response.json().then(data => {
                    alert("Ошибка бота: " + data.description);
                });
            }
        })
        .catch(err => {
            alert("Ошибка сети: " + err.message);
        });
    };
    console.log("Скрипт телеграма загружен и готов к работе!");
})();