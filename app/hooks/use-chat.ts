'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { useTransition } from 'react';
import anime from 'animejs';
import { Message, ModelId, AVAILABLE_MODELS } from '../lib/types';
import { ANIMATION_CONFIG, createMessage } from '../lib/constants';

export function useChat() {
  const [selectedModel, setSelectedModel] = useState<ModelId>(AVAILABLE_MODELS[0].id);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isPending, startTransition] = useTransition();
  
  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastMessageRef = useRef<Message | null>(null);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoized values
  const selectedModelData = useMemo(
    () => AVAILABLE_MODELS.find(m => m.id === selectedModel),
    [selectedModel]
  );

  const canSubmit = input.trim().length > 0 && !isLoading && !isPending;

  // Optimized scroll with cleanup
  const scrollToBottom = useCallback(() => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    
    scrollTimeoutRef.current = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'end',
      });
    }, 50);
  }, []);

  // Theme initialization with cleanup
  useEffect(() => {
    const initializeTheme = (): boolean => {
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return savedTheme === 'dark' || (!savedTheme && prefersDark);
    };

    setIsDarkMode(initializeTheme());

    // Page load animations
    animationTimeoutRef.current = setTimeout(() => {
      anime({
        targets: '.initial-fade',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: ANIMATION_CONFIG.pageLoad.duration,
        easing: ANIMATION_CONFIG.pageLoad.easing,
        delay: anime.stagger(ANIMATION_CONFIG.pageLoad.stagger),
      });

      if (headerRef.current) {
        anime({
          targets: headerRef.current,
          scale: [0.8, 1],
          opacity: [0, 1],
          duration: 1000,
          easing: 'easeOutElastic(1, .8)',
        });
      }
    }, 100);

    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // Theme management with optimized DOM updates
  useEffect(() => {
    const htmlElement = document.documentElement;
    const wasDark = htmlElement.classList.contains('dark');
    
    if (isDarkMode) {
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      htmlElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    // Only animate if theme actually changed
    if (wasDark !== isDarkMode) {
      anime({
        targets: 'body',
        backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
        duration: ANIMATION_CONFIG.theme.duration,
        easing: ANIMATION_CONFIG.theme.easing,
      });
    }
  }, [isDarkMode]);

  // Message animations with performance optimization
  useEffect(() => {
    if (messages.length === 0) return;

    const lastMessage = messages[messages.length - 1];
    
    if (lastMessageRef.current?.id !== lastMessage.id) {
      const messageElements = document.querySelectorAll('.message-animate');
      const lastMessageElement = messageElements[messageElements.length - 1];
      
      if (lastMessageElement) {
        anime({
          targets: lastMessageElement,
          opacity: [0, 1],
          translateY: [lastMessage.role === 'user' ? 20 : -20, 0],
          scale: [0.9, 1],
          duration: ANIMATION_CONFIG.message.duration,
          easing: ANIMATION_CONFIG.message.easing,
          complete: scrollToBottom,
        });
      }
      
      lastMessageRef.current = lastMessage;
    }

    // Auto-scroll with debouncing
    if (!isLoading && messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, isLoading, scrollToBottom]);

  // Event handlers
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    
    // Debounced animation
    if (inputRef.current) {
      anime({
        targets: inputRef.current,
        scale: [1, 1.005, 1],
        duration: ANIMATION_CONFIG.button.duration,
        easing: ANIMATION_CONFIG.button.easing,
      });
    }
  }, []);

  const handleModelChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ModelId;
    setSelectedModel(value);
    
    anime({
      targets: e.target,
      scale: [1, 1.05, 1],
      duration: ANIMATION_CONFIG.button.duration,
      easing: ANIMATION_CONFIG.button.easing,
    });
  }, []);

  const handleThemeToggle = useCallback(() => {
    startTransition(() => {
      setIsDarkMode(prev => !prev);
    });

    // Animation feedback
    anime({
      targets: 'button[onClick*="handleThemeToggle"]',
      rotate: [0, 360],
      scale: [1, 1.2, 1],
      duration: 500,
      easing: ANIMATION_CONFIG.button.easing,
    });
  }, [startTransition]);

  const copyToClipboard = useCallback(async (text: string, event?: React.MouseEvent<HTMLButtonElement>) => {
    const copyButton = event?.currentTarget;
    
    if (copyButton) {
      anime({
        targets: copyButton,
        scale: [1, 1.2, 1],
        color: ['#6b7280', '#10b981', '#6b7280'],
        duration: 300,
        easing: ANIMATION_CONFIG.button.easing,
      });
    }

    try {
      await navigator.clipboard.writeText(text);
      setShowToast(true);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  }, []);

  const exportConversation = useCallback(() => {
    const text = messages
      .map((m) => `${m.role === 'user' ? 'You' : 'AI'}: ${m.content}`)
      .join('\n\n---\n\n');
    
    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-${new Date().toISOString()}.md`;
    a.click();
    URL.revokeObjectURL(url);

    // Success animation
    anime({
      targets: '.success-pulse',
      scale: [1, 1.1, 1],
      boxShadow: ['0 0 0 0 rgba(34, 197, 94, 0.7)', '0 0 0 10px rgba(34, 197, 94, 0)'],
      duration: 500,
      easing: ANIMATION_CONFIG.button.easing,
    });
  }, [messages]);

  // Optimized form submission with error handling
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    const submitButton = e.currentTarget.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    if (submitButton) {
      anime({
        targets: submitButton,
        scale: [1, 0.95, 1],
        duration: ANIMATION_CONFIG.button.duration,
        easing: ANIMATION_CONFIG.button.easing,
      });
    }

    const userMessage = createMessage('user', input.trim());
    
    startTransition(() => {
      setMessages(prev => [...prev, userMessage]);
      setInput('');
      setIsLoading(true);
    });

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, userMessage],
          model: selectedModel 
        }),
      });

      if (!response.ok) throw new Error('Failed to send message');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantContent = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          assistantContent += decoder.decode(value, { stream: true });
        }
      }

      const assistantMessage = createMessage('assistant', assistantContent || 'No response');
      
      startTransition(() => {
        setMessages(prev => [...prev, assistantMessage]);
        setIsLoading(false);
      });
    } catch (error) {
      console.error('Chat error:', error);
      
      // Error animation
      anime({
        targets: '.error-shake',
        translateX: [-10, 10, -10, 10, 0],
        duration: 500,
        easing: ANIMATION_CONFIG.button.easing,
      });
      
      startTransition(() => {
        setIsLoading(false);
      });
      
      alert('Failed to send message. Please try again.');
    }
  }, [input, canSubmit, messages, selectedModel, startTransition]);

  return {
    // State
    selectedModel,
    isDarkMode,
    messages,
    input,
    isLoading,
    showToast,
    canSubmit,
    selectedModelData,
    
    // Refs
    messagesEndRef,
    headerRef,
    inputRef,
    
    // Actions
    setInput,
    setShowToast,
    
    // Handlers
    handleInputChange,
    handleModelChange,
    handleThemeToggle,
    copyToClipboard,
    exportConversation,
    handleSubmit,
  };
}
