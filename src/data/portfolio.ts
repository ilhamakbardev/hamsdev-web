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
    "longDescription": "Face & Emotion Tracker has no offline pipeline: every frame is captured from getUserMedia and run through face-api.js live, on the visitor's own machine, the moment the page loads. TinyFaceDetector locates faces, a 68-point landmark model traces jaw/eyebrows/eyes/nose/mouth (iBUG 300-W layout), and a 7-class expression classifier scores neutral/happy/sad/angry/fearful/disgusted/surprised. Runs on TensorFlow.js with WebGL acceleration (CPU fallback), model weights pinned in public/models/ so there's zero external CDN dependency at runtime. Ships as a pure static bundle with zero backend and zero API routes.",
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
      "Fully client-side inference with no offline precompute step and no server; every frame is processed live via getUserMedia + requestAnimationFrame.",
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
      "Single draw call for the whole cloud: a custom GLSL shader handles colour, filtering and selection, so frame cost tracks rasterized pixels rather than point count.",
      "In-browser semantic search: transformers.js embeds the query with the same MiniLM model used offline, and a Web Worker brute-force scans the int8 codes in milliseconds.",
      "One truncated SVD basis serves double duty: it feeds UMAP and produces the 128-D search codes, so runtime queries land in exactly the same space as the offline corpus.",
      "Nearest-neighbour lookup, per-archive filtering from the legend, and a layout that shifts from hover-to-inspect on desktop to tap-and-sheet on mobile."
    ]
  },
  {
    "id": "whisper-transcriber",
    "title": "Whisper In-Browser Transcriber",
    "description": "OpenAI Whisper (tiny) speech-to-text that runs 100% in the browser, with inference in a Web Worker, zero backend, and zero API keys.",
    "longDescription": "Whisper In-Browser Transcriber records your voice or takes a dropped audio file and transcribes it with OpenAI Whisper (tiny) entirely on the visitor's own device. Inference runs inside a Web Worker via ONNX Runtime Web, so the UI stays perfectly smooth even while decoding, and the audio never leaves the browser. The int8-quantized onnx-community/whisper-tiny.en model (~39 MB) is fetched once from the Hugging Face Hub and cached for instant reloads. A device/dtype fallback chain walks WebGPU → WASM q8 → WASM fp32 until a session boots. Ships as a pure static SPA with zero backend, zero API routes, and can be deployed anywhere.",
    "image": "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&q=80",
    "arch": "ARCH: WEB WORKER + ONNX RUNTIME",
    "core": "CORE: TRANSFORMERS.JS + WHISPER-TINY",
    "tags": [
      "React 19",
      "transformers.js",
      "ONNX Runtime Web",
      "WebGPU",
      "Web Worker"
    ],
    "theme": "primary",
    "flagship": true,
    "features": [
      "Off-thread inference: Whisper decodes inside a Web Worker, so the UI stays smooth while model downloads and transcription run in the background.",
      "Zero backend and zero API keys: recorded or uploaded audio is decoded to 16 kHz mono PCM in the browser and never leaves the device.",
      "Device/dtype fallback chain WebGPU → WASM q8 → WASM fp32; cross-origin isolation headers enable multi-threaded WASM (SharedArrayBuffer), typically 3-5× faster.",
      "Live mic waveform capture plus per-segment timestamped transcript streaming, copy and TXT export, with the int8-quantized ~39 MB model cached after the first visit."
    ]
  },
  {
    "id": "doc-scanner-ocr",
    "title": "Doc Scanner + OCR",
    "description": "Snap a photo of any document, correct the perspective, and extract text with Tesseract.js, all in-browser.",
    "longDescription": "Doc Scanner + OCR takes a photo of a physical document (receipt, letter, book page, ID card) and runs the full pipeline locally: draggable 4-point perspective correction frames the document in real time, a custom 8-DOF perspective transform warps it into a flat rectangular scan, and Tesseract.js v6 runs the OCR engine inside a Web Worker. No image ever leaves the browser, the entire pipeline (warp matrix solve, raster resampling, text recognition) executes on-device. Ships as a pure static SPA.",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
    "arch": "ARCH: 4-POINT PERSPECTIVE CORRECTION",
    "core": "CORE: TESSERACT.JS + CANVAS API",
    "tags": [
      "React 19",
      "Tesseract.js",
      "Canvas API",
      "Perspective Transform",
      "Computer Vision"
    ],
    "theme": "tertiary",
    "liveUrl": "https://doc-scanner-ocr.vercel.app/",
    "repoUrl": "https://github.com/ilhamakbardev/doc-scanner-ocr",
    "features": [
      "Full in-browser pipeline: drag-to-frame document corners → 8-DOF perspective warp via Gaussian elimination → Tesseract.js v6 OCR in a Web Worker.",
      "Interactive corner handles with real-time overlay: dark vignette outside the selection region plus dashed border gives instant visual feedback.",
      "Custom perspective transform solver: it solves the 8×8 linear system from 4 point correspondences, then inverse-maps every output pixel back to source coordinates.",
      "Progress tracking during OCR: Tesseract logger feeds a percentage bar, and the recognized text is displayed in a copyable block with one-click TXT download."
    ]
  },
  {
    "id": "browser-rag",
    "title": "Browser RAG",
    "description": "Upload a PDF or document, then chat with a local LLM that retrieves context from your file, embeddings, retrieval, and generation all in the browser.",
    "longDescription": "Browser RAG implements a full Retrieval-Augmented Generation pipeline that runs entirely on-device. Drop in a PDF (parsed via pdfjs-dist) or text file, and it gets sentence-aware chunked, embedded with MiniLM (all-MiniLM-L6-v2) via transformers.js, and indexed in-memory. When you ask a question, your query is embedded in the same latent space, cosine-similarity retrieves the top-k chunks, and a small GPT-2 model (also running through transformers.js WebGPU/WASM) generates a grounded answer conditioned on that retrieved context. No document text, no query, no embedding ever leaves the browser. Pure static bundle with zero backend and zero API keys.",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    "arch": "ARCH: EMBED → RETRIEVE → GENERATE",
    "core": "CORE: TRANSFORMERS.JS + PDFJS-DIST",
    "tags": [
      "React 19",
      "transformers.js",
      "RAG",
      "LLM",
      "PDF.js",
      "WebGPU"
    ],
    "theme": "secondary",
    "liveUrl": "https://browser-rag.vercel.app/",
    "repoUrl": "https://github.com/ilhamakbardev/browser-rag",
    "features": [
      "Full RAG pipeline in browser: PDF text extraction (pdfjs-dist) → sentence-aware chunking → MiniLM embedding (384-D, L2-normalized) → in-memory cosine-similarity index.",
      "Retrieval-augmented generation: top-3 relevant chunks are injected into a prompt template and fed to a local GPT-2 model, so the answer is grounded in your document instead of being hallucinated from model weights.",
      "Every component runs on-device: embeddings via transformers.js (WebGPU/WASM), PDF parsing via pdfjs-dist, and text generation via transformers.js pipelines, zero data leaves the browser.",
      "Chat-style interface with collapsible source citations: each assistant response shows which document chunks informed the answer, with expandable snippet previews."
    ]
  },
  {
    "id": "invoice-sync",
    "title": "Invoice Sync",
    "description": "Snap or upload an invoice, have a free OpenRouter vision model read it, then append the extracted line items straight into your linked Google Spreadsheet.",
    "longDescription": "Invoice Sync is the fastest bridge from paper to spreadsheet: capture an invoice with the device camera or a file picker, and a free-tier vision LLM served through OpenRouter reads the document and returns a typed JSON payload — vendor, dates, currency, line items, subtotal, tax, total. Every field is surfaced in an editable review table with low-confidence chips, so the AI proposes and the user disposes before a single row is written. The spreadsheet stays the source of truth: the user pastes a Google Sheets link, the app resolves spreadsheet id and tab gid, maps fields to columns, and appends rows with values.append — never overwriting existing data. The extraction model runs behind a verified fallback chain (Gemma 4 26B A4B free → Dots3 Note → Gemma 4 31B → Nemotron Nano VL) with exponential backoff and structured-output schema enforcement, so scans cost zero per use while staying resilient to free-tier rate limits. Fully responsive across phone, tablet, and desktop.",
    "image": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
    "arch": "ARCH: VISION LLM → STRUCTURED JSON",
    "core": "CORE: OPENROUTER + GOOGLE SHEETS API",
    "tags": [
      "Next.js 16",
      "React 19",
      "OpenRouter",
      "Gemma 4 (free)",
      "Google Sheets API",
      "Vision LLM"
    ],
    "theme": "tertiary",
    "features": [
      "Zero-cost extraction: photos are analyzed by a free OpenRouter vision model behind a verified fallback chain (Gemma 4 26B A4B free → Dots3 Note → Gemma 4 31B → Nemotron Nano VL) with exponential backoff on 429s and structured-output schema enforcement.",
      "Spreadsheet-first: paste a Google Sheets link, the app resolves spreadsheet id + tab gid, maps fields to your column headers, and appends rows via values.append with insertDataOption so existing data is never touched.",
      "Trust through review: extraction lands in an editable line-item table with field-level low-confidence chips, live recomputed totals, and an explicit confirm step before anything is written.",
      "Mobile-first capture: device camera capture, drag-and-drop upload, and client-side HEIC→JPEG downscaling to 1600 px — a fully responsive flow across phone, tablet, and desktop with a deep link back into the exact sheet tab."
    ]
  }
];
