'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useEffect, useRef, useMemo, useCallback } from 'react';
import anime from 'animejs';

interface MarkdownProps {
  content: string;
}

const ANIMATION_CONFIG = {
  fadeIn: {
    duration: 600,
    easing: 'easeOutCubic',
    stagger: 100,
    startDelay: 100,
  },
  codeBlock: {
    duration: 600,
    easing: 'easeInOutQuad',
    stagger: 200,
    startDelay: 500,
  },
  blockquote: {
    duration: 400,
    easing: 'easeOutQuad',
    stagger: 100,
    startDelay: 300,
  },
  list: {
    duration: 400,
    easing: 'easeOutQuad',
    stagger: 50,
    startDelay: 400,
  },
} as const;

export function Markdown({ content }: MarkdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousContent = useRef(content);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize cleaned content to avoid unnecessary re-processing
  const cleaned = useMemo(() => 
    content.replace(/<think>[\s\S]*?<\/think>/gi, ''),
    [content]
  );


  const animateElements = useCallback(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, code, pre, blockquote');
    

    anime.set(elements, { opacity: 0, translateY: 20 });


    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: ANIMATION_CONFIG.fadeIn.duration,
      easing: ANIMATION_CONFIG.fadeIn.easing,
      delay: anime.stagger(ANIMATION_CONFIG.fadeIn.stagger, { 
        start: ANIMATION_CONFIG.fadeIn.startDelay 
      }),
    });


    const codeBlocks = containerRef.current.querySelectorAll('pre code');
    if (codeBlocks.length > 0) {
      anime({
        targets: codeBlocks,
        backgroundColor: [
          { value: '#1e293b', duration: 0 },
          { value: '#334155', duration: 300 },
          { value: '#1e293b', duration: 300 }
        ],
        duration: ANIMATION_CONFIG.codeBlock.duration,
        easing: ANIMATION_CONFIG.codeBlock.easing,
        delay: anime.stagger(ANIMATION_CONFIG.codeBlock.stagger, { 
          start: ANIMATION_CONFIG.codeBlock.startDelay 
        }),
      });
    }


    const blockquotes = containerRef.current.querySelectorAll('blockquote');
    if (blockquotes.length > 0) {
      anime({
        targets: blockquotes,
        borderLeftWidth: ['0px', '4px'],
        paddingLeft: ['0px', '16px'],
        duration: ANIMATION_CONFIG.blockquote.duration,
        easing: ANIMATION_CONFIG.blockquote.easing,
        delay: anime.stagger(ANIMATION_CONFIG.blockquote.stagger, { 
          start: ANIMATION_CONFIG.blockquote.startDelay 
        }),
      });
    }

    const lists = containerRef.current.querySelectorAll('ul, ol');
    lists.forEach(list => {
      const items = list.querySelectorAll('li');
      if (items.length > 0) {
        anime({
          targets: items,
          translateX: [-20, 0],
          opacity: [0, 1],
          duration: ANIMATION_CONFIG.list.duration,
          easing: ANIMATION_CONFIG.list.easing,
          delay: anime.stagger(ANIMATION_CONFIG.list.stagger, { 
            start: ANIMATION_CONFIG.list.startDelay 
          }),
        });
      }
    });
  }, []);

  useEffect(() => {

    if (previousContent.current !== content) {
      // Clear any existing timeout
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }

      // Delay animation slightly to ensure DOM is ready
      animationTimeoutRef.current = setTimeout(animateElements, 50);
      
      previousContent.current = content;
    }

    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [content, cleaned, animateElements]);

  return (
    <div ref={containerRef} className="prose dark:prose-invert max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {cleaned}
      </ReactMarkdown>
    </div>
  );
}