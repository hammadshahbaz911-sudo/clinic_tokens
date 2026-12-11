// ui.js: page and localStorage only. Booking and cancellation rules stay in logic.js.

const STORAGE_KEY = "clinic-tokens";
let clinic;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.tokens)) {
      return saved.tokens;
    }
  } catch (error) {
    // Corrupt or missing saved data starts with no bookings.
  }
  return [];
}

function saveState() {
  const tokens = clinic.getTokens();
  let nextToken = 1;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].token >= nextToken) {
      nextToken = tokens[i].token + 1;
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    nextToken: nextToken,
    tokens: tokens
  }));
}

function setMessage(message, isError) {
  const messageArea = document.getElementById("message");
  messageArea.textContent = message;
  messageArea.className = isError ? "error" : "success";
}

function render() {
  const list = document.getElementById("token-list");
  const tokens = clinic.getTokens();
  list.innerHTML = "";

  if (tokens.length === 0) {
    const row = document.createElement("li");
    row.textContent = "No tokens booked.";
    list.appendChild(row);
    return;
  }

  for (let i = 0; i < tokens.length; i++) {
    const item = tokens[i];
    const row = document.createElement("li");
    row.textContent = "#" + item.token + " - " + item.name +
      " (" + item.phone + ") - " + item.status;
    list.appendChild(row);
  }
}

function handleBook(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const result = clinic.book({ name: name, phone: phone });

  if (result.ok) {
    setMessage("Token #" + result.token + " booked.", false);
    saveState();
    render();
  } else {
    setMessage(result.error, true);
  }
}

function handleCancel() {
  const rawToken = document.getElementById("cancel-token").value;
  const token = rawToken.trim() === "" ? NaN : Number(rawToken);
  const result = clinic.cancel(token);

  if (result.ok) {
    setMessage("Token #" + rawToken + " cancelled.", false);
    saveState();
    render();
  } else {
    setMessage(result.error, true);
  }
}

function handleCallNext() {
  const result = clinic.callNext();
  if (result.ok) {
    setMessage("Calling token #" + result.token + ".", false);
    saveState();
    render();
  } else {
    setMessage(result.error, true);
  }
}

clinic = createClinic({ limit: 20, tokens: loadState() });
document.getElementById("book-form").addEventListener("submit", handleBook);
document.getElementById("cancel-button").addEventListener("click", handleCancel);
document.getElementById("call-next-button").addEventListener("click", handleCallNext);
render();
