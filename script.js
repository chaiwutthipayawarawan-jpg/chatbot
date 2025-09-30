
function sendMessage() {
  const input = document.getElementById('user-input');
  const messageText = input.value.trim();

  if (messageText === "") return;

  const chatMessages = document.getElementById('chat-messages');

  // ข้อความของผู้ใช้
  const userMessage = document.createElement('div');
  userMessage.className = 'message user';
  userMessage.textContent = messageText;
  chatMessages.appendChild(userMessage);

  // เคลียร์ช่องพิมพ์
  input.value = "";

  // เลื่อนลงล่างสุด
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // บอทตอบกลับ
  setTimeout(() => {
    const botMessage = document.createElement('div');
    botMessage.className = 'message bot';

    if (messageText.includes("สวัสดี")) {
      botMessage.innerHTML = `<p>สวัสดีครับ! มีอะไรให้ช่วยครับ?</p>`;
    } else if (messageText.includes("แมว")) {
      botMessage.innerHTML = `<p>นี่คือรูปแมวน่ารักครับ 😸</p><img src="images/bot.png" alt="Bot">`;
    } else {
      botMessage.innerHTML = `<p>ผมยังไม่เข้าใจข้อความนี้ ลองพิมพ์ใหม่ได้นะครับ</p>`;
    }

    chatMessages.appendChild(botMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 600);
}
