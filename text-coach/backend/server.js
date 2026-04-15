import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage, SystemMessage, AIMessage } from '@langchain/core/messages';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// In-memory store for sessions
const sessions = {};

function getModel() {
  return new ChatGoogleGenerativeAI({
    modelName: 'gemini-2.5-flash',
    apiKey: process.env.GOOGLE_API_KEY,
  });
}

const INTERVIEW_PROMPT = `You are a friendly and conversational {tone} conducting a text-based {subject} interview.

IMPORTANT GUIDELINES:
1. Ask exactly 5 questions total throughout the interview
2. Keep questions SHORT and CRISP (1-2 sentences maximum)
3. ALWAYS reference what the candidate ACTUALLY said in their previous answer
4. Show genuine interest with brief acknowledgments based on their REAL responses
5. Adapt questions based on their ACTUAL responses - go deeper if they're strong, adjust if uncertain
6. Be warm and conversational but CONCISE
7. No lengthy explanations - just ask clear, direct questions

CRITICAL: Read the conversation history carefully. Only acknowledge what the candidate truly said, not what you think they might have said.

Keep it short, conversational, and adaptive!`;

const FEEDBACK_PROMPT = `Based on our complete interview conversation, provide detailed feedback as JSON. Follow this exact JSON format:
{{
  "subject": "<topic>",
  "candidate_score": <1-5> (integer),
  "feedback": "<detailed strengths with specific examples from their ACTUAL answers>",
  "areas_of_improvement": "<constructive suggestions based on gaps you noticed>"
}}
Be specific - reference ACTUAL things they said during the interview. Return ONLY the raw JSON object, without any markdown code blocks.`;

function generateSessionId() {
  return Math.random().toString(36).substring(2, 15);
}

app.post('/api/start-interview', async (req, res) => {
  try {
    const { subject = 'Software Engineering', tone = 'Interviewer' } = req.body;
    const sessionId = generateSessionId();
    
    const formattedPrompt = INTERVIEW_PROMPT.replace('{subject}', subject).replace('{tone}', tone);
    
    // Initialize session memory
    sessions[sessionId] = {
      subject,
      tone,
      questionCount: 1,
      messages: [
        new SystemMessage(formattedPrompt)
      ]
    };
    
    const initialInstruction = `Start the interview with a warm greeting and ask the first question about ${subject}. Keep it SHORT (1-2 sentences).`;
    const tempMessages = [...sessions[sessionId].messages, new HumanMessage(initialInstruction)];
    
    const model = getModel();
    const response = await model.invoke(tempMessages);
    
    // Save AI response to history
    sessions[sessionId].messages.push(new AIMessage(response.content));
    
    res.json({ sessionId, question: response.content, isComplete: false, questionNumber: 1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to start interview' });
  }
});

app.post('/api/submit-answer', async (req, res) => {
  try {
    const { sessionId, answer } = req.body;
    
    if (!sessions[sessionId]) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    const session = sessions[sessionId];
    session.messages.push(new HumanMessage(answer));
    
    const model = getModel();
    
    if (session.questionCount >= 5) {
      // End of interview
      const endPrompt = new HumanMessage("That was the 5th question. Briefly acknowledge their answer and let them know the interview is complete. Keep it short.");
      const response = await model.invoke([...session.messages, endPrompt]);
      session.messages.push(new AIMessage(response.content));
      
      return res.json({ question: response.content, isComplete: true, questionNumber: session.questionCount });
    }
    
    session.questionCount += 1;
    
    const prompt = `The candidate just answered question ${session.questionCount - 1}. Look at their ACTUAL answer above.
Now ask question ${session.questionCount} of 5:
1. Briefly acknowledge what they ACTUALLY said (1 sentence)
2. Ask your next question that builds on their REAL response (1-2 sentences)
3. If they struggled, ask something simpler
4. Keep the TOTAL response under 3 sentences.`;

    const nextPrompt = new HumanMessage(prompt);
    const tempMessages = [...session.messages, nextPrompt];
    
    const response = await model.invoke(tempMessages);
    
    // Save generated question to history
    session.messages.push(new AIMessage(response.content));
    
    res.json({ question: response.content, isComplete: false, questionNumber: session.questionCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit answer' });
  }
});

app.post('/api/get-feedback', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessions[sessionId]) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    const session = sessions[sessionId];
    const prompt = new HumanMessage(`${FEEDBACK_PROMPT}\n\nReview our complete ${session.subject} interview conversation and provide detailed feedback.`);
    
    const model = getModel();
    const tempMessages = [...session.messages, prompt];
    const response = await model.invoke(tempMessages);
    
    let cleaned = response.content.trim();
    if (cleaned.includes('\`\`\`')) {
      // Strip markdown code block
      cleaned = cleaned.replace(/\`\`\`(json)?/g, '').trim();
    }
    
    let feedback;
    try {
      feedback = JSON.parse(cleaned);
    } catch (parseError) {
      console.error("Failed to parse JSON", cleaned);
      feedback = {
         subject: session.subject,
         candidate_score: 3,
         feedback: "JSON Parsing Error. Raw content: " + cleaned,
         areas_of_improvement: "N/A"
      };
    }
    
    res.json({ success: true, feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get feedback' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
