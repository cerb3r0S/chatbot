import { groq } from '@ai-sdk/groq';
import { streamText } from 'ai';

export const maxDuration = 30;

const ALLOWED_MODELS = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
  'meta-llama/llama-4-scout-17b-16e-instruct',
  'qwen/qwen3-32b',
  'moonshotai/kimi-k2-instruct',
] as const;

const SYSTEM_PROMPT = 'You are a helpful AI assistant. You respond clearly and concisely.';
const MAX_CONTEXT_MESSAGES = 20;

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// Validate and sanitize input
function validateRequest(data: unknown): { messages: Message[]; model: string } {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid request body');
  }

  const { messages, model } = data as Record<string, unknown>;

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error('Messages must be a non-empty array');
  }

  if (typeof model !== 'string' || !model.trim()) {
    throw new Error('Model must be a non-empty string');
  }

  // Validate and cast messages
  const validMessages = messages as Message[];
  if (!validMessages.every(msg => 
    msg && 
    typeof msg === 'object' && 
    'role' in msg && 
    'content' in msg &&
    ['user', 'assistant', 'system'].includes(msg.role) &&
    typeof msg.content === 'string'
  )) {
    throw new Error('Invalid message format');
  }

  return { messages: validMessages, model: model.trim() };
}

export async function POST(req: Request) {
  try {
    // Parse and validate request
    const body = await req.json();
    const { messages, model } = validateRequest(body);

    // Validate and select model
    const selectedModel = ALLOWED_MODELS.includes(model as any) 
      ? model 
      : 'llama-3.3-70b-versatile';

    // Limit context to prevent token overflow
    const contextMessages = messages.slice(-MAX_CONTEXT_MESSAGES);

    // Create streaming response
    const result = streamText({
      model: groq(selectedModel),
      system: SYSTEM_PROMPT,
      messages: contextMessages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();

  } catch (error) {
    console.error('Chat API error:', error);
    
    // Return appropriate error response
    const status = error instanceof Error && error.message.includes('Invalid') ? 400 : 500;
    const message = error instanceof Error ? error.message : 'Internal server error';
    
    return new Response(
      JSON.stringify({ error: message }), 
      { 
        status, 
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache'
        } 
      }
    );
  }
}