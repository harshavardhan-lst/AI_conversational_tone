import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Send, User, Bot, Loader2, Sparkles, LogOut, CheckCircle, Target, Briefcase } from "lucide-react";

interface Message {
  text: string;
  sender: "user" | "bot";
}

interface Feedback {
  subject: string;
  candidate_score: number;
  feedback: string;
  areas_of_improvement: string;
}

export default function App() {
  const [sessionInfo, setSessionInfo] = useState<{ id: string | null; subject: string; tone: string }>({
    id: null,
    subject: "Software Engineering",
    tone: "Interviewer",
  });
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const startInterview = async (subject: string, tone: string) => {
    setIsTyping(true);
    try {
      const res = await axios.post("http://localhost:5000/api/start-interview", { subject, tone });
      setSessionInfo({ id: res.data.sessionId, subject, tone });
      setMessages([{ text: res.data.question, sender: "bot" }]);
    } catch (err) {
      console.error(err);
      alert("Failed to start the interview. Is the backend running?");
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;
    
    // Add User Answer
    const newMessages: Message[] = [...messages, { text: inputValue, sender: "user" }];
    setMessages(newMessages);
    const answer = inputValue;
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/api/submit-answer", {
        sessionId: sessionInfo.id,
        answer,
      });

      setMessages([...newMessages, { text: res.data.question, sender: "bot" }]);
      
      if (res.data.isComplete) {
        setInterviewComplete(true);
      }
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { text: "Connection error. Please try again.", sender: "bot" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const getFeedback = async () => {
    setIsTyping(true);
    try {
      const res = await axios.post("http://localhost:5000/api/get-feedback", {
        sessionId: sessionInfo.id,
      });
      setFeedback(res.data.feedback);
    } catch (err) {
      console.error(err);
      alert("Failed to get feedback.");
    } finally {
      setIsTyping(false);
    }
  };

  const resetState = () => {
    setSessionInfo({ id: null, subject: "Software Engineering", tone: "Interviewer" });
    setMessages([]);
    setInterviewComplete(false);
    setFeedback(null);
    setInputValue("");
  };

  // 1) Render Landing Setup
  if (!sessionInfo.id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
              <Sparkles className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">AI Interview Coach</h1>
          </div>
          <p className="text-slate-400 mb-8">
            Experience realistic, multi-round, text-based interviews adapted to your responses.
          </p>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Subject / Domain</label>
              <input
                type="text"
                placeholder="e.g. Frontend Engineering, Data Science..."
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                value={sessionInfo.subject}
                onChange={(e) => setSessionInfo({ ...sessionInfo, subject: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Interview Tone</label>
              <select
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none"
                value={sessionInfo.tone}
                onChange={(e) => setSessionInfo({ ...sessionInfo, tone: e.target.value })}
              >
                <option value="HR">HR / Behavioral</option>
                <option value="Manager">Manager / Leadership</option>
                <option value="Technical Interviewer">Technical Interviewer</option>
              </select>
            </div>

            <button
              onClick={() => startInterview(sessionInfo.subject, sessionInfo.tone)}
              disabled={isTyping}
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20"
            >
              {isTyping ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Start Interview Simulation</span>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2) Render Feedback Mode
  if (feedback) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 flex flex-col items-center">
        <div className="max-w-4xl w-full">
          <button 
            onClick={resetState}
            className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>End Session</span>
          </button>
          
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 mb-8">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">Feedback Summary</h1>
            <p className="text-slate-400 mb-8">Subject: {feedback.subject}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="col-span-1 bg-slate-800/50 p-6 rounded-2xl flex flex-col items-center justify-center border border-slate-700">
                <Target className="w-12 h-12 text-indigo-400 mb-4" />
                <h2 className="text-5xl font-black text-white">{feedback.candidate_score}<span className="text-2xl text-slate-500">/5</span></h2>
                <p className="text-slate-400 uppercase tracking-wider text-sm mt-2 font-bold">Overall Score</p>
              </div>
              
              <div className="col-span-2 bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="flex items-center space-x-3 mb-4 text-emerald-400">
                  <CheckCircle className="w-6 h-6" />
                  <h3 className="text-xl font-bold text-white">Strengths & Feedback</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">{feedback.feedback}</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <div className="flex items-center space-x-3 mb-4 text-orange-400">
                <Briefcase className="w-6 h-6" />
                <h3 className="text-xl font-bold text-white">Areas to Improve</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">{feedback.areas_of_improvement}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3) Render Interview Chat Interface
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-10 flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-3 max-w-4xl mx-auto w-full">
          <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-100 leading-tight">Mock Interview</h1>
            <p className="text-xs text-slate-400">{sessionInfo.subject} • {sessionInfo.tone}</p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 w-full max-w-4xl p-4 overflow-y-auto space-y-6 pb-32 pt-8">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            {msg.sender === "bot" && (
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center mr-3 flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.sender === "user" 
                ? "bg-slate-100 text-slate-900 rounded-br-sm" 
                : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex w-full justify-start">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center mr-3">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 rounded-bl-sm flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse"></span>
              <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-75"></span>
              <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse delay-150"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="w-full fixed bottom-0 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col space-y-4">
          {interviewComplete && !feedback && (
            <div className="flex justify-center mb-2">
              <button 
                onClick={getFeedback}
                disabled={isTyping}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-full font-bold flex items-center space-x-2 shadow-lg shadow-emerald-500/20 transition-all"
              >
                {isTyping ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Generate Feedback Report</span>}
              </button>
            </div>
          )}
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="relative flex items-end w-full"
          >
            <textarea
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-4 pr-14 py-4 text-white focus:outline-none focus:border-indigo-500 placeholder-slate-500 resize-none overflow-hidden"
              rows={Math.min(4, inputValue.split('\n').length || 1)}
              placeholder="Type your response here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              disabled={isTyping || interviewComplete}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping || interviewComplete}
              className="absolute right-3 bottom-3 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
