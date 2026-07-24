export interface CapabilityItem {
  id: string;
  title: string;
  label: string;
  icon: string;
  skills: string[];
  theme: 'primary' | 'secondary';
}

export const capabilitiesData: CapabilityItem[] = [
  {
    "id": "frontend",
    "title": "FRONTEND_ENGINEERING",
    "label": "L0_INTERFACE",
    "icon": "web_asset",
    "skills": [
      "React / Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Ant Design"
    ],
    "theme": "primary"
  },
  {
    "id": "intelligence",
    "title": "INTELLIGENCE",
    "label": "L1_COGNITION",
    "icon": "psychology",
    "skills": [
      "PyTorch",
      "FastAPI",
      "NLP / LLM",
      "Computer Vision"
    ],
    "theme": "secondary"
  }
];
