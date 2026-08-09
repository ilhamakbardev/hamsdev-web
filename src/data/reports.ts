export interface ReportSection {
  title: string;
  content: string;
}

export interface ReportItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  description: string;
  longDescription: string;
  image?: string;
  icon?: string;
  theme: 'primary' | 'secondary';
  featured?: boolean;
  author: string;
  sections?: ReportSection[];
}

export const reportsData: ReportItem[] = [
  {
    "id": "emergent-reasoning-latent-transformer-v4",
    "title": "Emergent Reasoning in Latent Transformer v4",
    "date": "OCT 24, 2024",
    "readTime": "12 MIN READ",
    "tag": "LLM Research",
    "description": "How we moved from monolithic dense layers to a Sparse-MoE configuration, and what that means for keeping trillion-parameter inference stable at 99.8%. This report walks through the architecture of our latest engine.",
    "longDescription": "Latent Transformer v4 changes how we structure the transformer itself. Instead of dense feed-forward networks, the model now runs a Sparse Mixture of Experts (MoE) setup, where each token only activates a few expert sub-networks. The result is far less compute per step at runtime, and more headroom for richer multi-modal reasoning.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB2mW5thV3YlZXAMwda5dNpIip4EWyXqfqnbcXIk2GRxAviTm2iBy8i-e_8hXiDrQqXZFDit5zWqoPELJOqSPq05yeIyIr8522IEgtOgib3q2V5tWjXeXlxf2_8v_mssqGfvdtaojAnYyS_Aw1NJ6JejejFrjF_iBQtq5mBqQOcxhfZMWePiLcSEY_MS4jw64PHahDGMqtS-zmOqFEWOTd0gzD8z5HVCxsWVsKsTpUTXaGAzVNecfID",
    "theme": "primary",
    "featured": true,
    "author": "Hams",
    "sections": [
      {
        "title": "1. Sparse MoE Topology",
        "content": "Standard MLP layers are replaced with top-k gating networks that pick only the most relevant experts for each token. That keeps total capacity at a trillion parameters while only about 50 billion are active at any moment. A router decides which experts get used, spreading the load evenly so no single GPU becomes a bottleneck."
      },
      {
        "title": "2. Trillion-Parameter Multi-Modal Convergence",
        "content": "Latent Transformer v4 integrates visual and textual embeddings into a unified token stream. Emergent reasoning capabilities occur when cross-attention maps automatically cluster high-level abstract ideas across different modalities. We observe 99.8% stability during continuous fine-tuning iterations."
      },
      {
        "title": "",
        "content": ""
      }
    ]
  },
  {
    "id": "spatial-reasoning-neural-vision-units",
    "title": "Spatial Reasoning in Neural-Vision Units",
    "date": "OCT 22, 2024",
    "readTime": "8 MIN READ",
    "tag": "UI Architecture",
    "description": "How the 14ms latency threshold was achieved through hardware-level spectral audio and visual fusion kernels.",
    "longDescription": "Real-time spatial reasoning in Neural-Vision systems needs close coupling between deep visual encoders and high-speed telemetry. This report looks at how we cut pipeline latency to 14ms by running specialized fusion kernels directly on GPU registers, bypassing main memory entirely.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA8S12lduHPHQWGzbMdB1gFCex4iHQKInS-t2CwF_v0Y-oeKRplgzxbd24p08nlcTFeEfUxoF03bGc5JJixECBkmkot-jHzSqqjSbRhtc6oNAWH-_GA-a7sCG1dAfGZVFurrzDRE8ZzQHjQsgst6K_aPAKdbzlk8NN5_QneZdy0QIrg1W09iM_oz-STWDgQYX0ajBRbLYJK9YWGJvoinETKZCsxwdtFSpq1z4KE3c1WNn_OlTCsTznv",
    "theme": "secondary",
    "author": "SVF-CORE",
    "sections": [
      {
        "title": "GPU Register-Level Fusion",
        "content": "With custom CUDA kernels, spatial geometry transforms and audio spectrogram analysis run concurrently on local registers. That removes needless roundtrips to VRAM and cuts visual latency by 45%."
      },
      {
        "title": "Spectral Synchronization",
        "content": "Matching high-frequency audio tracks with video frames keeps spatial coordinates updating smoothly. The result is a stable, drift-free tracking loop that runs well on low-power neural display hardware."
      }
    ]
  },
  {
    "id": "mapping-multidimensional-latent-spaces",
    "title": "Mapping Multidimensional Latent Spaces",
    "date": "OCT 20, 2024",
    "readTime": "15 MIN READ",
    "tag": "Data Engineering",
    "description": "How Semantic Vector-Flow and the OSI-CORE training methodology handle 540B parameter models.",
    "longDescription": "High-dimensional vector indexes are hard to keep fast at query time and accurate when clustering. This report covers Semantic Vector-Flow, our approach to mapping document relationships in 1536-dimensional space and getting search latencies down to sub-milliseconds with hybrid partition graphs.",
    "icon": "query_stats",
    "theme": "primary",
    "author": "SVF-CORE",
    "sections": [
      {
        "title": "Semantic Graph Partitioning",
        "content": "Instead of flat index checks, we partition latent-space graphs on the fly with hierarchical cosine-similarity clusters. Query routing can then isolate branches with high precision, which is what gets query speeds to 10x."
      },
      {
        "title": "OSI-CORE Scaling Strategy",
        "content": "This section walks through the dataset ingestion and pruning rules we used to train the 540-billion parameter reasoning model. The pipeline keeps training steps balanced across distributed nodes so no worker is ever starved for data."
      }
    ]
  },
  {
    "id": "recursive-logic-v2-zero-shot-reasoning",
    "title": "Recursive Logic v2: Zero-Shot Reasoning",
    "date": "OCT 18, 2024",
    "readTime": "10 MIN READ",
    "tag": "Logic Systems",
    "description": "How the self-reflection cycles in HYDRA-Z let it handle complex deductive tasks without fine-tuning.",
    "longDescription": "Zero-shot reasoning only works well when an agent can catch its own mistakes before committing to an answer. In Recursive Logic v2, HYDRA-Z gets self-reflection modules inside its reasoning loop, so it can double-check hypotheses and fix faulty logic paths on the fly.",
    "icon": "psychology",
    "theme": "secondary",
    "author": "LOGIC_LAB",
    "sections": [
      {
        "title": "Deductive Logic Loops",
        "content": "HYDRA-Z generates several logic paths in parallel and hands them to a separate critic node. The critic flags inconsistencies and feeds descriptive logs back, which triggers local refinement passes."
      },
      {
        "title": "Zero-Shot Adaptability",
        "content": "With recursive reflection, the model tackles complex math proofs and code audits without expensive task-specific fine-tuning datasets, which shows how far its generalization can stretch."
      }
    ]
  }
];
