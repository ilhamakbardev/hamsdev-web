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
    "value": "3 YEARS",
    "icon": "terminal",
    "theme": "primary"
  },
  {
    "id": "project-density",
    "label": "Project Density",
    "value": "HIGH",
    "icon": "hub",
    "theme": "primary"
  },
  {
    "id": "specialization",
    "label": "Specialization",
    "value": "Fullstack AI Engineering",
    "icon": "psychology",
    "theme": "secondary"
  }
];
