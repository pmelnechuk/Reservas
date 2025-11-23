// FIX: Replaced the entire file content from invalid HTML to a functional React component.
import React, { useState, useEffect, useRef } from 'react';
import type { Message } from '../types';
import { sendMessageToBot } from '../services/chatService';
import { CloseIcon, SendIcon, SpinnerIcon } from './icons/Icons';
import { useAuth } from '../hooks/useAuth';

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const { user } = useAuth();

  useEffect(() => {
    // Initialize with a hardcoded welcome message when the chat opens
    if (isOpen && messages.length === 0) {
      const initialMessage: Message = {
        id: `bot-${Date.now()}`,
        text: '¡Hola! Soy tu asistente de reservas en Selvarena. ¿En qué puedo ayudarte hoy?',
        sender: 'bot',
        timestamp: Date.now(),
      };
      setMessages([initialMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputValue,
      sender: 'user',
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const botMessage = await sendMessageToBot(userMessage.text, user);
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        text: 'Hubo un problema al enviar tu mensaje. Por favor, intenta de nuevo.',
        sender: 'bot',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-[calc(100%-3rem)] max-w-sm h-[calc(100%-6rem)] max-h-[600px] bg-white rounded-xl shadow-2xl flex flex-col z-40">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-brand-green text-white rounded-t-xl">
        <h3 className="font-bold text-lg font-poppins">Asistente de Reservas</h3>
        <button onClick={onClose} className="hover:text-gray-300">
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-brand-light-sand">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`rounded-lg px-4 py-2 max-w-[80%] break-words ${msg.sender === 'user' ? 'bg-brand-turquoise text-white' : 'bg-gray-200 text-brand-dark'}`}>
              <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="rounded-lg px-4 py-2 bg-gray-200 text-brand-dark flex items-center">
              <SpinnerIcon className="w-5 h-5 mr-2" />
              <span className="text-sm">Pensando...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white rounded-b-xl">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu mensaje..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-turquoise bg-white text-brand-dark"
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                handleSendMessage(e);
              }
            }}
          />
          <button type="submit" disabled={!inputValue.trim() || isLoading} className="bg-brand-turquoise text-white p-2.5 rounded-full hover:bg-opacity-90 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex-shrink-0">
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};