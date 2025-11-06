
import React, { useState } from 'react';
import { SendIcon } from './icons';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3 space-x-reverse">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="اسأل عن سيرة النبي ﷺ..."
          className="flex-1 p-3 bg-gray-100 dark:bg-gray-900 rounded-2xl border-2 border-transparent focus:border-teal-500 focus:ring-0 resize-none transition-colors"
          rows={1}
          disabled={isLoading}
          style={{ maxHeight: '120px' }}
        />
        <button
          type="submit"
          disabled={isLoading || !message.trim()}
          className="p-3 bg-teal-600 text-white rounded-full hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
