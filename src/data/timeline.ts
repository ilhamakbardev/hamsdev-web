export interface TimelineItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  theme: 'primary' | 'secondary' | 'tertiary';
  status: '[CURRENT]' | '[ARCHIVED]' | '[HISTORY]';
  coreObjectives: string[];
  systemImpact: string;
}

export const timelineData: TimelineItem[] = [
  {
    "id": "fullstack-ai-engineer",
    "role": "FULLSTACK AI ENGINEER",
    "company": "Rantai Usaha Nusantara",
    "period": "2026 - PRESENT",
    "description": "Developing custom RAG pipelines and fine-tuning LLMs for enterprise applications. Bridging neural backends with responsive Next.js dashboards.",
    "tags": [
      "PyTorch",
      "LLM",
      "Next.js"
    ],
    "theme": "primary",
    "status": "[CURRENT]",
    "coreObjectives": [
      "Build and integrate custom RAG pipelines for enterprise-level automation.",
      "Fine-tune open-source LLMs (Llama 3, Mistral) on proprietary industry datasets to improve domain accuracy.",
      "Bridge Python-based neural inference backends with highly responsive and interactive Next.js dashboards."
    ],
    "systemImpact": "Spearheaded enterprise RAG pipelines and LLM fine-tuning that raised answer accuracy on proprietary datasets; shipped neural inference backends paired with reactive Next.js dashboards used by internal business units."
  },
  {
    "id": "ai-engineer",
    "role": "AI ENGINEER",
    "company": "Synapsis.id",
    "period": "2025 - PRESENT",
    "description": "Implementing AI solutions across Computer Vision and Large Language Model (LLM) applications, delivering assigned features from experimentation through to production.",
    "tags": [
      "PyTorch",
      "Object Detection",
      "LLM"
    ],
    "theme": "secondary",
    "status": "[ARCHIVED]",
    "coreObjectives": [
      "Implement IoT services for real-time or batch model inference.",
      "Optimize inference pipeline and backend services to meet throughput under bursty traffic.",
      "Build structured, scalable, and maintainable services for AI applications."
    ],
    "systemImpact": "Initiated and implemented centralized Raspberry Pi Device Management and connectivity for the AI teams; optimized inference services to hold throughput under bursty traffic."
  },
  {
    "id": "frontend-engineer",
    "role": "FRONTEND ENGINEER",
    "company": "Synapsis.id",
    "period": "2023 - 2025",
    "description": "Developing interactive web applications using modern JavaScript frameworks, component-based architectures, and RESTful APIs. Focused on performance, accessibility, and maintainable code.",
    "tags": [
      "Next.js",
      "API Integration",
      "E2E Testing"
    ],
    "theme": "tertiary",
    "status": "[HISTORY]",
    "coreObjectives": [
      "Build interactive web applications using modern JavaScript frameworks, component-based architectures. Focused on performance, accessibility, and maintainable code",
      "Implement state-management patterns using Zustand or Redux Toolkit to sync multiple high-frequency data feeds.",
      "Integrate APIs and optimize server-side or client-side query performance."
    ],
    "systemImpact": "Delivered realtime dashboards syncing multiple high-frequency data feeds and shipped E2E-tested feature modules adopted by internal product teams."
  },
  {
    "id": "frontend-bootstrap",
    "role": "FRONTEND_BOOTSTRAP",
    "company": "SELF-TAUGHT / FREELANCE",
    "period": "2019 - 2023",
    "description": "Origin node: self-taught frontend development, from first static pages to component-based interactive web apps and small client builds.",
    "tags": [
      "JavaScript",
      "React",
      "CSS"
    ],
    "theme": "primary",
    "status": "[HISTORY]",
    "coreObjectives": [
      "Self-taught frontend foundation across HTML, CSS, and JavaScript before moving into modern React-based component architecture.",
      "Shipped small client projects end-to-end — from layout and interaction to deployment — sharpening the full product loop."
    ],
    "systemImpact": "Bootstrapped the entire career trajectory: the skillset and product instincts that later scaled into professional frontend and AI engineering roles."
  }
];
