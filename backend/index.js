import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
    const { topic, goal } = req.body;

    try {
        const response = await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a prompt engineering expert. Generate high-quality AI prompts."
                    },
                    {
                        role: "user",
                        content: `Create useful AI prompts for topic: ${topic}, goal: ${goal}`
                    }
                ]
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json({
            result: response.data.choices[0].message.content
        });

    } catch (error) {
        res.json({ error: "Failed to generate prompts" });
    }
});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});