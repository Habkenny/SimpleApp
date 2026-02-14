
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Volume2 } from 'lucide-react';
import { chatWithPulse, speakText } from '../services/gemini';
import { ChatMessage } from '../types';

const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: 'Hi there! I’m Pulse. How can I help you optimize your day?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithPulse([], input);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <header className="px-2 mb-4">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          Pulse <Sparkles className="text-indigo-600" size={24} />
        </h1>
        <p className="text-slate-500">Your intelligent neural assistant.</p>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-2 space-y-4 pb-4 scroll-smooth no-scrollbar"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-indigo-600' : 'bg-white border border-slate-200 shadow-sm'
              }`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Sparkles size={16} className="text-indigo-600" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm relative group ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
              }`}>
                {msg.content}
                {msg.role === 'assistant' && (
                  <button 
                    onClick={() => speakText(msg.content)}
                    className="absolute -right-10 top-2 p-1.5 bg-slate-50 text-slate-400 rounded-full hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Volume2 size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2 p-2 bg-white rounded-3xl border border-slate-100 shadow-lg mb-4">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything..."
          className="flex-1 bg-transparent px-4 py-2 outline-none text-sm font-medium"
        />
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white disabled:bg-slate-300 transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatView;
