
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import { chatWithAI } from '../services/geminiService';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'مرحباً! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم في إدارة المدرسة؟', sender: 'bot', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Mock AI delay/Response or real call
    const responseText = await chatWithAI(input, messages);
    
    const botMsg: Message = {
        id: Date.now() + 1,
        text: responseText,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-300">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-100 bg-slate-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary to-cyan-400 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md">
                <Bot size={24} />
            </div>
            <div>
                <h3 className="font-bold text-gray-800">المساعد الذكي (Gemini)</h3>
                <p className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    متصل الآن
                </p>
            </div>
        </div>
        <button onClick={() => setMessages([])} className="text-gray-400 hover:text-primary transition" title="مسح المحادثة">
            <RefreshCw size={18} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/30">
        {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm mt-1
                        ${msg.sender === 'user' ? 'bg-gray-700' : 'bg-primary'}`}>
                        {msg.sender === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                    </div>
                    <div>
                        <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed
                            ${msg.sender === 'user' 
                                ? 'bg-gray-800 text-white rounded-tl-none' 
                                : 'bg-white text-gray-800 border border-gray-100 rounded-tr-none'}
                        `}>
                            {msg.text}
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 block px-1">{msg.time}</span>
                    </div>
                </div>
            </div>
        ))}
        {loading && (
            <div className="flex justify-start">
                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tr-none shadow-sm flex gap-2 items-center">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="relative flex items-center gap-2">
            <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب رسالتك هنا..." 
                className="w-full bg-slate-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-primary focus:border-primary block p-4 pl-12 outline-none transition"
            />
            <button 
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="absolute left-2 p-2 bg-primary text-white rounded-lg hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Send size={18} className={loading ? 'opacity-0' : ''} />
                {loading && <RefreshCw size={18} className="absolute top-2 left-2 animate-spin" />}
            </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
