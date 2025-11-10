// ai-fitness-web/src/pages/Chatbot.jsx
import React, { useState, useRef, useEffect } from 'react';
import { generateChatResponse } from '../utils/gemini';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: 'AI', text: 'Hello! I am your AI Fitness Assistant. Ask me anything about your diet, workouts, or motivation!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === '' || loading) return;

    const userMessage = { sender: 'User', text: input.trim() };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
        // 🔑 Call Gemini API directly from frontend
        const reply = await generateChatResponse(newMessages, userMessage.text);
        
        const aiResponse = { sender: 'AI', text: reply };
        setMessages((prev) => [...prev, aiResponse]);

    } catch (error) {
        console.error("Chatbot Error:", error);
        const errorMessage = error.message.includes('not configured') 
            ? "⚠️ API key not configured. Please create a .env.local file with VITE_GEMINI_API_KEY=your_key_here"
            : "Sorry, I'm having trouble connecting. Please try again.";
        setMessages((prev) => [...prev, { sender: 'AI', text: errorMessage }]);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', height: '85vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '5px' }}>
            🧠 AI Fitness Assistant
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Ask me anything about fitness, diet, or workouts!</p>
        </div>

        {/* Chat Window */}
        <div className="card" style={{ flexGrow: 1, overflowY: 'auto', padding: '20px', marginBottom: '20px', background: 'rgba(17, 17, 17, 0.8)' }}>
            {messages.map((msg, index) => (
                <div 
                    key={index} 
                    style={{ 
                        display: 'flex', 
                        justifyContent: msg.sender === 'User' ? 'flex-end' : 'flex-start', 
                        marginBottom: '10px' 
                    }}
                >
                    <div className="fade-in" style={{
                        maxWidth: '70%',
                        padding: '12px 18px',
                        borderRadius: '18px',
                        background: msg.sender === 'User' 
                          ? '#2a2a2a'
                          : 'var(--highlight-color)',
                        color: msg.sender === 'User' ? 'white' : 'white',
                        fontSize: '1rem',
                        boxShadow: msg.sender === 'User'
                          ? '0 4px 15px rgba(0, 0, 0, 0.3)'
                          : '0 4px 15px rgba(255, 68, 68, 0.4)',
                        fontWeight: '500',
                        border: msg.sender === 'User' ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
                    }}>
                        {msg.text}
                    </div>
                </div>
            ))}
            {loading && (
                <div style={{ textAlign: 'left', marginBottom: '10px' }}>
                    <div className="pulse" style={{ 
                      background: 'rgba(255, 68, 68, 0.1)', 
                      padding: '12px 18px', 
                      borderRadius: '18px', 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      border: '1px solid rgba(255, 68, 68, 0.3)'
                    }}>
                      <div className="spinner" style={{ width: '20px', height: '20px', margin: 0 }}></div>
                      <span style={{ color: 'var(--highlight-color)' }}>AI is thinking...</span>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="💭 Ask your fitness question..."
                disabled={loading}
                style={{ 
                  flexGrow: 1, 
                  padding: '15px 20px',
                  fontSize: '1rem',
                  borderRadius: '25px'
                }}
            />
            <button type="submit" disabled={loading} style={{ 
              padding: '15px 35px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}>
                {loading ? '⏳' : '🚀 Send'}
            </button>
        </form>
    </div>
  );
};

export default Chatbot;