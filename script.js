const startBtn = document.getElementById('start-btn');
const responseDiv = document.getElementById('response');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    startBtn.addEventListener('click', () => {
        responseDiv.innerText = "Listening...";
        recognition.start();
    });
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        responseDiv.innerText = "You said: " + transcript;
    };
} else {
    alert("Speech Recognition not' supported.");
}

const SpeechRecognition = window.SpeechRecognition ||window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    startBtn.addEventListener('click', () => {
        responseDiv.innerText = "Listening...";
        recognition.start();
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        responseDiv.innerText = "Thinking...";

        fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + apiKey, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: transcript }] }]
            })
        })
        .then(response => response.json())
        .then(data => {
            const aiReply = data.candidates[0].content.parts[0].text;
            responseDiv.innerText = aiReply;
        })
        .catch(error => {
            responseDiv.innerText = 'Error getting response.';
        });
    };
} else {
    alert("Speech Recognition not supported.");
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';

    startBtn.addEventListener('click', () => {
        responseDiv.innerText = "Listening...";
        recognition.start();
    });
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        responseDiv.innerText = "Thinking...";
        fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                contents: [{ parts: [{ text: transcript }] }]
            })
        })
        .then(response => response.json())
        .then(data => {
            const aiReply = data.candidates[0].content.parts[0].text;
            responseDiv.innerText = aiReply;
        })
        .catch(error => {
            responseDiv.innerText = "Error getting response.";
        });
    };
} else {
    alert("Speech Recognition not supported.");
}