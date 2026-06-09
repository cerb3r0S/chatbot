'use client';

import { AVAILABLE_MODELS, ModelId } from '../lib/types';
import anime from 'animejs';

interface ChatHeaderProps {
  selectedModel: ModelId;
  onModelChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onThemeToggle: () => void;
  isDarkMode: boolean;
  isLoading: boolean;
  messagesCount: number;
  onExportConversation: () => void;
}

export function ChatHeader({
  selectedModel,
  onModelChange,
  onThemeToggle,
  isDarkMode,
  isLoading,
  messagesCount,
  onExportConversation,
}: ChatHeaderProps) {
  return (
    <header className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
      <h1 className="text-xl sm:text-2xl font-bold text-[#FF7900] opacity-0 initial-fade">
        AI Chatbot
      </h1>
      
      <div className="flex gap-2 sm:gap-4 items-center">
        <ModelSelector
          selectedModel={selectedModel}
          onChange={onModelChange}
          disabled={isLoading}
        />
        
        <ThemeToggleButton
          isDarkMode={isDarkMode}
          onToggle={onThemeToggle}
          disabled={isLoading}
        />
        
        {messagesCount > 0 && (
          <ExportButton
            onExport={onExportConversation}
            disabled={isLoading}
          />
        )}
      </div>
    </header>
  );
}

function ModelSelector({ 
  selectedModel, 
  onChange, 
  disabled 
}: {
  selectedModel: ModelId;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
}) {
  return (
    <select
      value={selectedModel}
      onChange={onChange}
      className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-background text-foreground border-2 border-gray-300 dark:border-gray-600 
                 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/20 
                 hover:border-gray-400 dark:hover:border-gray-500 
                 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md
                 appearance-none 
                 bg-no-repeat bg-right-3 bg-center pr-6 sm:pr-8 font-medium initial-fade text-sm sm:text-base"
      disabled={disabled}
    >
      {AVAILABLE_MODELS.map((model) => (
        <option key={model.id} value={model.id}>
          {model.name}
        </option>
      ))}
    </select>
  );
}

function ThemeToggleButton({
  isDarkMode,
  onToggle,
  disabled,
}: {
  isDarkMode: boolean;
  onToggle: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors initial-fade text-sm sm:text-base"
      disabled={disabled}
    >
      {isDarkMode ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2"/>
          <path d="M12 20v2"/>
          <path d="m4.93 4.93 1.41 1.41"/>
          <path d="m17.66 17.66 1.41 1.41"/>
          <path d="M2 12h2"/>
          <path d="M20 12h2"/>
          <path d="m6.34 17.66-1.41 1.41"/>
          <path d="m19.07 4.93-1.41 1.41"/>
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
        </svg>
      )}
    </button>
  );
}

function ExportButton({
  onExport,
  disabled,
}: {
  onExport: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={onExport}
      className="p-2 rounded bg-green-500 text-white hover:bg-green-600 transition-colors success-pulse initial-fade text-sm sm:text-base"
      disabled={disabled}
    >
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    </button>
  );
}
