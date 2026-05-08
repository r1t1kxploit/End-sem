import React, { useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Trash2, Bot, User } from 'lucide-react';
import { useChatbot } from '../hooks/useChatbot';

export default function Chatbot({ issData, newsData }) {
  const {
    messages,
    isOpen,
    isTyping,
    inputValue,
    setInputValue,
    sendMessage,
    clearChat,
    toggleOpen,
  } = useChatbot(issData, newsData);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {/* Chat Panel */}
      {isOpen && (
        <div className="card w-[350px] sm:w-[400px] h-[500px] mb-4 flex flex-col shadow-2xl animate-slide-up overflow-hidden border-space-500/20">
          {/* Header */}
          <div className="p-4 bg-space-600 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <div>
                <h3 className="font-bold text-sm">Space Assistant</h3>
                <p className="text-[10px] opacity-80">Dashboard Expert</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="p-1.5 hover:bg-white/20 rounded-lg transition"
                title="Clear Chat"
              >
                <Trash2 size={16} />
              </button>
              <button
                onClick={toggleOpen}
                className="p-1.5 hover:bg-white/20 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-cosmic-900/50">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center p-6 text-slate-400">
                <Bot size={40} className="mb-2 opacity-20" />
                <p className="text-sm">Hello! I'm your dashboard assistant.</p>
                <p className="text-xs mt-1">Ask me anything about the ISS or the current news!</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex gap-2 max-w-[85%]">
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-full bg-space-100 dark:bg-cosmic-700 flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot size={14} className="text-space-600" />
                      </div>
                    )}
                    <div
                      className={`px-3 py-2 rounded-2xl text-sm ${
                        msg.role === 'user'
                          ? 'bg-space-600 text-white rounded-tr-none'
                          : msg.isError
                          ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/40 rounded-tl-none'
                          : 'bg-white dark:bg-cosmic-800 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-cosmic-700 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-cosmic-600 flex items-center justify-center flex-shrink-0 mt-1">
                        <User size={14} className="text-slate-600 dark:text-slate-300" />
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-space-100 dark:bg-cosmic-700 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={14} className="text-space-600" />
                  </div>
                  <div className="bg-white dark:bg-cosmic-800 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 dark:border-cosmic-700">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-cosmic-800 border-t border-slate-100 dark:border-cosmic-700 flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 bg-slate-100 dark:bg-cosmic-700 border-none rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-space-500 outline-none"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="p-2 bg-space-600 text-white rounded-xl hover:bg-space-500 disabled:opacity-50 disabled:hover:bg-space-600 transition shadow-lg shadow-space-500/20"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={toggleOpen}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-slate-800 dark:bg-cosmic-700 rotate-90' : 'bg-space-600'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
