import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { SITE_CONFIG } from "./config.js";

const canvas = document.getElementById("webgl-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 20);
camera.position.set(...SITE_CONFIG.steps[0].camera.pos);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 0.28;
controls.maxDistance = 1.6;
controls.maxPolarAngle = Math.PI * 0.48;
controls.target.set(...SITE_CONFIG.steps[0].camera.target);

// Iluminação limpa de estúdio editorial
const ambient = new THREE.AmbientLight(0xffffff, 1.4);
scene.add(ambient);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(1.2, 2.2, 1.5);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xeef2ff, 0.7);
fillLight.position.set(-1.5, 1.2, -1.0);
scene.add(fillLight);

// Referências dos objetos do GLB
let folha1 = null;
let folha2 = null;
let livroAbertoRoot = null;

// Estado alvo e atual para transições suaves
let currentStep = 0;
let currentTurn = 0;
let targetTurn = 0;
const targetCamPos = new THREE.Vector3(...SITE_CONFIG.steps[0].camera.pos);
const targetLookAt = new THREE.Vector3(...SITE_CONFIG.steps[0].camera.target);

const textureLoader = new THREE.TextureLoader();

function aplicarTexturasOuCores(root) {
  root.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    const matName = child.material.name;

    if (SITE_CONFIG.textures[matName]) {
      const tex = textureLoader.load(SITE_CONFIG.textures[matName]);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = false;
      child.material.map = tex;
      child.material.color.set("#ffffff");
      child.material.needsUpdate = true;
    } else if (SITE_CONFIG.catalogColors[matName]) {
      child.material.color.set(SITE_CONFIG.catalogColors[matName]);
    }
  });
}

// Carregar GLB exportado do Blender
const loader = new GLTFLoader();
loader.load(
  SITE_CONFIG.glbPath,
  (gltf) => {
    const model = gltf.scene;
    aplicarTexturasOuCores(model);

    folha1 = model.getObjectByName("Folha_Animada_1");
    folha2 = model.getObjectByName("Folha_Animada_2");
    livroAbertoRoot = model.getObjectByName("Livro_Aberto_Root");

    scene.add(model);
  },
  undefined,
  (err) => {
    console.error("Erro ao carregar o GLB:", err);
  }
);

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

// Anima o giro da folha na lombada (eixo Z no glTF exportado)
function atualizarFolhas(t) {
  if (folha1) {
    const t1 = easeInOutCubic(THREE.MathUtils.clamp(t * 1.15, 0, 1));
    folha1.rotation.z = Math.PI * t1;
    folha1.position.y = Math.sin(t1 * Math.PI) * 0.025;
  }

  if (folha2) {
    const t2 = easeInOutCubic(THREE.MathUtils.clamp((t - 0.15) / 0.85, 0, 1));
    folha2.rotation.z = Math.PI * t2;
    folha2.position.y = Math.sin(t2 * Math.PI) * 0.02;
  }
}

// HUD e navegação entre etapas
const pillsContainer = document.getElementById("steps-pills");
const navBtns = document.querySelectorAll(".nav-btn");

function setStep(index) {
  currentStep = (index + SITE_CONFIG.steps.length) % SITE_CONFIG.steps.length;
  const step = SITE_CONFIG.steps[currentStep];

  document.getElementById("step-badge").textContent = step.badge;
  document.getElementById("step-title").innerHTML = `${step.title}<br /><span>${step.highlight}</span>`;
  document.getElementById("step-desc").textContent = step.description;

  document.getElementById("hotspot-tag").textContent = step.hotspot.tag;
  document.getElementById("hotspot-title").textContent = step.hotspot.title;
  document.getElementById("hotspot-text").textContent = step.hotspot.text;

  targetCamPos.set(...step.camera.pos);
  targetLookAt.set(...step.camera.target);
  targetTurn = step.pageTurnProgress;

  document.querySelectorAll(".pill").forEach((el, i) => {
    el.classList.toggle("active", i === currentStep);
  });
  navBtns.forEach((el, i) => {
    el.classList.toggle("active", i === currentStep);
  });
}

SITE_CONFIG.steps.forEach((step, idx) => {
  const btn = document.createElement("button");
  btn.className = "pill" + (idx === 0 ? " active" : "");
  btn.textContent = step.label;
  btn.addEventListener("click", () => setStep(idx));
  pillsContainer.appendChild(btn);
});

navBtns.forEach((btn) => {
  btn.addEventListener("click", () => setStep(Number(btn.dataset.step)));
});

document.getElementById("btn-prev").addEventListener("click", () => setStep(currentStep - 1));
document.getElementById("btn-next").addEventListener("click", () => setStep(currentStep + 1));

// Resize responsivo ao container
function resize() {
  const rect = canvas.parentElement.getBoundingClientRect();
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
  renderer.setSize(rect.width, rect.height, false);
}
window.addEventListener("resize", resize);
resize();

// Loop de renderização
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  // Interpolação suave da câmera e do folhear
  camera.position.lerp(targetCamPos, 0.06);
  controls.target.lerp(targetLookAt, 0.08);
  currentTurn = THREE.MathUtils.lerp(currentTurn, targetTurn, 0.06);

  atualizarFolhas(currentTurn);

  // Flutuação sutil no livro aberto
  if (livroAbertoRoot) {
    livroAbertoRoot.position.y = Math.sin(elapsed * 1.4) * 0.004;
  }

  controls.update();
  renderer.render(scene, camera);
}

setStep(0);
animate();
