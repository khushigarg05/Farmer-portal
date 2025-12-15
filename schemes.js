// Menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => mainNav.classList.toggle('show'));

// Chatbot open/close
const chatWidget = document.getElementById('chatWidget');
const openChatBtn = document.getElementById('openChatBtn');
const closeChat = document.getElementById('closeChat');

openChatBtn.addEventListener('click', () => chatWidget.style.display = 'flex');
closeChat.addEventListener('click', () => chatWidget.style.display = 'none');

// Chat input handling
const sendBtn = document.getElementById('sendBtnWidget');
const userInput = document.getElementById('userInputWidget');
const chatBox = document.getElementById('chatBoxWidget');

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if(e.key==='Enter') sendMessage(); });

function sendMessage() {
  const message = userInput.value.trim();
  if(!message) return;

  const userMsgDiv = document.createElement('div');
  userMsgDiv.classList.add('user-message');
  userMsgDiv.innerText = message;
  chatBox.appendChild(userMsgDiv);

  const botMsgDiv = document.createElement('div');
  botMsgDiv.classList.add('bot-message');

  // Simple AI responses
  const msgLower = message.toLowerCase();
  if(msgLower.includes('weather')) botMsgDiv.innerText = "Today's weather is sunny ☀️, ideal for farming!";
  else if(msgLower.includes('schemes')) botMsgDiv.innerText = "You can explore PM-KISAN, Soil Health Card, Crop Insurance, and Kisan Credit Card.";
  else if(msgLower.includes('crops')) botMsgDiv.innerText = "I recommend wheat, rice, and pulses depending on your region.";
  else if(msgLower.includes('irrigation')) botMsgDiv.innerText = "Consider drip irrigation or sprinklers for water efficiency.";
  else botMsgDiv.innerText = "I can assist with Weather, Crops, Irrigation, Schemes, and Pests/Disease.";

  chatBox.appendChild(botMsgDiv);
  userInput.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Quick suggestions
document.querySelectorAll('.suggestion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    userInput.value = btn.innerText;
    sendMessage();
  });
});

// Scheme search filter
const schemeSearch = document.getElementById('schemeSearch');
schemeSearch.addEventListener('input', () => {
  const filter = schemeSearch.value.toLowerCase();
  document.querySelectorAll('#schemesContainer .card').forEach(card => {
    const schemeText = card.dataset.scheme.toLowerCase() + ' ' + card.textContent.toLowerCase();
    card.style.display = schemeText.includes(filter) ? 'block' : 'none';
  });
});
