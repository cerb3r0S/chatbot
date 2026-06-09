export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export const AVAILABLE_MODELS = [
  { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B' },
  { id: 'llama-3.1-8b-instant', name: 'Llama 3.1 8B' },
  { id: 'qwen/qwen3-32b', name: 'Qwen 3 32B' },
] as const;

export type ModelId = typeof AVAILABLE_MODELS[number]['id'];
