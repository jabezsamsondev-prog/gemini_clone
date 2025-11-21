const GEMINI_API_KEY = "AIzaSyC-sAE_Zgq2HGsFLg-YzGUTZxSiUChNDao";
const sendBtn = document.getElementById("send_btn");
const chatAreaDiv = document.querySelector(".chat-area");
const chatAnswerDiv = document.querySelector(".chat-answer");
const chatInputField = document.getElementById("chat-input-field");

function appendMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);
  messageDiv.innerHTML = text;
  chatAnswerDiv.appendChild(messageDiv);
  chatAreaDiv.scrollTop = chatAreaDiv.scrollHeight;
}

async function sendQuery(apiKey, query) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: query }] }] }),
    }
  );
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }
  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response";
}

sendBtn.addEventListener("click", async (e) => {
  if (e && typeof e.preventDefault === "function") e.preventDefault();

  // Reading the input
  const query = chatInputField.value.trim();

  if (!query) {
    alert("Empty Query, Nothing to send!");
    return;
  }

  const heading = chatAreaDiv.querySelector("h2");
  if (heading) heading.remove();

  // Show my question in UI
  appendMessage(query, "sender");

  // Clear input
  chatInputField.value = "";

  sendBtn.disabled = true;
  sendBtn.innerHTML = `<i class='bxr bx-loader-lines'></i>`;
  sendBtn.classList.add("rotate-btn");

  try {
    const text = await sendQuery(GEMINI_API_KEY, query);
    if (typeof marked !== "undefined" && typeof hljs !== "undefined") {
      marked.setOptions({
        breaks: true, // handle line breaks nicely
        highlight: function (code, lang) {
          if (lang && hljs.getLanguage(lang)) {
            return hljs.highlight(code, { language: lang }).value;
          } else {
            return hljs.highlightAuto(code).value;
          }
        },
      });
    }
    const formattedResponse = marked.parse(text);
    appendMessage(formattedResponse, "response");
  } catch (err) {
    appendMessage("⚠️ Error: " + err.message, "Google");
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = `<i class='bx bx-send'></i>`;
    sendBtn.classList.remove("rotate-btn");
  }
});

chatInputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendBtn.click();
  }
});
