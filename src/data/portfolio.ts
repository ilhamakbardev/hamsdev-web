export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  arch: string;
  core: string;
  tags: string[];
  theme: 'primary' | 'secondary' | 'tertiary';
  flagship?: boolean;
  features?: string[];
}

export const portfolioData: PortfolioProject[] = [
  {
    "id": "deep-ui-generator-updated",
    "title": "Deep-UI Generator",
    "description": "An autonomous UI system that generates pixel-perfect Next.js components from high-level natural language descriptions.",
    "longDescription": "Deep-UI Generator is a specialized generative design system that translates complex natural language requirements into optimized, type-safe Next.js code structures. By leveraging fine-tuned large language models and modern CSS token variables, the platform automatically designs and serves premium UI modules directly to developer environments.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCN_p5kJVFOopy7vVe42vQNp2rFjs0uquzQlKj8qlpKj_8ICfcgB2aEiQrvF7X_ZiqSIAvZhSBBY7FFC3dwEmUiIxhVR3qvqd0AfgNI7612cbTsy-KGySwm0UJMWXLKbtfFXwB3sWa7yLMwMCzbe2H6DzS4M2HK5Cfko65dFciXnVjXtq6G5grWJTjLzj4zVf7CC2yypaFPFRLmFbLcMHSFacyC2Qc5Cj3302_TBjJPIj-bsFY-pCwMD-KzAPnx0oTr-gHRkHM-K5s",
    "arch": "ARCH: TRANSFORMER-BASED",
    "core": "CORE: NEXT.JS + OPENAI",
    "tags": [
      "Transformer-Based",
      "Next.js",
      "OpenAI API",
      "Tailwind CSS"
    ],
    "theme": "primary",
    "features": [
      "Token-aware layout generation that conforms strictly to custom CSS themes.",
      "Auto-generation of interactive component states (hover, focus, disabled).",
      "Instant component previews running inside sandboxed client containers."
    ]
  },
  {
    "id": "latent-space-explorer",
    "title": "Latent Space Explorer",
    "description": "Visualizing high-dimensional embedding spaces using WebGL. Real-time semantic clustering for large-scale document datasets.",
    "longDescription": "Latent Space Explorer is a high-performance interactive visualizer built for ML engineers to inspect clustering behaviors in high-dimensional datasets. Implementing custom t-SNE and UMAP projection algorithms on top of WebGL shaders, it maps millions of document embeddings into interactive 3D structures in real time.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Z5HOd3oXd-Bq_YIow3xtwOkzmPGWaGvMNYjOHMmDLnDjbaROpiyuFAsAo2mLezx2SORF49E32cdJSxSFEVxEYeg86Oti8A6SuJHBuIvFe3RAWvJioSjshBIao1qZeJOEAAJ7n9jnKm-DwuQJX5YGkwJmgiJptAlX8U6y_1Rl3835UXk-Y-xzOGkCzVnr3h8aMzMwsvFdDSIMDk_dPfICLcs2SrH0q4Kx2CGi_bJmuVCT4BE-VdJmkTDRxj-DtE0OK_RWktcf-hc",
    "arch": "ARCH: T-SNE / UMAP",
    "core": "CORE: THREE.JS + PINECONE",
    "tags": [
      "Three.js",
      "Pinecone",
      "WebGL Shaders",
      "Embedding Vectors"
    ],
    "theme": "secondary",
    "features": [
      "Interactive 3D manifolds mapping 100,000+ vectors smoothly at 60 FPS.",
      "Real-time semantic filtering via direct connection to Pinecone Vector DB.",
      "Custom clustering labels calculated dynamically using cosine similarity."
    ]
  },
  {
    "id": "synapse-context-manager",
    "title": "Synapse Context-Manager",
    "description": "A persistent memory layer for autonomous agents using hybrid vector-relational storage. Designed for multi-session long-term reasoning tasks.",
    "longDescription": "Synapse Context-Manager provides an intelligent abstraction layer over PostgreSQL and Vector Databases, working as a long-term memory engine for autonomous AI systems. It continuously clusters, prunes, and recalls conversational history to enable persistent context across months of user interactions.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCRQ3F4vCWm6PFbsVSl1psZjvu8Y4jo04cAm7u3K6X-09SEHAbTJeTBhm_NeC0GJdefnoLevv6rz2Jr__S7vdfYZY8YRF3E1bEeNjIlkzxsgfsgM-dZaxDDGdxcIAIQ4T4jZDeun2QLbhNvwGiKCvwngxhued8qEzqg1M7OdP38MW2xegc3-F1D_SUsryNT77yniPy4zkcz8oQyhh5LwcxfMOZshVHTFK9fi8ZlbtwEg1C2yzbZ_2XjHQ7dQy-jbo1IOk9l7jauHCA",
    "arch": "ARCH: RAG PIPELINE v2",
    "core": "CORE: LANGCHAIN + POSTGRES",
    "tags": [
      "RAG Pipeline",
      "LangChain",
      "PostgreSQL",
      "Autonomous Agents"
    ],
    "theme": "primary",
    "flagship": true,
    "features": [
      "Hierarchical context summarization that avoids hitting LLM window limits.",
      "Hybrid semantic-relational queries fetching context in under 15ms.",
      "Active session pruning to optimize indexing database costs."
    ]
  }
];
