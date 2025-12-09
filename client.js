const socket = io();

let username = "";

// UI elementen
const usernameOverlay = document.getElementById("username-overlay");
const usernameInput = document.getElementById("username-input");
const enterChatBtn = document.getElementById("enter-chat");
const chatContainer = document.getElementById("chat-container");
const messagesDiv = document.getElementById("messages");
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");

// Gebruikersnaam instellen
enterChatBtn.addEventListener("click", () => {
    if (usernameInput.value.trim() === "") return;

    username = usernameInput.value.trim();
    usernameOverlay.classList.add("hidden");
    chatContainer.classList.remove("hidden");

    socket.emit("new user", username);
});

// Bericht verzenden
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (messageInput.value.trim() === "") return;

    socket.emit("chat message", {
        username: username,
        message: messageInput.value
    });

    messageInput.value = "";
});

// Berichten ontvangen
socket.on("chat message", (data) => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.innerHTML = `<strong>${data.username}</strong>: ${data.message}`;
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

// Nieuwe gebruiker
socket.on("user joined", (username) => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.style.background = "#d9eaff";
    div.textContent = `${username} is de chat binnengekomen.`;
    messagesDiv.appendChild(div);
});
