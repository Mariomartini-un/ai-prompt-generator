const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Check if we have a valid OpenAI API key
const hasValidApiKey = process.env.OPENAI_API_KEY && 
                       process.env.OPENAI_API_KEY.startsWith('sk-') && 
                       process.env.OPENAI_API_KEY.length > 20;

app.post('/api/generate', async (req, res) => {
  const { topic, goal } = req.body;

  console.log('Received request:', { topic, goal });

  try {
    // If we have a valid API key, try to use OpenAI
    if (hasValidApiKey) {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert prompt engineer. Generate a detailed AI prompt based on the user's topic and goal."
          },
          {
            role: "user",
            content: `Topic: ${topic}. Goal: ${goal}. Please generate a ready-to-use prompt.`
          }
        ],
      });
      
      res.json({ prompt: completion.choices[0].message.content });
    } else {
      // MOCK MODE - No API key or invalid key
      console.log('🎭 Using mock mode');
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockPrompt = `You are an expert in ${topic}. Your goal is to help the user ${goal}.

Please provide:
1. A clear, step-by-step approach
2. Practical examples
3. Common pitfalls to avoid
4. Actionable next steps

Format your response in a friendly, encouraging tone.`;

      res.json({ prompt: mockPrompt });
    }
  } catch (error) {
    console.error('API Error, falling back to mock:', error.message);
    
    // Always return a clean mock on error
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const mockPrompt = `You are an expert in ${topic}. Your goal is to help the user ${goal}.

Please provide:
1. A clear, step-by-step approach
2. Practical examples  
3. Common pitfalls to avoid
4. Actionable next steps

Format your response in a friendly, encouraging tone.`;
    
    res.json({ prompt: mockPrompt });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(hasValidApiKey ? '✅ OpenAI API key detected' : '🎭 Running in MOCK MODE');
});