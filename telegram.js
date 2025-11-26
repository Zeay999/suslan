// Telegram Bot Configuration
// Replace these with your actual Telegram Bot Token and Chat ID
const TELEGRAM_BOT_TOKEN = "8554872436:AAGawg3yTcuW1Esx1_k72l5WzQe1KfcD3wM"
const TELEGRAM_CHAT_ID = "-5017583486"

document.addEventListener("DOMContentLoaded", () => {
  const feedbackForm = document.getElementById("feedbackForm")
  const formStatus = document.getElementById("formStatus")

  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    // Get form data
    const name = document.getElementById("userName").value
    const phone = document.getElementById("userPhone").value
    const email = document.getElementById("userEmail").value
    const message = document.getElementById("userMessage").value

    // Format message for Telegram
    const telegramMessage = `
📧 Новая заявка с сайта SubScope

👤 Имя: ${name}
📱 Телефон: ${phone}
✉️ Почта: ${email}
💬 Сообщение: ${message}

🕐 Время: ${new Date().toLocaleString("ru-RU")}
        `

    // Show loading status
    formStatus.innerHTML = '<p style="color: #AA80EC;">Отправка...</p>'

    try {
      // Send message to Telegram
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: telegramMessage,
          parse_mode: "HTML",
        }),
      })

      const data = await response.json()

      if (data.ok) {
        formStatus.innerHTML = '<p style="color: #4CAF50;">✓ Сообщение успешно отправлено!</p>'
        feedbackForm.reset()

        // Clear success message after 5 seconds
        setTimeout(() => {
          formStatus.innerHTML = ""
        }, 5000)
      } else {
        throw new Error("Telegram API error")
      }
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      formStatus.innerHTML = '<p style="color: #f44336;">✗ Ошибка отправки. Попробуйте позже.</p>'
    }
  })
})
