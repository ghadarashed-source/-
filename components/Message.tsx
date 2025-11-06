
import React from 'react';
import { ChatMessage, MessageAuthor } from '../types';
import { BotIcon } from './icons';

interface MessageProps {
  message: ChatMessage;
  logo: string | null;
}

const Message: React.FC<MessageProps> = ({ message, logo }) => {
  const isBot = message.author === MessageAuthor.BOT;

  return (
    <div className={`flex items-start gap-3 my-4 ${isBot ? '' : 'flex-row-reverse'}`}>
      <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700 overflow-hidden">
        {isBot ? (
          logo ? <img src={logo} alt="Bot" className="w-full h-full object-cover" /> : <BotIcon className="w-6 h-6 text-teal-600" />
        ) : (
          <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>
        )}
      </div>
      <div
        className={`max-w-xl p-4 rounded-2xl shadow ${
          isBot
            ? 'bg-white dark:bg-gray-700 rounded-br-none text-gray-800 dark:text-gray-200'
            : 'bg-teal-600 rounded-bl-none text-white'
        }`}
      >
        <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br />') }}></div>
      </div>
    </div>
  );
};

export default Message;
