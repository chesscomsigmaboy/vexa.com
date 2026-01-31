// Arrays for generating usernames
const adjectives = [
  "Cool",
  "Awesome",
  "Epic",
  "Mighty",
  "Swift",
  "Brave",
  "Clever",
  "Daring",
  "Fierce",
  "Grand",
  "Heroic",
  "Jolly",
  "Keen",
  "Lively",
  "Noble",
  "Proud",
  "Quick",
  "Radiant",
  "Strong",
  "Valiant",
  "Wise",
  "Zesty",
];
const nouns = [
  "Warrior",
  "Ninja",
  "Coder",
  "Explorer",
  "Hero",
  "Knight",
  "Mage",
  "Ranger",
  "Samurai",
  "Titan",
  "Voyager",
  "Wizard",
  "Adventurer",
  "Champion",
  "Defender",
  "Guardian",
  "Hunter",
  "Inventor",
  "Jester",
  "Leader",
  "Master",
  "Navigator",
  "Oracle",
  "Pilot",
  "Quester",
  "Rider",
  "Scholar",
  "Traveler",
];

const badWords = [
  "bad",
  "racist",
  "hate",
  "stupid",
  "idiot",
  "dumb",
  "ugly",
  "fat",
  "skinny",
  "short",
  "tall",
  "poor",
  "rich",
  "white",
  "black",
  "asian",
  "jew",
  "muslim",
  "christian",
  "gay",
  "lesbian",
  "trans",
  "queer",
  "fag",
  "nigger",
  "chink",
  "gook",
  "spic",
  "wetback",
  "kike",
  "heeb",
  "raghead",
  "infidel",
  "kaffir",
  "coon",
  "porchmonkey",
  "sandnigger",
  "towelhead",
  "cameljockey",
  "dothead",
  "currymuncher",
  "paki",
  "wog",
  "dago",
  "guido",
  "greaseball",
  "kraut",
  "frog",
  "limey",
  "pom",
  "yank",
  "gringo",
  "beaner",
  "wetback",
  "spic",
  "cholo",
  "naco",
  "wetback",
  "spic",
  "cholo",
  "naco",
  "wetback",
  "spic",
  "cholo",
  "naco",
]; // Basic list, can be expanded

function generateUsername() {
  let username = "";
  do {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    username = adj + noun;
    // Add a number if too short
    if (username.length < 5) {
      username += Math.floor(Math.random() * 100);
    }
  } while (
    username.length < 5 ||
    username.length > 24 ||
    containsBadWord(username)
  );
  return username;
}

function containsBadWord(str) {
  const lowerStr = str.toLowerCase();
  return badWords.some((word) => lowerStr.includes(word));
}

function validateUsername(username) {
  if (username.length < 5 || username.length > 24) {
    return "Username must be 5-24 characters long.";
  }
  if (containsBadWord(username)) {
    return "Username contains inappropriate content.";
  }
  return null; // Valid
}

// On page load
document.addEventListener("DOMContentLoaded", function () {
  const usernameElement = document.getElementById("username");
  let username = localStorage.getItem("username");
  if (!username) {
    username = generateUsername();
    localStorage.setItem("username", username);
  }
  usernameElement.textContent = username;

  // Register this user
  registerUser(username);

  // Rename functionality
  const renameIcon = document.getElementById("rename-icon");
  const inputContainer = document.getElementById("rename-input-container");
  const input = document.getElementById("new-username-input");
  const submitBtn = document.getElementById("submit-rename");
  const cancelBtn = document.getElementById("cancel-rename");
  const errorMsg = document.getElementById("error-message");

  renameIcon.addEventListener("click", function () {
    input.value = username;
    errorMsg.style.display = "none";
    inputContainer.classList.add("show");
  });

  cancelBtn.addEventListener("click", function () {
    inputContainer.classList.remove("show");
  });

  submitBtn.addEventListener("click", function () {
    const newUsername = input.value.trim();
    const error = validateUsername(newUsername);
    if (error) {
      errorMsg.textContent = error;
      errorMsg.style.display = "block";
    } else {
      username = newUsername;
      usernameElement.textContent = username;
      localStorage.setItem("username", username);
      registerUser(username);
      inputContainer.classList.remove("show");
    }
  });

  // ====== MESSAGING SYSTEM ======
  
  function registerUser(userName) {
    let registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    if (!registeredUsers.includes(userName)) {
      registeredUsers.push(userName);
      localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
    }
  }

  let currentChatUser = null;
  let conversations = JSON.parse(localStorage.getItem("conversations")) || {};

  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const contactsList = document.getElementById("contacts-list");
  const profileModal = document.getElementById("profile-modal");
  const chatWindow = document.getElementById("chat-window");
  const modalUsername = document.getElementById("modal-username");
  const messageBtn = document.getElementById("message-btn");
  const closeChatBtn = document.getElementById("close-chat");
  const chatInput = document.getElementById("chat-input");
  const sendMessageBtn = document.getElementById("send-message-btn");
  const chatMessages = document.getElementById("chat-messages");
  const chatUsernameEl = document.getElementById("chat-username");
  const modalCloseBtn = document.querySelector(".modal-close-btn");

  // Special AI contact
  const VEXA_AI = "Vexa.AI";

  // Search functionality
  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();
    
    if (query.length === 0) {
      searchResults.classList.remove("show");
      return;
    }

    searchResults.innerHTML = "";
    let found = false;

    // Check if searching for Vexa.AI
    if (VEXA_AI.toLowerCase().includes(query)) {
      found = true;
      const resultItem = document.createElement("div");
      resultItem.className = "search-result-item";
      resultItem.innerHTML = `<div class="search-result-text">✨ ${VEXA_AI}</div>`;
      resultItem.addEventListener("click", function () {
        showUserProfile(VEXA_AI);
        searchInput.value = "";
        searchResults.classList.remove("show");
      });
      searchResults.appendChild(resultItem);
    }

    // Search in registered users
    let registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    registeredUsers.forEach((userName) => {
      if (userName !== username && userName.toLowerCase().includes(query)) {
        found = true;
        const resultItem = document.createElement("div");
        resultItem.className = "search-result-item";
        resultItem.innerHTML = `<div class="search-result-text">${userName}</div>`;
        resultItem.addEventListener("click", function () {
          showUserProfile(userName);
          searchInput.value = "";
          searchResults.classList.remove("show");
        });
        searchResults.appendChild(resultItem);
      }
    });

    if (!found) {
      const resultItem = document.createElement("div");
      resultItem.className = "search-result-item search-error";
      resultItem.textContent = "Username doesn't exist.";
      searchResults.appendChild(resultItem);
    }

    searchResults.classList.add("show");
  });

  // Close search results when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-container")) {
      searchResults.classList.remove("show");
    }
  });

  // Show user profile modal
  function showUserProfile(userName) {
    const isAI = userName === VEXA_AI;
    modalUsername.textContent = isAI ? "✨ " + VEXA_AI : userName;
    profileModal.classList.remove("hidden");
    profileModal.classList.add("show");
    
    messageBtn.textContent = isAI ? "💬 Chat with AI" : `💬 Message`;
    messageBtn.innerHTML = isAI ? '<i class="fa-solid fa-comment"></i> Chat with AI' : '<i class="fa-solid fa-comment"></i> Message';
    
    messageBtn.onclick = function () {
      startConversation(userName);
      profileModal.classList.remove("show");
      profileModal.classList.add("hidden");
    };
  }

  // Close profile modal
  modalCloseBtn.addEventListener("click", function () {
    profileModal.classList.remove("show");
    profileModal.classList.add("hidden");
  });

  profileModal.addEventListener("click", function (e) {
    if (e.target === profileModal) {
      profileModal.classList.remove("show");
      profileModal.classList.add("hidden");
    }
  });

  // Start conversation
  function startConversation(userName) {
    currentChatUser = userName;
    const isAI = userName === VEXA_AI;
    chatUsernameEl.textContent = isAI ? "✨ " + VEXA_AI : userName;
    chatWindow.classList.remove("hidden");
    
    // Initialize conversation if it doesn't exist
    if (!conversations[userName]) {
      conversations[userName] = [];
    }

    // Add to contacts list if not already there
    addContactToList(userName);

    loadChatMessages(userName);
    chatInput.focus();
  }

  // Add contact to right sidebar
  function addContactToList(userName) {
    if (document.getElementById(`contact-${userName}`)) {
      return; // Already in list
    }

    const isAI = userName === VEXA_AI;
    const contactItem = document.createElement("div");
    contactItem.className = "nav-link-right";
    contactItem.id = `contact-${userName}`;
    contactItem.innerHTML = `
      <i class="fa-regular fa-circle-user nav-link-right-avatar"></i>
      <div class="nav-link-right-name">${isAI ? "✨ " + VEXA_AI : userName}</div>
    `;
    contactItem.addEventListener("click", function () {
      startConversation(userName);
      document.querySelectorAll(".nav-link-right").forEach(el => el.classList.remove("active"));
      this.classList.add("active");
    });

    contactsList.appendChild(contactItem);
  }

  // Load chat messages
  function loadChatMessages(userName) {
    chatMessages.innerHTML = "";
    const msgs = conversations[userName] || [];
    
    msgs.forEach((msg) => {
      const messageEl = document.createElement("div");
      messageEl.className = `message ${msg.sent ? "sent" : "received"}`;
      messageEl.innerHTML = `<div class="message-content">${msg.text}</div>`;
      chatMessages.appendChild(messageEl);
    });

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Send message to AI using Netlify backend
  async function sendAIMessage(messageText) {
    if (!conversations[currentChatUser]) {
      conversations[currentChatUser] = [];
    }

    conversations[currentChatUser].push({
      text: messageText,
      sent: true,
      timestamp: new Date().getTime()
    });

    localStorage.setItem("conversations", JSON.stringify(conversations));
    loadChatMessages(currentChatUser);

    // Show thinking indicator
    const thinkingEl = document.createElement("div");
    thinkingEl.className = "message received";
    thinkingEl.innerHTML = `<div class="message-content">AI is thinking...</div>`;
    chatMessages.appendChild(thinkingEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      // Call Netlify backend function
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: messageText
        })
      });

      const data = await response.json();

      if (data.reply) {
        const aiResponse = data.reply;
        conversations[currentChatUser].pop(); // Remove thinking message
        conversations[currentChatUser].push({
          text: aiResponse,
          sent: false,
          timestamp: new Date().getTime()
        });
        localStorage.setItem("conversations", JSON.stringify(conversations));
        loadChatMessages(currentChatUser);
      } else {
        throw new Error(data.error || "No response");
      }
    } catch (error) {
      conversations[currentChatUser].pop(); // Remove thinking message
      conversations[currentChatUser].push({
        text: "Sorry, I encountered an error. Please try again.",
        sent: false,
        timestamp: new Date().getTime()
      });
      localStorage.setItem("conversations", JSON.stringify(conversations));
      loadChatMessages(currentChatUser);
    }
  }

  // Send message
  function sendMessage() {
    const messageText = chatInput.value.trim();
    
    if (messageText.length === 0 || !currentChatUser) {
      return;
    }

    const isAI = currentChatUser === VEXA_AI;

    if (isAI) {
      sendAIMessage(messageText);
    } else {
      // Regular user message (send and get random response)
      if (!conversations[currentChatUser]) {
        conversations[currentChatUser] = [];
      }

      conversations[currentChatUser].push({
        text: messageText,
        sent: true,
        timestamp: new Date().getTime()
      });

      // Simulate response after a delay
      setTimeout(() => {
        const responses = [
          "Hey! 👋",
          "That's cool!",
          "I totally agree!",
          "Haha, nice!",
          "Tell me more!",
          "That's awesome!",
          "You're right!",
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        conversations[currentChatUser].push({
          text: randomResponse,
          sent: false,
          timestamp: new Date().getTime()
        });

        localStorage.setItem("conversations", JSON.stringify(conversations));
        loadChatMessages(currentChatUser);
      }, 500);

      localStorage.setItem("conversations", JSON.stringify(conversations));
      loadChatMessages(currentChatUser);
    }

    chatInput.value = "";
    chatInput.focus();
  }

  sendMessageBtn.addEventListener("click", sendMessage);

  chatInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Close chat window
  closeChatBtn.addEventListener("click", function () {
    chatWindow.classList.add("hidden");
    currentChatUser = null;
  });

  // Load saved conversations on page load
  Object.keys(conversations).forEach((userName) => {
    if (conversations[userName].length > 0) {
      addContactToList(userName);
    }
  });

  // Add Vexa.AI to contacts on load
  addContactToList(VEXA_AI);
});


