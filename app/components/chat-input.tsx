'use client';

import { useRef, useCallback, forwardRef } from 'react';
import anime from 'animejs';
import { ANIMATION_CONFIG } from '../lib/constants';

interface ChatInputProps {
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  canSubmit: boolean;
}

export const ChatInput = forwardRef<HTMLInputElement, ChatInputProps>(({
  input,
  onInputChange,
  onSubmit,
  isLoading,
  canSubmit,
}, ref) => {
  const handleInputFocus = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    anime({
      targets: e.target,
      borderColor: ['#6b7280', '#FF7900'],
      duration: 300,
      easing: ANIMATION_CONFIG.button.easing,
    });
  }, []);

  return (
    <form onSubmit={onSubmit} className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700 initial-fade">
      <div className="flex gap-2">
        <InputField
          ref={ref}
          value={input}
          onChange={onInputChange}
          onFocus={handleInputFocus}
          disabled={isLoading}
        />
        
        <SubmitButton
          isLoading={isLoading}
          canSubmit={canSubmit}
        />
      </div>
    </form>
  );
});

ChatInput.displayName = 'ChatInput';

function InputField({
  ref,
  value,
  onChange,
  onFocus,
  disabled,
}: {
  ref: React.ForwardedRef<HTMLInputElement>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled: boolean;
}) {
  return (
    <input
      ref={ref}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      placeholder="Write your message... (Press Enter to send)"
      className="flex-1 border rounded-lg px-3 py-2 sm:px-4 sm:py-3 bg-background text-foreground border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FF7900] error-shake text-sm sm:text-base"
      disabled={disabled}
    />
  );
}

function SubmitButton({
  isLoading,
  canSubmit,
}: {
  isLoading: boolean;
  canSubmit: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={!canSubmit}
      className="bg-[#FF7900] text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity text-sm sm:text-base"
    >
      {isLoading ? (
        <span className="flex items-center">
          <LoadingSpinner />
          Sending...
        </span>
      ) : (
        'Send'
      )}
    </button>
  );
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 mr-2" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
    </svg>
  );
}
