import { LitElement, html, css } from 'lit';
import * as THREE from 'three';

interface DataPoint {
  mesh: THREE.Mesh;
  speed: number;
}

export class NeuralParticles extends LitElement {
  private container: HTMLDivElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private animationFrameId: number | null = null;
  private handleResizeBound = this.handleResize.bind(this);
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private group: THREE.Group | null = null;
  private dataPoints: DataPoint[] = [];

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

    if (this.scene) {
      this.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;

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
    this.camera.position.z = 6;

    try {
      this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      console.warn('WebGL initialization failed in neural-particles:', error);
      return;
    }
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    const count = 100;
    for (let i = 0; i < count; i++) {
      const geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0x00f0ff : 0xff00ff,
        transparent: true,
        opacity: 0.4
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.x = (Math.random() - 0.5) * 8;
      cube.position.y = (Math.random() - 0.5) * 8;
      cube.position.z = (Math.random() - 0.5) * 8;
      this.group.add(cube);

      this.dataPoints.push({
        mesh: cube,
        speed: 0.01 + Math.random() * 0.02
      });
    }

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

    if (this.group) {
      this.group.rotation.y += 0.002;
    }

    this.dataPoints.forEach((p) => {
      p.mesh.position.y += p.speed;
      if (p.mesh.position.y > 4) {
        p.mesh.position.y = -4;
      }
      p.mesh.rotation.x += 0.01;
    });

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

if (!customElements.get('neural-particles')) {
  customElements.define('neural-particles', NeuralParticles);
}
