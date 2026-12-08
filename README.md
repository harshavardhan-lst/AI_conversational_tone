# AI Conversational Interview Coach (Text-to-Text Version)

Run the documented text-to-text app from `text-coach/backend` and `text-coach/frontend`. The top-level `backend/` and `frontend/` folders are not used by these instructions. Copy [`text-coach/backend/.env.example`](text-coach/backend/.env.example) to `text-coach/backend/.env` before starting the API.

## Project Abstract

This project presents an AI-powered conversational interview platform designed to simulate real-world interview experiences across multiple rounds such as technical, managerial, and HR interviews. The system allows users to select interview domains, roles, and interaction tones (e.g., HR, Manager, Recruiter), enabling personalized and structured interview preparation.

The platform leverages Large Language Models (LLMs) to dynamically generate context-aware questions and adapt follow-up queries based on user responses. It maintains conversational memory to ensure continuity and provides detailed feedback on performance, including strengths and areas of improvement.

The system is designed as a full-stack application integrating modern NLP techniques, enabling users to practice communication skills and improve interview readiness through realistic simulations. Future enhancements include voice-based interaction and real-time speech evaluation.

---

## Problem Statement

In recent years, many candidates fail to clear multiple rounds of interviews (technical, managerial, HR) despite having adequate knowledge. This is primarily due to:

* Lack of exposure to multi-round interview structures
* Over-preparation for only one type of round (e.g., only DSA or only HR)
* Weak communication and articulation skills
* Limited access to realistic interview practice environments

Most existing platforms focus only on coding or static question banks and fail to simulate adaptive, real-time interview scenarios.

This project aims to solve these challenges by building a personalized AI-driven interview system that:

* Simulates different interview roles (HR, Manager, Recruiter)
* Adapts questions dynamically based on user responses
* Helps users improve both technical knowledge and communication skills
* Provides structured feedback for continuous improvement

---

## Tech Stack

### Frontend

* React.js
* TypeScript
* Tailwind CSS
* Vite

### Backend

* Node.js / Express
* @langchain/google-genai (Gemini AI Models)
* REST APIs

---

## System Flow

1. User logs into the platform
2. User selects:

   * Interview topic (DSA, HR, System Design, etc.)
   * Resume (optional input)
3. User selects interview tone:

   * HR
   * Manager
   * Recruiter
4. AI starts the interview session:

   * Generates questions dynamically
   * Adapts based on user responses
5. System maintains conversational memory
6. After completion:

   * AI generates detailed feedback
   * Provides strengths and improvement suggestions

---

## Key Features

* Role-based interview simulation (HR / Manager / Recruiter)
* Adaptive question generation using LLMs
* Multi-round interview flow support
* Context-aware conversational memory
* AI-generated feedback with scoring
* Full-stack implementation (frontend + backend + AI integration)

---

## Setup & Local Development

### 1. Configure the Backend Environment
1. Navigate to \`text-coach/backend\`.
2. Ensure you have your \`GOOGLE_API_KEY\` set in your \`.env\` file.
3. Install dependencies: \`npm install\`
4. Run the server: \`npm run dev\`

### 2. Configure the Frontend Application
1. Navigate to \`text-coach/frontend\`.
2. Install dependencies: \`npm install\`
3. Startup Vite: \`npm run dev\`
4. Open your browser on \`localhost:5174\` to access the dashboard.
