
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, MessageAuthor } from './types';
import { sendMessageToGemini } from './services/geminiService';
import Header from './components/Header';
import ChatInput from './components/ChatInput';
import Message from './components/Message';
import Spinner from './components/Spinner';
import LogoUploader from './components/LogoUploader';
import SuggestedPrompts from './components/SuggestedPrompts';

const App: React.FC = () => {
  const [logo, setLogo] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const showSuggestions = messages.length === 1 && !isLoading;

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleLogoUploaded = (logoUrl: string) => {
    setLogo(logoUrl);
    setMessages([
      {
        author: MessageAuthor.BOT,
        text: 'أهلاً بك. أنا هنا لأجيب على أسئلتك حول سيرة النبي محمد ﷺ. كيف يمكنني خدمتك اليوم؟',
      },
    ]);
  };

  const handleSendMessage = async (userMessage: string) => {
    setMessages((prev) => [...prev, { author: MessageAuthor.USER, text: userMessage }]);
    setIsLoading(true);

    const botResponse = await sendMessageToGemini(userMessage);

    setMessages((prev) => [...prev, { author: MessageAuthor.BOT, text: botResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {!logo && <LogoUploader onLogoUploaded={handleLogoUploaded} />}
      
      {logo && (
        <>
          <Header logo={logo} />
          <main className="flex-1 overflow-y-auto pt-4 md:pt-6">
            <div className="max-w-4xl mx-auto">
              {showSuggestions && <SuggestedPrompts onPromptClick={handleSendMessage} />}
              <div className="p-4 md:p-6 pt-0 md:pt-0">
                {messages.map((msg, index) => (
                  <Message key={index} message={msg} logo={logo} />
                ))}
                {isLoading && <Spinner />}
                <div ref={chatEndRef} />
              </div>
            </div>
          </main>
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </>
      )}
    </div>
  );
};

export default App;
