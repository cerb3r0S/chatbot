'use client';

import { Message } from '../lib/types';
import { Markdown } from './markdown';
import anime from 'animejs';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  onCopyToClipboard: (text: string, event?: React.MouseEvent<HTMLButtonElement>) => void;
}

export function MessageList({ messages, isLoading, onCopyToClipboard }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 mt-12 sm:mt-20 initial-fade">
        <h2 className="text-xl sm:text-2xl mb-2">Welcome to Your AI Assistant</h2>
        <p className="text-sm sm:text-base">Start a conversation by typing below</p>
      </div>
    );
  }

  return (
    <>
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          onCopy={onCopyToClipboard}
        />
      ))}
      
      {isLoading && <LoadingIndicator />}
    </>
  );
}

function MessageItem({
  message,
  onCopy,
}: {
  message: Message;
  onCopy: (text: string, event?: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} message-animate`}>
      <div
        className={`max-w-[85%] sm:max-w-3/4 rounded-lg p-3 sm:p-4 ${
          isUser
            ? 'bg-[#FF7900] text-white'
            : 'bg-white dark:bg-gray-800 border dark:border-gray-700'
        }`}
      >
        <MessageHeader
          role={message.role}
          onCopy={() => onCopy(message.content)}
          showCopyButton={!isUser}
        />
        
        <div className="text-sm sm:text-base prose prose-sm sm:prose-base dark:prose-invert max-w-none">
          <Markdown content={message.content} />
        </div>
      </div>
    </div>
  );
}

function MessageHeader({
  role,
  onCopy,
  showCopyButton,
}: {
  role: Message['role'];
  onCopy: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  showCopyButton: boolean;
}) {
  return (
    <div className="flex justify-between items-start mb-2">
      <span className="font-bold text-sm sm:text-base">
        {role === 'user' ? 'You' : 'AI'}
      </span>
      
      {showCopyButton && (
        <button
          onClick={onCopy}
          className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          Copy
        </button>
      )}
    </div>
  );
}

function LoadingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg p-3 sm:p-4 max-w-[85%] sm:max-w-3/4">
        <div className="flex items-center space-x-2 typing-indicator">
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
