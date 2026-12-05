import type { SkillCategory } from './types';

/* `id` selects the illustration in components/visuals/index.ts. */
export const skillCategories: SkillCategory[] = [
  {
    "id": "programming",
    "title": "Programming",
    "description": "The languages I use for application logic, data work and queries.",
    "hint": "Python for logic and automation; SQL for querying relational data.",
    "accent": "#22D3EE",
    "technologies": [
      "Python",
      "SQL"
    ]
  },
  {
    "id": "ml",
    "title": "Machine Learning & Computer Vision",
    "description": "Models and vision tooling that turn images and video into detections.",
    "hint": "A staged flow: input, processing, detection.",
    "accent": "#3B82F6",
    "technologies": [
      "Machine Learning",
      "TensorFlow",
      "OpenCV",
      "YOLO"
    ]
  },
  {
    "id": "llm",
    "title": "Generative AI & LLM Engineering",
    "description": "Connecting language models to applications through local and hosted options.",
    "hint": "One integration point, several model and framework routes.",
    "accent": "#8B5CF6",
    "technologies": [
      "LLM Integration",
      "Ollama",
      "Gemini API",
      "LangChain"
    ]
  },
  {
    "id": "agents",
    "title": "AI Engineering",
    "description": "Language understanding and agents combined into intelligent workflows.",
    "hint": "Input moves through NLP into an agent that produces output.",
    "accent": "#22D3EE",
    "technologies": [
      "NLP",
      "AI Agent Development"
    ]
  },
  {
    "id": "retrieval",
    "title": "Information Retrieval",
    "description": "Two retrieval styles: semantic vector search and keyword ranking.",
    "hint": "Vector search (FAISS) and keyword ranking (BM25) feed one results layer.",
    "accent": "#3B82F6",
    "technologies": [
      "FAISS",
      "BM25"
    ]
  },
  {
    "id": "backend",
    "title": "Backend & Database",
    "description": "An API layer in front of a relational database.",
    "hint": "Requests flow into FastAPI, which reads and writes PostgreSQL.",
    "accent": "#22D3EE",
    "technologies": [
      "FastAPI",
      "PostgreSQL"
    ]
  }
];
