import { LitElement, html, css } from 'lit';
import * as THREE from 'three';

export class NeuralCore extends LitElement {
  private container: HTMLDivElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private animationFrameId: number | null = null;
  private handleResizeBound = this.handleResize.bind(this);
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private coreGroup: THREE.Group | null = null;
  private core: THREE.Mesh | null = null;
  private particles: THREE.Points | null = null;

  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      pointer-events: none;
    }
    .canvas-container {
      width: 100%;
      height: 100%;
    }
    .canvas-container canvas {
      width: 100% !important;
      height: 100% !important;
      display: block;
    }
  `;

  render() {
    return html`<div class="canvas-container"></div>`;
  }

  firstUpdated() {
    this.container = this.shadowRoot?.querySelector('.canvas-container') || null;
    if (this.container) {
      this.initThree();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('resize', this.handleResizeBound);
    
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }

    // Clean up ThreeJS objects to avoid memory leaks
    if (this.scene) {
      this.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
        
        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    }

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.domElement.remove();
    }
  }

  private initThree() {
    if (!this.container) return;

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    this.camera.position.z = 5;

    try {
      this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      console.warn('WebGL initialization failed in neural-core:', error);
      return;
    }
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    // Neural Core Group
    this.coreGroup = new THREE.Group();
    this.scene.add(this.coreGroup);

    // Outer wireframe core
    const coreGeom = new THREE.IcosahedronGeometry(1.5, 4);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.5
    });
    this.core = new THREE.Mesh(coreGeom, coreMat);
    this.coreGroup.add(this.core);

    // Inner glowing core
    const innerGeom = new THREE.SphereGeometry(0.8, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.2
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    this.coreGroup.add(innerCore);

    // Floating Particles
    const particlesCount = 200;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    const partGeom = new THREE.BufferGeometry();
    partGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0xff00ff,
      size: 0.05,
      transparent: true,
      opacity: 0.6
    });
    this.particles = new THREE.Points(partGeom, partMat);
    this.scene.add(this.particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x00f0ff, 2, 10);
    pointLight.position.set(2, 2, 2);
    this.scene.add(pointLight);

    window.addEventListener('resize', this.handleResizeBound);

    this.tick();
  }

  private handleResize() {
    if (!this.container || !this.camera || !this.renderer) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private tick() {
    this.animationFrameId = requestAnimationFrame(() => this.tick());

    if (this.coreGroup) {
      this.coreGroup.rotation.y += 0.005;
      this.coreGroup.rotation.z += 0.002;
    }

    if (this.particles) {
      this.particles.rotation.y -= 0.001;
    }

    if (this.core) {
      const time = Date.now() * 0.001;
      const scale = 1 + Math.sin(time) * 0.05;
      this.core.scale.set(scale, scale, scale);
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

if (!customElements.get('neural-core')) {
  customElements.define('neural-core', NeuralCore);
}
