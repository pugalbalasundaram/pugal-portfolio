import type { Project } from './types';

/* Add `live: 'https://…'` to any project to show a Live Demo button. DWIE has no public repository yet. */
export const projects: Project[] = [
  {
    "id": "formgenpro",
    "name": "FormGenPro",
    "category": "AI-Powered Application",
    "overview": "An intelligent form creation platform featuring a conversational interface that simplifies form generation through AI-assisted interactions.",
    "motivation": "Building forms by hand is repetitive. A chat-based layer lets a person describe the form they need and have it generated for them.",
    "approach": "A React frontend hosts the conversational interface and form rendering, a Python backend handles the interaction logic, and PostgreSQL stores the generated forms.",
    "workflow": [
      "Chat input",
      "Python backend",
      "Form generation",
      "PostgreSQL",
      "React form UI"
    ],
    "technologies": [
      "React",
      "Python",
      "PostgreSQL"
    ],
    "features": [
      "Conversational form generation",
      "Chat-based interaction",
      "Dynamic form creation",
      "Backend integration",
      "Database management"
    ],
    "github": "https://github.com/pugalbalasundaram/Aliya-Chatbot"
  },
  {
    "id": "dataodda",
    "name": "DataOdda",
    "category": "AI / Computer Vision",
    "subtitle": "Anomaly Detection in Surveillance Using GAN · January 2025 – May 2025",
    "overview": "An AI-powered surveillance anomaly detection system designed to identify unusual activities using computer vision and generative adversarial networks.",
    "motivation": "Surveillance footage is too large to watch manually. Automated analysis can flag unusual activity for review.",
    "approach": "Video frames are processed with OpenCV, objects are detected with YOLO, and a GAN-based model is used to identify anomalous behaviour.",
    "workflow": [
      "Video input",
      "OpenCV processing",
      "YOLO detection",
      "GAN anomaly detection",
      "Flagged output"
    ],
    "technologies": [
      "Python",
      "YOLO",
      "GANs",
      "OpenCV",
      "Deep Learning"
    ],
    "features": [
      "Video-based analysis",
      "Object detection",
      "Anomaly detection",
      "Computer vision processing",
      "AI-powered surveillance analysis"
    ],
    "github": "https://github.com/pugalbalasundaram/DataOdda"
  },
  {
    "id": "heisenparse",
    "name": "HeisenParse",
    "category": "Developer Tools / Compiler Engineering",
    "overview": "An Abstract Syntax Tree Visualizer designed to transform source code into an interactive visual representation of its underlying syntax structure.",
    "motivation": "Understanding how a compiler sees code is easier when the syntax structure can be seen and explored, not just read.",
    "approach": "Source code is parsed with Roslyn and ANTLR4 to produce an AST, which is laid out with Microsoft.Msagl and rendered in a WPF app using SkiaSharp.",
    "workflow": [
      "Source code",
      "Parsing",
      "AST generation",
      "Graph layout",
      "Interactive view"
    ],
    "technologies": [
      "C#",
      ".NET 8",
      "Roslyn",
      "Microsoft.Msagl",
      "WPF",
      "SkiaSharp",
      "ANTLR4"
    ],
    "features": [
      "Source code parsing",
      "AST generation",
      "Syntax visualization",
      "Interactive graph representation"
    ],
    "github": "https://github.com/pugalbalasundaram/Heisenparse-Customizable-AST-Visualizer"
  },
  {
    "id": "dwie",
    "name": "DWIE",
    "category": "AI / NLP / Information Retrieval",
    "subtitle": "Document & Web Intelligence Engine",
    "overview": "An intelligent document and web intelligence engine that combines information retrieval, natural language processing, and local LLM capabilities to extract meaningful information from documents and web sources.",
    "motivation": "Useful answers are spread across documents and web pages. Combining extraction, retrieval and a local LLM makes them searchable by question.",
    "approach": "Content is extracted with PyMuPDF and BeautifulSoup, retrieved through hybrid FAISS (semantic) and BM25 (keyword) search, and passed to a local LLM served through Ollama.",
    "workflow": [
      "Document / Web input",
      "Extraction",
      "Processing",
      "FAISS + BM25",
      "Local LLM",
      "Response"
    ],
    "technologies": [
      "Python",
      "NLP",
      "FAISS",
      "BM25",
      "Ollama",
      "LLaVA 7B",
      "PyMuPDF",
      "BeautifulSoup"
    ],
    "features": [
      "Document intelligence",
      "Web content extraction",
      "Semantic retrieval",
      "Hybrid information retrieval",
      "Local LLM integration",
      "Document question answering"
    ]
  }
];
