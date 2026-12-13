const promptBox = document.getElementById("prompt");
const sendButton = document.getElementById("send");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const toolTitle = document.getElementById("toolTitle");

let selectedTool = "AI Chat";

function selectTool(name) {
  selectedTool = name;
  toolTitle.textContent = name;

  document.querySelectorAll(".tool").forEach(button => {
    button.classList.toggle("active", button.dataset.tool === name);
  });

  newChat();
}

document.querySelectorAll("[data-tool]").forEach(button => {
  button.addEventListener("click", () => {
    selectTool(button.dataset.tool);
  });
});

function newChat() {
  messages.innerHTML = "";
  messages.style.display = "none";
  welcome.style.display = "block";
  promptBox.value = "";
}

function addMessage(sender, text, isUser = false) {
  const message = document.createElement("div");
  message.className = "message" + (isUser ? " user" : "");

  const heading = document.createElement("strong");
  heading.textContent = sender;

  const content = document.createElement("div");
  content.textContent = text;

  message.append(heading, content);
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = promptBox.value.trim();

  if (!text) return;

  welcome.style.display = "none";
  messages.style.display = "block";

  addMessage("You", text, true);
  promptBox.value = "";

  sendButton.disabled = true;
  sendButton.textContent = "Thinking...";

  setTimeout(() => {
    addMessage(
      "NovaAI",
      "Welcome to NovaAI! Your " + selectedTool +
      " workspace is working. This is currently a design demo. " +
      "We'll connect the real AI engine in our next development stage."
    );

    sendButton.disabled = false;
    sendButton.textContent = "↑ Send";
  }, 900);
}

sendButton.addEventListener("click", sendMessage);

promptBox.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});
