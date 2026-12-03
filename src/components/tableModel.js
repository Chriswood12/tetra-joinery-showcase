import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Hvor langt hver bakke trækkes ud i mm (ca. halvdelen af bakken – justér efter dit bord)
const MAX_EXT = 300;

const W = 605;
const RAIL_T = 30;
const RAIL_H = 63;
const SOKKEL_H = 30;
const TOP_H = 25;

const STAVE_COLORS = [0xc8a275, 0xbf9869, 0xcca87c];

/**
 * Opretter en kasse med diskrete kantlinjer for et skarpt modeludtryk.
 */
function createBox(w, h, d, material, edgeMaterial, castShadow = true) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;

  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMaterial);
  mesh.add(edges);
  return mesh;
}

export function mountTableModel(rootEl) {
  rootEl.innerHTML = `
    <div class="model-layout">
      <div class="model-stage">
        <div class="model-canvas" id="model-canvas"></div>
        <p class="model-hint">Træk for at dreje modellen · klik på en bakke eller brug knapperne</p>
      </div>

      <div class="model-controls">
        <div class="control-block">
          <div class="control-label-row">
            <label for="model-slider" class="control-label">Udtræk</label>
            <span id="model-pct" class="control-value">50%</span>
          </div>
          <input
            id="model-slider"
            class="model-slider"
            type="range"
            min="0"
            max="100"
            value="50"
          />
        </div>

        <div class="control-block">
          <span class="control-label">Handlinger</span>
          <div class="control-btn-row">
            <button type="button" id="model-close-all" class="filter-btn">Luk alle</button>
            <button type="button" id="model-open-all" class="filter-btn">Træk alle ud</button>
            <button type="button" id="model-play" class="filter-btn">&#9654; Afspil</button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label">Enkelte bakker</span>
          <div class="tray-btn-grid">
            <button type="button" class="filter-btn is-active" data-tray="0" aria-pressed="true">Bakke 1</button>
            <button type="button" class="filter-btn is-active" data-tray="1" aria-pressed="true">Bakke 2</button>
            <button type="button" class="filter-btn is-active" data-tray="2" aria-pressed="true">Bakke 3</button>
            <button type="button" class="filter-btn is-active" data-tray="3" aria-pressed="true">Bakke 4</button>
          </div>
        </div>

        <p class="model-footnote">Forenklet model ud fra skæremålene i prisoversigten.</p>
      </div>
    </div>
  `;

  const canvasWrap = rootEl.querySelector('#model-canvas');
  const sliderEl = rootEl.querySelector('#model-slider');
  const pctEl = rootEl.querySelector('#model-pct');
  const closeAllBtn = rootEl.querySelector('#model-close-all');
  const openAllBtn = rootEl.querySelector('#model-open-all');
  const playBtn = rootEl.querySelector('#model-play');
  const trayBtns = Array.from(rootEl.querySelectorAll('[data-tray]'));

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    canvasWrap.innerHTML = '<p class="model-fallback">Din browser kan ikke vise 3D-modellen.</p>';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvasWrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const initW = canvasWrap.clientWidth || 640;
  const initH = canvasWrap.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(35, initW / initH, 10, 10000);
  camera.position.set(1220, 980, 1440);
  renderer.setSize(initW, initH, false);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 150, 0);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.update();

  // Bevar lodret scroll på mobil/touch ovenpå lærredet
  renderer.domElement.style.touchAction = 'pan-y';

  // Lys og skyggeplan
  const hemiLight = new THREE.HemisphereLight(0xfff8ee, 0x8a7a66, 1.15);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.55);
  dirLight.position.set(600, 1200, 800);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 200;
  dirLight.shadow.camera.far = 3200;
  dirLight.shadow.camera.left = -1000;
  dirLight.shadow.camera.right = 1000;
  dirLight.shadow.camera.top = 1000;
  dirLight.shadow.camera.bottom = -1000;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(4000, 4000),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = true;
  scene.add(ground);

  // Materialer
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x3a2c1e,
    transparent: true,
    opacity: 0.25,
  });
  const sokkelMat = new THREE.MeshStandardMaterial({ color: 0xa9835a, roughness: 0.78 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xbe9466, roughness: 0.75 });
  const trayFrameMat = new THREE.MeshStandardMaterial({ color: 0xc59b6b, roughness: 0.74 });
  const linoleumMat = new THREE.MeshStandardMaterial({ color: 0xcfa94f, roughness: 0.82 });
  const staveMats = STAVE_COLORS.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 })
  );

  const tableGroup = new THREE.Group();
  scene.add(tableGroup);

  // 1. Sokkel (2 × 605 × 32 × 30 mm)
  const offset = W / 2 - RAIL_T / 2; // 287.5
  [-offset, offset].forEach((xPos) => {
    const sokkel = createBox(RAIL_T, SOKKEL_H, W, sokkelMat, edgeMat);
    sokkel.position.set(xPos, SOKKEL_H / 2, 0);
    tableGroup.add(sokkel);
  });

  // 2. Sider (4 lag af 2 parallelle vanger i skiftende retning)
  for (let i = 0; i < 4; i++) {
    const yCenter = SOKKEL_H + i * RAIL_H + RAIL_H / 2;
    const isEven = i % 2 === 0;
    [-offset, offset].forEach((pos) => {
      const rail = isEven
        ? createBox(W, RAIL_H, RAIL_T, railMat, edgeMat)
        : createBox(RAIL_T, RAIL_H, W, railMat, edgeMat);
      if (isEven) {
        rail.position.set(0, yCenter, pos);
      } else {
        rail.position.set(pos, yCenter, 0);
      }
      tableGroup.add(rail);
    });
  }

  // 3. Topplade (stavlimet af 10 stave: 10 × 605 × 60,5 × 25 mm)
  const topY = SOKKEL_H + 4 * RAIL_H + TOP_H / 2; // 282 + 12.5 = 294.5
  const staveWidth = W / 10; // 60.5
  for (let k = 0; k < 10; k++) {
    const stave = createBox(
      W,
      TOP_H,
      staveWidth,
      staveMats[k % staveMats.length],
      edgeMat
    );
    stave.position.set(0, topY, -W / 2 + staveWidth / 2 + k * staveWidth);
    tableGroup.add(stave);
  }

  // 4. Fire bakker (en i hvert lag)
  const slideAxes = [
    { axis: 'x', sign: 1, rotY: 0 },
    { axis: 'z', sign: 1, rotY: Math.PI / 2 },
    { axis: 'x', sign: -1, rotY: 0 },
    { axis: 'z', sign: -1, rotY: Math.PI / 2 },
  ];

  const trays = [];
  const trayTargets = [0.5, 0.5, 0.5, 0.5];
  const trayCurrent = [0.5, 0.5, 0.5, 0.5];
  const trayInteractiveMeshes = [];

  for (let i = 0; i < 4; i++) {
    const trayGroup = new THREE.Group();
    trayGroup.userData.trayIndex = i;
    const yCenter = SOKKEL_H + i * RAIL_H + RAIL_H / 2;
    trayGroup.position.set(0, yCenter, 0);
    trayGroup.rotation.y = slideAxes[i].rotY;

    // To langsider: 605 × 22 × 29 ved tvær-akse = ±258
    [-258, 258].forEach((zPos) => {
      const longBar = createBox(605, 22, 29, trayFrameMat, edgeMat);
      longBar.position.set(0, 0, zPos);
      trayGroup.add(longBar);
      trayInteractiveMeshes.push(longBar);
    });

    // To endestykker: 22 × 22 × 487 ved udtræks-akse = ±291,5
    [-291.5, 291.5].forEach((xPos) => {
      const endBar = createBox(22, 22, 487, trayFrameMat, edgeMat);
      endBar.position.set(xPos, 0, 0);
      trayGroup.add(endBar);
      trayInteractiveMeshes.push(endBar);
    });

    // Linoleumsplade: 561 × 6 × 487, overside 3 mm under rammens overkant (+11 - 3 = +8 -> center y = +5)
    const panel = createBox(561, 6, 487, linoleumMat, edgeMat);
    panel.position.set(0, 5, 0);
    trayGroup.add(panel);
    trayInteractiveMeshes.push(panel);

    tableGroup.add(trayGroup);
    trays.push(trayGroup);
  }

  function applyTrayPositions() {
    for (let i = 0; i < 4; i++) {
      const dist = trayCurrent[i] * MAX_EXT * slideAxes[i].sign;
      if (slideAxes[i].axis === 'x') {
        trays[i].position.x = dist;
      } else {
        trays[i].position.z = dist;
      }
    }
  }
  applyTrayPositions();

  // UI-synkronisering
  function syncUI() {
    const avg = trayTargets.reduce((sum, v) => sum + v, 0) / 4;
    const pct = Math.round(avg * 100);
    sliderEl.value = String(pct);
    pctEl.textContent = `${pct}%`;

    trayBtns.forEach((btn, idx) => {
      const isOut = trayTargets[idx] > 0.5;
      btn.classList.toggle('is-active', isOut);
      btn.setAttribute('aria-pressed', isOut ? 'true' : 'false');
    });
  }
  syncUI();

  // Afspilningssekvens
  let isPlaying = false;
  let playTimers = [];

  function stopAutoplay() {
    if (!isPlaying && !playTimers.length) return;
    isPlaying = false;
    playTimers.forEach((id) => clearTimeout(id));
    playTimers = [];
    playBtn.innerHTML = '&#9654; Afspil';
    playBtn.classList.remove('is-active');
  }

  function schedulePlayCycle() {
    if (!isPlaying) return;
    playTimers.forEach((id) => clearTimeout(id));
    playTimers = [];

    // Luk alle ved start af sekvens hvis nogen allerede står ude
    for (let i = 0; i < 4; i++) trayTargets[i] = 0;
    syncUI();

    const stepMs = 500;
    const openDoneAt = 250 + 3 * stepMs;
    const holdMs = 1500;
    const closeStartAt = openDoneAt + holdMs;

    // Åbn bakke 1 -> 4
    for (let i = 0; i < 4; i++) {
      playTimers.push(
        setTimeout(() => {
          if (!isPlaying) return;
          trayTargets[i] = 1;
          syncUI();
        }, 250 + i * stepMs)
      );
    }

    // Luk i modsat rækkefølge 4 -> 1
    for (let k = 0; k < 4; k++) {
      const trayIdx = 3 - k;
      playTimers.push(
        setTimeout(() => {
          if (!isPlaying) return;
          trayTargets[trayIdx] = 0;
          syncUI();
        }, closeStartAt + k * stepMs)
      );
    }

    // Gentag
    const cycleTotal = closeStartAt + 3 * stepMs + 950;
    playTimers.push(setTimeout(schedulePlayCycle, cycleTotal));
  }

  sliderEl.addEventListener('input', (e) => {
    stopAutoplay();
    const val = Number(e.target.value) / 100;
    for (let i = 0; i < 4; i++) trayTargets[i] = val;
    syncUI();
  });

  closeAllBtn.addEventListener('click', () => {
    stopAutoplay();
    for (let i = 0; i < 4; i++) trayTargets[i] = 0;
    syncUI();
  });

  openAllBtn.addEventListener('click', () => {
    stopAutoplay();
    for (let i = 0; i < 4; i++) trayTargets[i] = 1;
    syncUI();
  });

  playBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopAutoplay();
    } else {
      isPlaying = true;
      playBtn.innerHTML = '&#10074;&#10074; Stop';
      playBtn.classList.add('is-active');
      schedulePlayCycle();
    }
  });

  trayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopAutoplay();
      const idx = Number(btn.dataset.tray);
      trayTargets[idx] = trayTargets[idx] > 0.5 ? 0 : 1;
      syncUI();
    });
  });

  // Klik direkte på en bakke i 3D-modellen
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = null;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    canvasWrap.style.cursor = 'grabbing';
  });

  window.addEventListener('pointerup', () => {
    canvasWrap.style.cursor = 'grab';
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downPos) return;
    const dx = e.clientX - downPos.x;
    const dy = e.clientY - downPos.y;
    downPos = null;
    if (Math.hypot(dx, dy) >= 5) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(trayInteractiveMeshes, false);
    if (!hits.length) return;

    let obj = hits[0].object;
    while (obj && obj.userData.trayIndex === undefined) {
      obj = obj.parent;
    }
    if (obj && obj.userData.trayIndex !== undefined) {
      stopAutoplay();
      const idx = obj.userData.trayIndex;
      trayTargets[idx] = trayTargets[idx] > 0.5 ? 0 : 1;
      syncUI();
    }
  });

  // ResizeObserver
  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    const { width, height } = entry.contentRect;
    if (width <= 0 || height <= 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  });
  resizeObserver.observe(canvasWrap);

  // Render-loop kører kun når modellen er synlig
  let rafId = null;
  let isVisible = true;

  function renderFrame() {
    rafId = null;
    if (!isVisible) return;

    for (let i = 0; i < 4; i++) {
      trayCurrent[i] += (trayTargets[i] - trayCurrent[i]) * 0.12;
    }
    applyTrayPositions();
    controls.update();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId === null && isVisible) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if ('IntersectionObserver' in window) {
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    visObserver.observe(canvasWrap);
  }

  startLoop();
}
