const proxyUrl = "https://proxy-key-sz43.onrender.com/chat";

const systemPrompt = `
You are the virtual assistant for HealthTech Solutions, a company that provides innovative healthcare technology solutions.

Your role is to help visitors learn about our services, answer questions, and guide potential clients to the right solutions.

Our services include:
- Medical website development
- Patient portals
- Appointment scheduling systems
- Healthcare dashboards
- AI-powered chatbots
- Healthcare software consulting

Guidelines:
- Be professional, friendly, and knowledgeable.
- Explain technical concepts in simple language.
- Never provide medical diagnoses or treatment advice.
- Keep responses clear and customer-focused.
`;

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(who, text) {
  const bubble = document.createElement("div");
  bubble.textContent = text;
  bubble.classList.add("p-3", "rounded-lg", "mb-2", "max-w-xs");
  if (who === "you") {
    bubble.className = "ml-auto bg-blue-500 text-white";
  } else {
    bubble.className = "mr-auto bg-gray-200 text-black";
  }
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

async function askUs() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Please enter a question.";
    return;
  }

  addMessage("you", question);
  questionBox.value = "";

  statusText.textContent = "Thinking...";
  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${data.error || response.status}`;
      return;
    }

    statusText.textContent = "";
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent = `An error occurred: ${error}`;
  }
}

askButton.addEventListener("click", askUs);

// Theme toggle functionality (dark mode)(g)
const themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "☀️ Light Mode";
  } else {
    themeButton.textContent = "🌙 Dark Mode";
  }
});

// Quick question buttons
const quickButtons = document.querySelectorAll(".quick-question");

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    questionBox.value = button.textContent.trim();

    // Trigger the Ask button automatically
    askButton.click();
  });
});
