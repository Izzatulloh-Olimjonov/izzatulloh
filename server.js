const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.post("/send-message", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Barcha maydonlarni to‘ldiring!"
            });
        }

        const text =
            `📩 Yangi portfolio xabari\n\n` +
            `👤 Ism: ${name}\n` +
            `📧 Email: ${email}\n\n` +
            `💬 Xabar: ${message}`;

        const response = await fetch(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: process.env.CHAT_ID,
                    text
                })
            }
        );

        const result = await response.json();

        if (!result.ok) {
            throw new Error("Telegram xabarni yubora olmadi");
        }

        res.json({ success: true });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Xabar yuborilmadi!"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server ${PORT}-portda ishlayapti`);
});