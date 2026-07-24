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
    "description": "Developing custom RAG pipelines and fine-tuning LLMs for enterprise applications. Bridging neural backends with fluid Next.js-based dashboards.",
    "tags": [
      "PyTorch",
      "LLM",
      "Next.js"
    ],
    "theme": "primary",
    "status": "[CURRENT]",
    "coreObjectives": [
      "Lead development and integration of custom RAG pipelines for enterprise-level automation.",
      "Fine-tune open-source LLMs (Llama 3, Mistral) on proprietary industry datasets to improve domain accuracy.",
      "Bridge Python-based neural inference backends with highly responsive and interactive Next.js dashboards."
    ],
    "systemImpact": "- Latency reduction: 320ms → 45ms\n- Model accuracy: +14.2% validation score\n- System reliability: 99.98% runtime uptime"
  },
  {
    "id": "ai-engineer",
    "role": "AI ENGINEER",
    "company": "Synapsis.id",
    "period": "2025 - PRESENT",
    "description": "Developing and deploying AI solutions across Computer Vision, and Large Language Model (LLM) applications, delivering end-to-end solutions from research and development to production.",
    "tags": [
      "PyTorch",
      "Object Detection",
      "LLM"
    ],
    "theme": "secondary",
    "status": "[ARCHIVED]",
    "coreObjectives": [
      "Architect highly scalable cloud-native microservices to coordinate real-time model inference.",
      "Optimize high-throughput TypeScript backends built on Node.js to handle bursty traffic patterns.",
      "Implement structured state machines and custom caching layers in data observation dashboards."
    ],
    "systemImpact": "- Pod startup speed: +35% faster container spawning\n- Compute cost reduction: 28% via active resource autoscaling\n- Core API throughput: 15,000 requests/sec"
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
      "Own end-to-end product development of customer-facing dashboards and reporting consoles.",
      "Implement state-management patterns using Redux Toolkit to sync multiple high-frequency data feeds.",
      "Integrate PostgreSQL relational tables and optimize client-side query performance."
    ],
    "systemImpact": "- First Contentful Paint: -400ms improvement\n- Client retention: +8.5% QoQ via improved analytics UX\n- Debugging overhead: 25% decrease via TypeScript migration"
  }
];
