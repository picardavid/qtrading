const BOT_TOKEN = "8585637234:AAFySKRcFEDroF3BhzYFPE5pSy_PywyA2a4";
const CHAT_ID = "6130837169"; // заменишь на свой ID если нужно

document.getElementById("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("formStatus");

    if (!email || !message) {
        status.textContent = "Please fill all fields.";
        status.style.color = "orange";
        return;
    }

    status.textContent = "Sending...";
    status.style.color = "#ffffff";

    const text = `📩 *New message from QTrading Contact Form:*\n\n` +
                 `👤 Email: ${email}\n` +
                 `💬 Message:\n${message}`;

    try {
        const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: "Markdown",
            }),
        });

        if (res.ok) {
            status.textContent = "Message sent successfully!";
            status.style.color = "#4dffb9";
            document.getElementById("contactForm").reset();
        } else {
            status.textContent = "Failed to send message. Try again later.";
            status.style.color = "red";
        }
    } catch (err) {
        status.textContent = "Error connecting to server.";
        status.style.color = "red";
    }
});
