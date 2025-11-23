
import React from 'react';
import { ChatIcon } from './icons/Icons';

interface ChatBubbleProps {
  onClick: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-brand-turquoise text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-30 transform hover:scale-110 transition-transform duration-200 ease-in-out"
      aria-label="Abrir chat de reservas"
    >
      <ChatIcon className="w-8 h-8" />
    </button>
  );
};
