'use client';

import { Toast } from './components/toast';
import { ChatHeader } from './components/chat-header';
import { MessageList } from './components/message-list';
import { ChatInput } from './components/chat-input';
import { useChat } from './hooks/use-chat';

export default function Home() {
  const {
    selectedModel,
    isDarkMode,
    messages,
    input,
    isLoading,
    showToast,
    canSubmit,
    selectedModelData,
    messagesEndRef,
    headerRef,
    inputRef,
    setInput,
    setShowToast,
    handleInputChange,
    handleModelChange,
    handleThemeToggle,
    copyToClipboard,
    exportConversation,
    handleSubmit,
  } = useChat();

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <div className="max-w-4xl mx-auto h-screen flex flex-col">
        <ChatHeader
          selectedModel={selectedModel}
          onModelChange={handleModelChange}
          onThemeToggle={handleThemeToggle}
          isDarkMode={isDarkMode}
          isLoading={isLoading}
          messagesCount={messages.length}
          onExportConversation={exportConversation}
        />

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
          <MessageList
            messages={messages}
            isLoading={isLoading}
            onCopyToClipboard={copyToClipboard}
          />
          
          <div ref={messagesEndRef} />
        </div>

        <ChatInput
          ref={inputRef}
          input={input}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          canSubmit={canSubmit}
        />
        
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 px-3 sm:px-4">
          Using: {selectedModelData?.name}
        </p>
      </div>
      
      <Toast 
        message="Copied!" 
        isVisible={showToast} 
        onHide={() => setShowToast(false)} 
      />
    </div>
  );
}