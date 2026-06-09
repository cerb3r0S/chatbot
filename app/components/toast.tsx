'use client';

import { useEffect, useRef, useCallback } from 'react';
import anime from 'animejs';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onHide: () => void;
}

const ANIMATION_CONFIG = {
  show: {
    duration: 300,
    easing: 'easeOutCubic',
  },
  hide: {
    duration: 250,
    easing: 'easeInCubic',
  },
  autoHide: 1000,
} as const;

export function Toast({ message, isVisible, onHide }: ToastProps) {
  const toastRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const hideToast = useCallback(() => {
    if (toastRef.current) {
      anime({
        targets: toastRef.current,
        opacity: [1, 0],
        scale: [1, 0.9],
        translateY: [0, -10],
        duration: ANIMATION_CONFIG.hide.duration,
        easing: ANIMATION_CONFIG.hide.easing,
        complete: onHide,
      });
    }
  }, [onHide]);

  const showToast = useCallback(() => {
    if (!toastRef.current) return;

    // Reset and show animation
    anime.set(toastRef.current, {
      opacity: 0,
      scale: 0.8,
      translateY: 20,
    });

    anime({
      targets: toastRef.current,
      opacity: [0, 1],
      scale: [0.8, 1],
      translateY: [20, 0],
      duration: ANIMATION_CONFIG.show.duration,
      easing: ANIMATION_CONFIG.show.easing,
    });

    // Auto-hide after delay
    timeoutRef.current = setTimeout(hideToast, ANIMATION_CONFIG.autoHide);
  }, [hideToast]);

  useEffect(() => {
    if (isVisible) {
      showToast();
    } else {
      // Clear any pending timeout if toast is hidden externally
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isVisible, showToast]);

  if (!isVisible) return null;

  return (
    <div
      ref={toastRef}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 bg-green-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 backdrop-blur-sm bg-opacity-95"
      role="alert"
      aria-live="polite"
    >
      <svg className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
      <span className="font-medium text-sm sm:text-base">{message}</span>
    </div>
  );
}
