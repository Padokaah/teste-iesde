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
controls.minDistance = 0.24;
controls.maxDistance = 1.6;
controls.maxPolarAngle = Math.PI * 0.49;
controls.target.set(...SITE_CONFIG.steps[0].camera.target);

// Luzes limpas para fundo claro
scene.add(new THREE.AmbientLight(0xffffff, 1.45));

const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
keyLight.position.set(1.0, 2.2, 1.4);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.75);
fillLight.position.set(-1.4, 1.2, -1.0);
scene.add(fillLight);

// Referências do modelo
const catalogRoots = [];
const catalogBaseY = new Map();
const clickableMeshes = [];
let livroAbertoRoot = null;
let folha1 = null;
let folha2 = null;

// Estado da aplicação
let currentStep = 0;
let currentTurn = 0;
let targetTurn = 0;
let hoveredCatalog = null;

const targetCamPos = new THREE.Vector3(...SITE_CONFIG.steps[0].camera.pos);
const targetLookAt = new THREE.Vector3(...SITE_CONFIG.steps[0].camera.target);

function aplicarCoresCatalogo(root) {
  root.traverse((child) => {
    if (child.isMesh && child.material && SITE_CONFIG.catalogColors[child.material.name]) {
      child.material.color.set(SITE_CONFIG.catalogColors[child.material.name]);
    }
  });
}

const loader = new GLTFLoader();
loader.load(
  SITE_CONFIG.glbPath,
  (gltf) => {
    const model = gltf.scene;
    aplicarCoresCatalogo(model);

    folha1 = model.getObjectByName("Folha_Animada_1");
    folha2 = model.getObjectByName("Folha_Animada_2");
    livroAbertoRoot = model.getObjectByName("Livro_Aberto_Root");

    Object.keys(SITE_CONFIG.bookActions).forEach((bookName) => {
      const rootObj = model.getObjectByName(bookName);
      if (rootObj) {
        catalogRoots.push(rootObj);
        catalogBaseY.set(rootObj.name, rootObj.position.y);
        rootObj.traverse((child) => {
          if (child.isMesh) {
            child.userData.bookRootName = bookName;
            clickableMeshes.push(child);
          }
        });
      }
    });

    scene.add(model);
  },
  undefined,
  (err) => console.error("Erro ao carregar GLB:", err)
);

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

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

// Raycaster para hover e clique nos 3 livros
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const hoverLabel = document.getElementById("hover-label");

function updatePointer(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

canvas.addEventListener("pointermove", (event) => {
  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes, false);

  if (hits.length > 0 && SITE_CONFIG.steps[currentStep].showCatalog) {
    const bookName = hits[0].object.userData.bookRootName;
    hoveredCatalog = bookName;
    canvas.style.cursor = "pointer";
    hoverLabel.textContent = SITE_CONFIG.bookActions[bookName]?.hoverText || "Clique para abrir";
    hoverLabel.classList.add("visible");
  } else {
    hoveredCatalog = null;
    canvas.style.cursor = "grab";
    hoverLabel.classList.remove("visible");
  }
});

canvas.addEventListener("click", (event) => {
  if (!SITE_CONFIG.steps[currentStep].showCatalog) return;
  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes, false);

  if (hits.length > 0) {
    const bookName = hits[0].object.userData.bookRootName;
    const action = SITE_CONFIG.bookActions[bookName];
    if (action && typeof action.targetStep === "number") {
      hoverLabel.classList.remove("visible");
      setStep(action.targetStep);
    }
  }
});

// UI / HUD
const pillsContainer = document.getElementById("steps-pills");
const navBtns = document.querySelectorAll(".nav-btn");
const btnCatalog = document.getElementById("btn-catalog");
const btnNext = document.getElementById("btn-next");

function setStep(index) {
  currentStep = (index + SITE_CONFIG.steps.length) % SITE_CONFIG.steps.length;
  const step = SITE_CONFIG.steps[currentStep];

  document.getElementById("step-badge").textContent = step.badge;
  document.getElementById("step-title").innerHTML = `${step.title}<br /><span>${step.highlight}</span>`;
  document.getElementById("step-desc").textContent = step.description;
  document.getElementById("hint-box").innerHTML = step.hint;

  document.getElementById("hotspot-tag").textContent = step.hotspot.tag;
  document.getElementById("hotspot-title").textContent = step.hotspot.title;
  document.getElementById("hotspot-text").textContent = step.hotspot.text;

  btnCatalog.style.display = step.showCatalog ? "none" : "inline-flex";
  btnNext.textContent = step.showCatalog ? "Abrir e folhear →" : "Próxima página →";

  targetCamPos.set(...step.camera.pos);
  targetLookAt.set(...step.camera.target);
  targetTurn = step.pageTurnProgress;

  document.querySelectorAll(".pill").forEach((el, i) => el.classList.toggle("active", i === currentStep));
  navBtns.forEach((el, i) => el.classList.toggle("active", i === currentStep));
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

btnCatalog.addEventListener("click", () => setStep(0));
document.getElementById("btn-prev").addEventListener("click", () => setStep(currentStep - 1));
btnNext.addEventListener("click", () => setStep(currentStep + 1));

function resize() {
  const rect = canvas.parentElement.getBoundingClientRect();
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
  renderer.setSize(rect.width, rect.height, false);
}
window.addEventListener("resize", resize);
resize();

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  camera.position.lerp(targetCamPos, 0.06);
  controls.target.lerp(targetLookAt, 0.08);
  currentTurn = THREE.MathUtils.lerp(currentTurn, targetTurn, 0.06);

  atualizarFolhas(currentTurn);

  // Flutuação suave dos 3 livros no ambiente 3D + elevação no hover
  catalogRoots.forEach((book, idx) => {
    const baseY = catalogBaseY.get(book.name) ?? book.position.y;
    const floatOffset = Math.sin(elapsed * 1.6 + idx * 1.1) * 0.008;
    const hoverLift = hoveredCatalog === book.name && SITE_CONFIG.steps[currentStep].showCatalog ? 0.025 : 0;
    book.position.y = THREE.MathUtils.lerp(book.position.y, baseY + floatOffset + hoverLift, 0.12);
  });

  if (livroAbertoRoot) {
    livroAbertoRoot.position.y = Math.sin(elapsed * 1.4) * 0.004;
  }

  controls.update();
  renderer.render(scene, camera);
}

setStep(0);
animate();
