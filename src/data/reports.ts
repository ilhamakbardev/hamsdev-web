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
    "id": "whisper-in-browser-transcriber",
    "title": "Whisper In-Browser: Speech-to-Text on the Edge",
    "date": "JUL 24, 2026",
    "readTime": "9 MIN READ",
    "tag": "EDGE AI / SPEECH",
    "description": "OpenAI Whisper (tiny) speech-to-text running 100% on-device — Web Worker inference, a WebGPU→WASM fallback chain, and zero data leaving the browser. This report breaks down the full runtime architecture.",
    "longDescription": "Whisper In-Browser Transcriber proves that a production-grade speech recognition stack no longer needs a server. Recorded voice or dropped audio files are decoded to 16 kHz mono PCM and transcribed by OpenAI Whisper (tiny) entirely on the visitor's own device. Inference runs inside a Web Worker via ONNX Runtime Web so the interface never stutters, and an int8-quantized ~39 MB model is fetched once from the Hugging Face Hub and cached for instant reloads.",
    "image": "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&q=80",
    "icon": "graphic_eq",
    "theme": "primary",
    "featured": true,
    "author": "Hams",
    "sections": [
      {
        "title": "01. OFF-THREAD INFERENCE ARCHITECTURE",
        "content": "The core design decision is that the model never touches the main thread. A dedicated Web Worker owns the ONNX Runtime Web session; the UI thread posts raw audio buffers across and receives decoded text events back. Because decode is asynchronous and off-thread, the interface keeps rendering at 60fps while a multi-second clip is being transcribed, and the tab never locks during model download or warmup."
      },
      {
        "title": "02. THE DEVICE/DTYPE FALLBACK CHAIN",
        "content": "ONNX Runtime Web exposes multiple execution providers, and no single one works on every machine. The boot sequence walks a chain — WebGPU first, then WASM q8, then WASM fp32 — and keeps the first session that initializes successfully. The site ships Cross-Origin-Isolation headers so the WASM path can use SharedArrayBuffer-backed multi-threaded execution, which typically delivers a 3–5× speedup over single-threaded WASM."
      },
      {
        "title": "03. MODEL DELIVERY AND CACHING",
        "content": "The model is onnx-community/whisper-tiny.en, quantized to int8 (~39 MB) — small enough that the entire weights blob is a single fetch. It is pulled once from the Hugging Face Hub and cached by the browser, so repeat visits transcribe instantly with no network dependency. The English-only checkpoint keeps vocabulary and decode complexity low while covering the vast majority of speech use cases."
      },
      {
        "title": "04. THE AUDIO FRONT END",
        "content": "Before the model sees anything, raw audio is normalized: mic input is captured at the device sample rate and resampled down to the 16 kHz mono PCM that Whisper expects. A live waveform is drawn from the same buffer as it streams in, giving immediate visual feedback while recording. Dropped files bypass the mic path entirely and flow through the identical normalization stage, so both routes share one decode pipeline."
      },
      {
        "title": "05. TRANSCRIPTION AND EXPORT UX",
        "content": "Decoded output streams in as per-segment, timestamped text. Each segment can be copied individually, the full transcript is available with one click, and a TXT export serializes the entire conversation. The whole pipeline — capture, decode, export — is a pure static SPA: no backend, no API keys, deployable anywhere a static host will serve it."
      }
    ]
  },
  {
    "id": "face-emotion-tracker",
    "title": "Real-Time Face & Emotion Inference in the Browser",
    "date": "JUL 18, 2026",
    "readTime": "8 MIN READ",
    "tag": "REAL-TIME CV",
    "description": "A deep dive into the live inference pipeline: TinyFaceDetector → 68-point landmarks → 7-class emotion scoring, executed per frame on the visitor's own GPU.",
    "longDescription": "Face & Emotion Tracker has no offline pipeline: every frame is captured from getUserMedia and run through face-api.js live, on the visitor's own machine, the moment the page loads. TinyFaceDetector locates faces, a 68-point landmark model traces the facial contour (iBUG 300-W layout), and a 7-class expression classifier scores the dominant emotion. This report details each stage of the model stack and the render loop that stitches it together.",
    "image": "https://images.unsplash.com/photo-1695902173528-0b15104c4554?w=1200&q=80",
    "icon": "face_retouching_natural",
    "theme": "secondary",
    "author": "Hams",
    "sections": [
      {
        "title": "01. THE THREE-STAGE MODEL STACK",
        "content": "face-api.js runs on TensorFlow.js and chains three lightweight models per frame. TinyFaceDetector is a compact single-shot detector that returns face bounding boxes with confidence scores; the 68-point landmark model then regresses facial keypoints from each box; finally, a 7-class expression classifier (neutral, happy, sad, angry, fearful, disgusted, surprised) emits softmax scores over the cropped face region. Each stage feeds the next, keeping per-frame compute proportional to the number of detected faces."
      },
      {
        "title": "02. 68-POINT LANDMARK REGRESSION",
        "content": "The landmark model follows the iBUG 300-W annotation layout: 17 points along the jawline, 5 per eyebrow, 4 per eye, 9 on the nose, and 20 around the mouth. Rather than a fixed template, the overlay is drawn per frame from these coordinates onto a canvas sized to the native video resolution, so the mesh tracks head movement, scale changes, and partial occlusion in real time."
      },
      {
        "title": "03. EMOTION SCORING AND RENDERING",
        "content": "For each detected face, the expression classifier produces a probability distribution over seven emotions. The dominant class is picked and rendered as a label anchored to the face mesh. Because the classifier consumes the same GPU tensors as the detection stages, there is no expensive host-device roundtrip — the entire chain stays inside WebGL whenever the backend supports it."
      },
      {
        "title": "04. THE FRAME LOOP",
        "content": "The capture loop is the standard getUserMedia + requestAnimationFrame pattern, with two refinements: the canvas is sized to the native video stream resolution (never the element's CSS size) so the mesh is pixel-accurate, and inference is decoupled from paint via a rolling 20-frame FPS counter that reports the true end-to-end cost of detection + landmarking + classification."
      },
      {
        "title": "05. RUNTIME HARDENING AND FALLBACKS",
        "content": "Model weights are pinned in public/models/, removing any external CDN dependency at runtime. The TensorFlow.js WebGL backend is preferred for speed with an automatic CPU fallback for machines without a usable GPU. If camera access is denied or getUserMedia is unavailable, the UI degrades gracefully with an inline message instead of a silent crash."
      }
    ]
  },
  {
    "id": "latent-space-explorer",
    "title": "Latent Space Explorer: Navigating Paper Embeddings in 3D",
    "date": "JUL 06, 2026",
    "readTime": "10 MIN READ",
    "tag": "VECTOR SEARCH",
    "description": "How a corpus of arXiv abstracts becomes a navigable 3D point cloud — offline embedding, SVD + UMAP reduction, single-draw WebGL rendering, and in-browser semantic search over int8-quantized vectors.",
    "longDescription": "Latent Space Explorer embeds arXiv abstracts offline with a MiniLM sentence transformer, projects the 384-dimensional vectors down to 3D through truncated SVD and UMAP, and renders the result as a navigable point cloud in a single WebGL draw call. All expensive work happens once in a reproducible three-stage pipeline, so what ships is a purely static site: under a megabyte of binary buffers. Free-text queries are embedded in the browser with transformers.js and ranked against int8-quantized vectors inside a Web Worker.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Z5HOd3oXd-Bq_YIow3xtwOkzmPGWaGvMNYjOHMmDLnDjbaROpiyuFAsAo2mLezx2SORF49E32cdJSxSFEVxEYeg86Oti8A6SuJHBuIvFe3RAWvJioSjshBIao1qZeJOEAAJ7n9jnKm-DwuQJX5YGkwJmgiJptAlX8U6y_1Rl3835UXk-Y-xzOGkCzVnr3h8aMzMwsvFdDSIMDk_dPfICLcs2SrH0q4Kx2CGi_bJmuVCT4BE-VdJmkTDRxj-DtE0OK_RWktcf-hc",
    "icon": "blur_on",
    "theme": "secondary",
    "author": "Hams",
    "sections": [
      {
        "title": "01. CORPUS EMBEDDING STAGE",
        "content": "Every abstract is embedded offline with a MiniLM sentence transformer (all-MiniLM-L6-v2), producing 384-dimensional, L2-normalized vectors. Embedding at build time rather than at runtime is what keeps the shipped site static — the visitor never needs a GPU, a network fetch, or a vector database to explore the corpus."
      },
      {
        "title": "02. DIMENSIONALITY REDUCTION",
        "content": "The 384-D space is far too high to render directly. A truncated SVD is computed once to capture the dominant linear structure, then UMAP embeds into 3D for spatial layout. A critical design detail: the same SVD basis is dual-use — it also produces 128-dimensional search codes, so runtime queries land in exactly the same space as the offline corpus."
      },
      {
        "title": "03. SINGLE-DRAW RENDERING",
        "content": "The entire cloud renders as one three.js draw call. A custom GLSL shader handles per-point colour, filtering, and selection state, which means frame cost tracks rasterized pixels rather than point count — panning and orbiting stay smooth even with hundreds of thousands of points. Binary buffers keep the geometry under a megabyte."
      },
      {
        "title": "04. IN-BROWSER SEMANTIC SEARCH",
        "content": "Free-text queries are embedded on the client with transformers.js using the same MiniLM model used offline, then a Web Worker brute-force scans the int8-quantized codes and returns nearest neighbours in milliseconds. Quantization to int8 cuts memory and bandwidth fourfold while preserving ranking quality — a direct trade, with no external API in the loop."
      },
      {
        "title": "05. INTERACTION LAYER",
        "content": "The UI shifts between desktop and mobile: hover-to-inspect tooltips on desktop become tap-and-sheet on mobile. A legend allows per-archive filtering of the cloud, and selecting a point reveals its paper metadata plus nearest-neighbour links, closing the loop between spatial exploration and retrieval."
      }
    ]
  },
  {
    "id": "doc-scanner-ocr",
    "title": "Document Scanning & OCR: Perspective Correction on the Client",
    "date": "JUN 27, 2026",
    "readTime": "7 MIN READ",
    "tag": "COMPUTER VISION",
    "description": "Drag four corners, solve an 8-DOF perspective transform, and run Tesseract.js OCR — the entire photo-to-text pipeline stays in the browser, with no image ever leaving the device.",
    "longDescription": "Doc Scanner + OCR takes a photo of a physical document — receipt, letter, book page, ID card — and runs the full pipeline locally: draggable 4-point perspective correction frames the document in real time, a custom 8-DOF perspective transform warps it into a flat rectangular scan, and Tesseract.js v6 runs the OCR engine inside a Web Worker. No image ever leaves the browser; the entire chain executes on-device.",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
    "icon": "document_scanner",
    "theme": "secondary",
    "author": "Hams",
    "sections": [
      {
        "title": "01. FRAMING THE DOCUMENT",
        "content": "Four draggable corner handles let the user align the document within the photo. As the corners move, a live overlay redraws the selection: a dark vignette darkens everything outside the region while a dashed border traces the quadrilateral. The visual feedback loop lets users correct skew, keystone, and perspective before a single pixel is processed."
      },
      {
        "title": "02. THE PERSPECTIVE SOLVER",
        "content": "The heart of the warp is an 8-DOF homography. Four point correspondences — the user's corners mapped to the target rectangle — define an 8×8 linear system that is solved with Gaussian elimination, yielding the transform matrix. Every output pixel is then inverse-mapped back through that matrix to source coordinates, so the warped scan is resampled directly from the original photo with no cumulative distortion."
      },
      {
        "title": "03. OCR EXECUTION IN A WORKER",
        "content": "Tesseract.js v6 runs the recognition engine off the main thread inside a Web Worker. The Tesseract logger feeds a live percentage bar as the engine progresses through image preparation, layout analysis, and character recognition — the UI remains fully interactive throughout, even on large, high-resolution scans."
      },
      {
        "title": "04. OUTPUT AND PRIVACY",
        "content": "The recognized text lands in a copyable block with a one-click TXT download. Because the whole chain — corner solve, warp, raster resampling, and OCR — executes on-device, a document photo never crosses the network. The app ships as a pure static SPA with no upload endpoint to leak it through."
      }
    ]
  },
  {
    "id": "browser-rag",
    "title": "Browser RAG: Retrieval-Augmented Generation Without a Server",
    "date": "JUN 14, 2026",
    "readTime": "12 MIN READ",
    "tag": "RAG / LLM",
    "description": "Embed → retrieve → generate. A full Retrieval-Augmented Generation pipeline that ingests PDFs and answers questions entirely on-device, with every source citation auditable in the UI.",
    "longDescription": "Browser RAG implements a full Retrieval-Augmented Generation pipeline that runs entirely on-device. Drop in a PDF or text file and it gets parsed with pdfjs-dist, chunked, embedded with MiniLM, and indexed in-memory. Questions are embedded in the same latent space, cosine-similarity retrieves the top-k chunks, and a local GPT-2 model generates a grounded answer conditioned on that retrieved context. No document text, query, or embedding ever leaves the browser.",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    "icon": "hub",
    "theme": "secondary",
    "author": "Hams",
    "sections": [
      {
        "title": "01. THE PIPELINE SHAPE",
        "content": "The system follows the classic embed → retrieve → generate pattern, but every stage is implemented in JavaScript. pdfjs-dist extracts text, a sentence-aware chunker splits it into retrieval units, transformers.js embeds both corpus and queries, an in-memory cosine-similarity index handles retrieval, and a GPT-2 model generates the final answer. There is no server between the user and their document."
      },
      {
        "title": "02. INGESTION AND CHUNKING",
        "content": "PDF text extraction runs through pdfjs-dist, the same library that powers Firefox's built-in viewer. Rather than naive fixed-size splits, the chunker is sentence-aware: it respects paragraph boundaries so each chunk is a self-contained unit of meaning. This matters because retrieval quality is bounded by chunk quality — badly split text produces badly grounded answers."
      },
      {
        "title": "03. EMBEDDING AND RETRIEVAL",
        "content": "Corpus chunks and user queries are both embedded with MiniLM (all-MiniLM-L6-v2), producing 384-dimensional, L2-normalized vectors. Retrieval is a brute-force cosine-similarity scan over the in-memory index — fast at this corpus scale and trivially correct. The top-3 chunks are selected as the grounding context for generation."
      },
      {
        "title": "04. GROUNDED GENERATION",
        "content": "The retrieved chunks are injected into a prompt template and fed to a local GPT-2 model running through transformers.js on WebGPU or WASM. Conditioning the decoder on retrieved evidence — instead of answering from model weights alone — is what turns the raw model into a RAG system: answers point at the document rather than hallucinating from pretraining."
      },
      {
        "title": "05. CITATION-AWARE UX",
        "content": "The chat interface makes retrieval visible. Every assistant response carries collapsible source citations listing which chunks informed the answer, with expandable snippet previews, so the user can audit grounding at a glance. Combined with zero data egress, this makes the tool safe for confidential documents that cannot be uploaded anywhere."
      }
    ]
  },
  {
    "id": "neural-os-architecture",
    "title": "NEURAL_OS: Architecture of an AI Portfolio Frontend",
    "date": "AUG 05, 2026",
    "readTime": "11 MIN READ",
    "tag": "WEB ARCHITECTURE",
    "description": "How this site itself is engineered: Next.js App Router, React 19, Three.js web components, Tailwind v4 design tokens, a Vercel Blob-backed CMS, and a git-synced seed data layer.",
    "longDescription": "This report documents the architecture of the very system it is published on. NEURAL_OS is a Next.js App Router application built on React 19 that pairs a heavy Three.js render layer with a fully git-tracked data layer, all wrapped in a neon system-interface design language. Every page you have navigated — STACK, EXECUTION_LOGS, REPORTS — is a piece of this architecture, and this report walks through how the whole stack is wired together.",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCBsmiJEBuirSFbhHQw9h9zs6_R6adKzEcQ39tsSYZn1rtxW7miCQAjD5jXFNU5Z5903qDpKuBvsXiJn_tADpjLLvZOsXcVTNqAUqImXwakTc55EBYdpP3RZ4rjcJf4bADcJHH3XsBEor3V51FCaBCQExBEebc9sKQrI5mFVIDMPkxuvGMUXupqtLIBT3f--oHbEyS9JfOo_tXkzVSnGGhfdCgyi0uG6Z_s6qh4P-4GjZ14wJCbkpp3",
    "icon": "dns",
    "theme": "primary",
    "author": "Hams",
    "sections": [
      {
        "title": "01. FRAMEWORK AND RENDERING MODEL",
        "content": "The site is a Next.js App Router application on React 19. Static marketing pages render as server components while the three data-driven pages — home, logs, and reports — are force-dynamic so every request reflects the current data layer. Detail routes (portfolio/[id], reports/[id]) still seed generateStaticParams for predictable URLs, and the type system is enforced end-to-end with TypeScript across every data module and component."
      },
      {
        "title": "02. THE NEURAL RENDER LAYER",
        "content": "Two Three.js canvases power the background effects: NeuralCoreCanvas renders an orbiting neural core and NeuralParticlesCanvas drives a reactive particle field, both encapsulated as Lit web components (neural-core, neural-particles) so they mount imperatively inside React's lifecycle. Custom GLSL shaders keep the effects GPU-bound, and the whole effect set degrades gracefully on low-power devices."
      },
      {
        "title": "03. THE DESIGN SYSTEM",
        "content": "The interface runs on Tailwind v4 CSS-first tokens defined in globals.css: a near-black #0A0A14 canvas, a cyan surface-tint / magenta secondary / violet tertiary accent triad, and utility classes like glass-pane and neural-glow that encode the blur, border, and shadow recipes. Material Symbols provides the glyph set, Manrope and JetBrains Mono carry display and terminal typography, and the scanline / neural-mesh overlays give every page its CRT system-interface texture."
      },
      {
        "title": "04. THE DATA LAYER AND GIT SYNC",
        "content": "All site content — capabilities, portfolio, reports, timeline, footer, vitals — lives in git-tracked seed files under src/data. The app treats those files as the source of truth: every commit to them is picked up by the running application automatically. The admin panel can override any schema through a Vercel Blob-backed write path; stored overrides are tagged with the hash of the seed they were written against, so a newer git change always wins until an admin re-baselines the override."
      },
      {
        "title": "05. CMS, AUTH, AND ADMINISTRATION",
        "content": "The admin panel at /admin is a password-protected single page (cookie session, server-verified) exposing six data schemas with full CRUD, drag-to-reorder list editors, and a reset-to-git action per schema. Public reads go through an unauthenticated /api/data endpoint; writes require the admin session. The same design language carries into the backstage UI, keeping the system coherent from the first page to the last admin form."
      }
    ]
  }
];
