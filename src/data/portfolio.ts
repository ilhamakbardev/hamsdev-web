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
  liveUrl?: string;
  repoUrl?: string;
}

export const portfolioData: PortfolioProject[] = [
  {
    "id": "face-emotion-tracker",
    "title": "Face & Emotion Tracker",
    "description": "Live, real-time facial landmark detection and emotion recognition over webcam, rendered as a face mesh + emotion overlay entirely in the browser.",
    "longDescription": "Face & Emotion Tracker has no offline pipeline: every frame is captured from getUserMedia and run through face-api.js live, on the visitor's own machine, the moment the page loads. TinyFaceDetector locates faces, a 68-point landmark model traces jaw/eyebrows/eyes/nose/mouth (iBUG 300-W layout), and a 7-class expression classifier scores neutral/happy/sad/angry/fearful/disgusted/surprised. Runs on TensorFlow.js with WebGL acceleration (CPU fallback), model weights pinned in public/models/ so there's zero external CDN dependency at runtime. Ships as a pure static bundle — zero backend, zero API routes.",
    "image": "https://images.unsplash.com/photo-1695902173528-0b15104c4554?w=1200&q=80",
    "arch": "ARCH: TINYFACEDETECTOR + 68-PT LANDMARKS",
    "core": "CORE: FACE-API.JS + TENSORFLOW.JS",
    "tags": [
      "face-api.js",
      "TensorFlow.js",
      "React 19",
      "WebGL",
      "Real-Time CV"
    ],
    "theme": "primary",
    "features": [
      "Fully client-side inference — no offline precompute step, no server, every frame processed live via getUserMedia + requestAnimationFrame.",
      "68-point face mesh (iBUG 300-W) plus dominant-emotion label drawn per frame onto a canvas sized to native video resolution.",
      "Pinned model weights in public/models/ remove any external CDN dependency at runtime; WebGL backend with automatic CPU fallback.",
      "Rolling 20-frame FPS counter and live backend indicator; graceful inline message when camera access or getUserMedia is unavailable."
    ]
  },
  {
    "id": "latent-space-explorer",
    "title": "Latent Space Explorer",
    "description": "An interactive WebGL point cloud of arXiv paper embeddings. Semantic search runs entirely in the browser.",
    "longDescription": "Latent Space Explorer embeds arXiv abstracts offline with a MiniLM sentence transformer, projects the 384-dimensional vectors down to 3D through truncated SVD and UMAP, and renders the result as a navigable point cloud in a single WebGL draw call. All expensive work happens once in a reproducible three-stage pipeline, so what ships is a purely static site: under a megabyte of binary buffers. Free-text queries are embedded in the browser with transformers.js and ranked against int8-quantized vectors inside a Web Worker.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Z5HOd3oXd-Bq_YIow3xtwOkzmPGWaGvMNYjOHMmDLnDjbaROpiyuFAsAo2mLezx2SORF49E32cdJSxSFEVxEYeg86Oti8A6SuJHBuIvFe3RAWvJioSjshBIao1qZeJOEAAJ7n9jnKm-DwuQJX5YGkwJmgiJptAlX8U6y_1Rl3835UXk-Y-xzOGkCzVnr3h8aMzMwsvFdDSIMDk_dPfICLcs2SrH0q4Kx2CGi_bJmuVCT4BE-VdJmkTDRxj-DtE0OK_RWktcf-hc",
    "arch": "ARCH: SVD + UMAP → 3D",
    "core": "CORE: THREE.JS + TRANSFORMERS.JS",
    "tags": [
      "React 19",
      "Three.js / WebGL",
      "transformers.js",
      "UMAP",
      "int8 Quantization"
    ],
    "theme": "secondary",
    "liveUrl": "https://latent-space-explorer-alpha.vercel.app/",
    "repoUrl": "https://github.com/ilhamakbardev/latent-space-explorer",
    "features": [
      "Single draw call for the whole cloud — a custom GLSL shader handles colour, filtering and selection, so frame cost tracks rasterized pixels rather than point count.",
      "In-browser semantic search: transformers.js embeds the query with the same MiniLM model used offline, and a Web Worker brute-force scans the int8 codes in milliseconds.",
      "One truncated SVD basis serves double duty — it feeds UMAP and produces the 128-D search codes, so runtime queries land in exactly the same space as the offline corpus.",
      "Nearest-neighbour lookup, per-archive filtering from the legend, and a layout that shifts from hover-to-inspect on desktop to tap-and-sheet on mobile."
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
