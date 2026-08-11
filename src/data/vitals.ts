export interface VitalItem {
  id: string;
  label: string;
  value: string;
  icon: string;
  theme: 'primary' | 'secondary';
}

export const vitalsData: VitalItem[] = [
  {
    "id": "experience-age",
    "label": "Experience Age",
    "value": "3+ YEARS",
    "icon": "terminal",
    "theme": "primary"
  },
  {
    "id": "shipped-projects",
    "label": "Shipped Projects",
    "value": "5 NODES",
    "icon": "hub",
    "theme": "primary"
  },
  {
    "id": "inference-mode",
    "label": "Inference Mode",
    "value": "100% ON-DEVICE",
    "icon": "memory",
    "theme": "secondary"
  },
  {
    "id": "specialization",
    "label": "Specialization",
    "value": "Fullstack AI Engineering",
    "icon": "psychology",
    "theme": "primary"
  },
  {
    "id": "edge-latency",
    "label": "Edge Latency",
    "value": "SUB-20MS",
    "icon": "speed",
    "theme": "secondary"
  },
  {
    "id": "open-source",
    "label": "Open Source",
    "value": "5 REPOS",
    "icon": "code_blocks",
    "theme": "secondary"
  }
];
