export const ANIMATION_CONFIG = {
  pageLoad: {
    duration: 800,
    easing: 'easeOutCubic',
    stagger: 100,
  },
  message: {
    duration: 500,
    easing: 'easeOutCubic',
  },
  button: {
    duration: 200,
    easing: 'easeInOutQuad',
  },
  theme: {
    duration: 500,
    easing: 'easeInOutQuad',
  },
} as const;

// Utility functions
export const generateMessageId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const createMessage = (role: 'user' | 'assistant', content: string) => ({
  id: generateMessageId(),
  role,
  content,
});
