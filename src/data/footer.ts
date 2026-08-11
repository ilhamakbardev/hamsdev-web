export interface FooterLink {
  id: string;
  label: string;
  url: string;
  page: 'all' | 'home' | 'logs' | 'reports';
}

export const footerData: FooterLink[] = [
  {
    "id": "github",
    "label": "GITHUB",
    "url": "https://github.com/ilhamakbardev",
    "page": "all"
  },
  {
    "id": "hugging-face",
    "label": "HUGGING_FACE",
    "url": "https://huggingface.co/ilhamakbardev",
    "page": "all"
  },
  {
    "id": "linkedin",
    "label": "LINKEDIN",
    "url": "https://www.linkedin.com/in/m-ilham-akbar/",
    "page": "all"
  },
  {
    "id": "resume",
    "label": "RESUME_CV.bin",
    "url": "/Muhammad_Ilham_Akbar_CV.pdf",
    "page": "all"
  },
  {
    "id": "mail-node",
    "label": "MAIL_NODE",
    "url": "mailto:vicase312@gmail.com",
    "page": "all"
  },
  {
    "id": "docs",
    "label": "DOCS.md",
    "url": "/",
    "page": "home"
  },
  {
    "id": "stack-index",
    "label": "STACK_INDEX",
    "url": "/#stack",
    "page": "home"
  },
  {
    "id": "portfolio",
    "label": "PORTFOLIO",
    "url": "/#portfolio",
    "page": "home"
  },
  {
    "id": "connect-kernel",
    "label": "CONNECT_KERNEL",
    "url": "/#handshake",
    "page": "logs"
  },
  {
    "id": "system-status",
    "label": "SYSTEM_STATUS",
    "url": "#",
    "page": "reports"
  }
];
