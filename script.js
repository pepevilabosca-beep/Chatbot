let step = 0;
let reservationData = { name: "", date: "", time: "", guests: "" };

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    input.value = '';

    // Simple Bot Logic
    setTimeout(() => {
        if (step === 0) {
            reservationData.name = message;
            addMessage(`Hi ${message}! How many guests will be joining us?`, 'bot');
            step++;
        } else if (step === 1) {
            reservationData.guests = message;
            addMessage(`Perfect. What date would you like? (e.g., Oct 12th)`, 'bot');
            step++;
        } else if (step === 2) {
            reservationData.date = message;
            addMessage(`And finally, what time?`, 'bot');
            step++;
        } else if (step === 3) {
            reservationData.time = message;
            addMessage(`Got it! I've reserved a table for ${reservationData.guests} on ${reservationData.date} at ${reservationData.time} under the name ${reservationData.name}. See you then!`, 'bot');
            step++;
        }
    }, 800);
}

function addMessage(text, sender) {
    const body = document.getElementById('chat-body');
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${sender}`;
    msgDiv.innerText = text;
    body.appendChild(msgDiv);
    body.scrollTop = body.scrollHeight;
}
