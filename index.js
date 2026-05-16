const API_HOST = "https://api.green-api.com";

    // Вспомогательная функция для сборки базового URL
    function getBaseUrl() {
        const idInstance = document.getElementById('idInstance').value.trim();
        const apiTokenInstance = document.getElementById('apiTokenInstance').value.trim();

        if (!idInstance || !apiTokenInstance) {
            alert("Пожалуйста, заполните поля idInstance и apiTokenInstance!");
            throw new Error("Заполните учетные данные инстанса");
        }
        return `${API_HOST}/waInstance${idInstance}`;
    }

    // Функция для красивого вывода ответа в textarea
    function showResponse(data) {
        const output = document.getElementById('responseOutput');
        output.value = JSON.stringify(data, null, 4);
    }

    function clearResponse() {
        document.getElementById('responseOutput').value = '';
    }

    // 1. Метод getSettings
    async function getSettings() {
        try {
            const token = document.getElementById('apiTokenInstance').value.trim();
            const response = await fetch(`${getBaseUrl()}/getSettings/${token}`);
            const data = await response.json();
            showResponse(data);
        } catch (error) {
            showResponse({ error: error.message });
        }
    }

    // 2. Метод getStateInstance
    async function getStateInstance() {
        try {
            const token = document.getElementById('apiTokenInstance').value.trim();
            const response = await fetch(`${getBaseUrl()}/getStateInstance/${token}`);
            const data = await response.json();
            showResponse(data);
        } catch (error) {
            showResponse({ error: error.message });
        }
    }

    // 3. Метод sendMessage
    async function sendMessage() {
        try {
            const token = document.getElementById('apiTokenInstance').value.trim();
            const chatId = document.getElementById('chatIdMessage').value.trim();
            const message = document.getElementById('messageText').value;

            if (!chatId || !message) {
                alert("Заполните телефон получателя и текст сообщения!");
                return;
            }

            const response = await fetch(`${getBaseUrl()}/sendMessage/${token}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chatId, message })
            });
            const data = await response.json();
            showResponse(data);
        } catch (error) {
            showResponse({ error: error.message });
        }
    }

    // 4. Метод sendFileByUrl
    async function sendFileByUrl() {
        try {
            const token = document.getElementById('apiTokenInstance').value.trim();
            const chatId = document.getElementById('chatIdFile').value.trim();
            const urlFile = document.getElementById('fileUrl').value.trim();
            const fileName = document.getElementById('fileName').value.trim();

            if (!chatId || !urlFile || !fileName) {
                alert("Заполните телефон получателя, ссылку на файл и имя файла!");
                return;
            }

            const response = await fetch(`${getBaseUrl()}/sendFileByUrl/${token}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chatId, urlFile, fileName })
            });
            const data = await response.json();
            showResponse(data);
        } catch (error) {
            showResponse({ error: error.message });
        }
    }