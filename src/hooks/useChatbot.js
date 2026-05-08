import { useState, useCallback } from 'react';
import { callAI, buildSystemPrompt } from '../services/aiService';
import { getChatHistory, saveChatHistory, clearChatHistory } from '../utils/localStorage';

export function useChatbot(issData, newsData) {
  const [messages, setMessages]     = useState(() => getChatHistory());
  const [isOpen, setIsOpen]         = useState(false);
  const [isTyping, setIsTyping]     = useState(false);
  const [inputValue, setInputValue] = useState('');

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim()) return;

      const userMsg = { role: 'user', content: text.trim(), id: Date.now() };
      const updated = [...messages, userMsg];
      setMessages(updated);
      saveChatHistory(updated);
      setInputValue('');
      setIsTyping(true);

      try {
        const systemPrompt = buildSystemPrompt(issData, newsData);
        const reply = await callAI(updated, systemPrompt);
        const botMsg = {
          role: 'assistant',
          content: reply,
          id: Date.now() + 1,
        };
        const final = [...updated, botMsg];
        setMessages(final);
        saveChatHistory(final);
      } catch (err) {
        const errMsg = {
          role: 'assistant',
          content: `⚠️ ${err.message || 'Something went wrong. Please try again.'}`,
          id: Date.now() + 1,
          isError: true,
        };
        const final = [...updated, errMsg];
        setMessages(final);
        saveChatHistory(final);
      } finally {
        setIsTyping(false);
      }
    },
    [messages, issData, newsData]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    clearChatHistory();
  }, []);

  const toggleOpen = useCallback(() => setIsOpen((v) => !v), []);

  return {
    messages,
    isOpen,
    isTyping,
    inputValue,
    setInputValue,
    sendMessage,
    clearChat,
    toggleOpen,
  };
}
