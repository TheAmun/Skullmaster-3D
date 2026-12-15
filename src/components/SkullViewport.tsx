import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ALL_ANATOMY_ITEMS, ANATOMY_BY_ID, CAMERA_PRESETS } from '../data/anatomyIndex';
import { buildSkullRig, SkullRig } from '../three/skullBuilder';
import { createProceduralTextures } from '../three/textures';
import { AnatomyCategory, AnatomyItem, CameraPresetId, RenderMaterialMode } from '../types/anatomy';

export interface SkullViewportProps {
  selectedItem: AnatomyItem | null;
  onSelectItem: (item: AnatomyItem | null) => void;
  materialMode: RenderMaterialMode;
  explodeTarget: number;
  jawOpenTarget: number;
  calvariaCutaway: boolean;
  hideMandible: boolean;
  hideSpine: boolean;
  showScalpMuscles: boolean;
  showMasticationMuscles: boolean;
  showNeckMuscles: boolean;
  showMeninges: boolean;
  showTriangles: boolean;
  showPins: boolean;
  showLabels: boolean;
  pinFilter: 'all' | AnatomyCategory;
  cameraPresetRequest: { id: CameraPresetId; nonce: number } | null;
  quizMode: boolean;
  quizTargetItem: AnatomyItem | null;
}

interface ProjectedPin {
  id: string;
  name: string;
  category: AnatomyCategory;
  x: number;
  y: number;
  visible: boolean;
  isSelected: boolean;
}

interface LeaderCallout {
  id: string;
  label: string;
  side: 'left' | 'right';
  anchorX: number;
  anchorY: number;
  elbowX: number;
  labelX: number;
  labelY: number;
  strokeColor: string;
  textColorClass: string;
  isSelected: boolean;
}

interface ActivePinBeacon {
  x: number;
  y: number;
  tipX: number;
  tipY: number;
  facingCamera: boolean;
  inBounds: boolean;
}

const CALLOUT_NAME_OVERRIDES: Record<string, string> = {
  bone_cervical_atlas: 'Cervical Spine (C1–C7)',
  muscle_occipitofrontalis: 'Occipitofrontalis',
  muscle_zygomaticus: 'Zygomaticus Major & Minor',
  muscle_sternohyoid: 'Sternohyoid',
  muscle_omohyoid: 'Omohyoid',
  muscle_sternothyroid: 'Sternothyroid',
  muscle_thyrohyoid: 'Thyrohyoid',
  muscle_scm: 'Sternocleidomastoid',
  muscle_trapezius: 'Trapezius',
  muscle_scalenus_anterior: 'Anterior Scalene',
  muscle_scalenus_medius: 'Middle Scalene',
  muscle_scalenus_posterior: 'Posterior Scalene',
  muscle_splenius_capitis: 'Splenius Capitis',
  muscle_splenius_cervicis: 'Splenius Cervicis',
  muscle_semispinalis: 'Semispinalis',
  muscle_rectus_capitis_post_major: 'Rectus Cap. Post. Major',
  muscle_rectus_capitis_post_minor: 'Rectus Cap. Post. Minor',
  muscle_obliquus_capitis_superior: 'Obliquus Cap. Superior',
  muscle_obliquus_capitis_inferior: 'Obliquus Cap. Inferior',
  muscle_longus_capitis: 'Longus Capitis',
  muscle_longus_colli: 'Longus Colli',
  muscle_rectus_capitis_anterior: 'Rectus Cap. Anterior',
  muscle_rectus_capitis_lateralis: 'Rectus Cap. Lateralis',
  muscle_digastric: 'Digastric',
  muscle_lateral_pterygoid: 'Lateral Pterygoid',
  tri_submandibular: 'Submandibular Triangle',
  tri_posterior: 'Posterior Triangle',
  tri_muscular: 'Muscular Triangle',
  tri_submental: 'Submental Triangle',
  tri_carotid: 'Carotid Triangle',
  tri_suboccipital: 'Suboccipital Triangle',
  tri_interscalene: 'Interscalene Triangle',
  sinus_iss_straight: 'Straight Sinus',
  sinus_transverse_sigmoid: 'Transverse & Sigmoid',
  sinus_petrosal: 'Petrosal Sinuses',
  men_tentorium: 'Tentorium Cerebelli',
  men_falx_cerebelli_diaphragma: 'Diaphragma Sellae',
  foramen_supraorbital: 'Supraorbital Foramen',
};

function formatCalloutLabel(item: AnatomyItem): string {
  if (CALLOUT_NAME_OVERRIDES[item.id]) return CALLOUT_NAME_OVERRIDES[item.id];
  return item.name.replace(/\s*\([^)]*\)/g, '').trim();
}

const _vec3 = new THREE.Vector3();
const _norm3 = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const SkullViewport: React.FC<SkullViewportProps> = ({
  selectedItem,
  onSelectItem,
  materialMode,
  explodeTarget,
  jawOpenTarget,
  calvariaCutaway,
  hideMandible,
  hideSpine,
  showScalpMuscles,
  showMasticationMuscles,
  showNeckMuscles,
  showMeninges,
  showTriangles,
  showPins,
  showLabels,
  pinFilter,
  cameraPresetRequest,
  quizMode,
  quizTargetItem,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredItem, setHoveredItem] = useState<AnatomyItem | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [loadingModel, setLoadingModel] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);
  const [leaderCallouts, setLeaderCallouts] = useState<LeaderCallout[]>([]);
  const [activeBeacon, setActiveBeacon] = useState<ActivePinBeacon | null>(null);

  // Mutable refs so React UI updates never tear down the WebGL context
  const stateRef = useRef({
    selectedId: selectedItem?.id || null,
    hoveredId: null as string | null,
    materialMode,
    explodeTarget,
    jawOpenTarget,
    explodeCurrent: explodeTarget,
    jawOpenCurrent: jawOpenTarget,
    showPins,
    showLabels,
    pinFilter,
    quizMode,
    quizTargetItem,
    calvariaCutaway,
    hideMandible,
    hideSpine,
    showScalpMuscles,
    showMasticationMuscles,
    showNeckMuscles,
    showMeninges,
    showTriangles,
    selectedItem,
  });

  const callbacksRef = useRef({
    onSelectItem,
  });
  callbacksRef.current.onSelectItem = onSelectItem;

  const sceneRefs = useRef<{
    rig: SkullRig | null;
    camera: THREE.PerspectiveCamera | null;
    controls: OrbitControls | null;
    requestRender: (() => void) | null;
    targetCamPos: THREE.Vector3 | null;
    targetLookAt: THREE.Vector3 | null;
  }>({
    rig: null,
    camera: null,
    controls: null,
    requestRender: null,
    targetCamPos: null,
    targetLookAt: null,
  });

  // Sync props to mutable ref and rig
  useEffect(() => {
    const st = stateRef.current;
    st.selectedId = selectedItem?.id || null;
    st.selectedItem = selectedItem;
    st.materialMode = materialMode;
    st.explodeTarget = explodeTarget;
    st.jawOpenTarget = jawOpenTarget;
    st.showPins = showPins;
    st.showLabels = showLabels;
    st.pinFilter = pinFilter;
    st.quizMode = quizMode;
    st.quizTargetItem = quizTargetItem;
    st.calvariaCutaway = calvariaCutaway;
    st.hideMandible = hideMandible;
    st.hideSpine = hideSpine;
    st.showScalpMuscles = showScalpMuscles;
    st.showMasticationMuscles = showMasticationMuscles;
    st.showNeckMuscles = showNeckMuscles;
    st.showMeninges = showMeninges;
    st.showTriangles = showTriangles;

    const { rig, requestRender } = sceneRefs.current;
    if (rig) {
      rig.setMaterialMode(materialMode);
      rig.setCalvariaCutaway(calvariaCutaway);
      rig.setHideMandible(hideMandible);
      rig.setHideSpine(hideSpine);
      rig.setMuscleVisibility({
        scalp: showScalpMuscles,
        mastication: showMasticationMuscles,
        neck: showNeckMuscles,
      });
      rig.setMeningesVisibility(showMeninges);

      const pinTarget = quizMode ? quizTargetItem : selectedItem;
      const activeTriangleId = pinTarget?.category === 'triangle' ? pinTarget.id : null;
      rig.setTrianglesVisibility(showTriangles, activeTriangleId, pinTarget?.id || null);

      if (pinTarget) {
        _vec3.set(...pinTarget.pinPosition);
        if (pinTarget.pinNormal) {
          _norm3.set(...pinTarget.pinNormal);
          rig.setActivePinPosition(_vec3, _norm3, pinTarget.boneId || pinTarget.id);
        } else {
          rig.setActivePinPosition(_vec3, null, pinTarget.boneId || pinTarget.id);
        }
      } else {
        rig.setActivePinPosition(null);
      }

      rig.setSelectedId(
        quizMode ? null : selectedItem?.id || null,
        quizMode ? null : st.hoveredId
      );
    }
    requestRender?.();
  }, [
    selectedItem,
    materialMode,
    explodeTarget,
    jawOpenTarget,
    calvariaCutaway,
    hideMandible,
    hideSpine,
    showScalpMuscles,
    showMasticationMuscles,
    showNeckMuscles,
    showMeninges,
    showTriangles,
    showPins,
    showLabels,
    pinFilter,
    quizMode,
    quizTargetItem,
  ]);

  // Smooth camera preset transitions
  useEffect(() => {
    if (!cameraPresetRequest) return;
    const preset = CAMERA_PRESETS[cameraPresetRequest.id];
    if (!preset) return;
    sceneRefs.current.targetCamPos = new THREE.Vector3(...preset.position);
    sceneRefs.current.targetLookAt = new THREE.Vector3(...preset.target);
    sceneRefs.current.requestRender?.();
  }, [cameraPresetRequest]);

  // Initialize Three.js WebGL Scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0f17);
    scene.fog = new THREE.FogExp2(0x0b0f17, 0.042);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.05, 4.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.localClippingEnabled = true;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Balanced Osteology & Soft-Tissue Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x162032, 0.56);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.56);
    keyLight.position.set(3.2, 4.4, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 2.2;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.86);
    rimLight.position.set(-3.5, 2.0, -3.5);
    scene.add(rimLight);

    const underFillLight = new THREE.DirectionalLight(0xfef3c7, 0.58);
    underFillLight.position.set(0, -3.5, 1.5);
    scene.add(underFillLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.45;
    controls.maxDistance = 7.2;
    controls.target.set(0, -0.05, 0);

    controls.addEventListener('start', () => {
      sceneRefs.current.targetCamPos = null;
      sceneRefs.current.targetLookAt = null;
    });

    sceneRefs.current.camera = camera;
    sceneRefs.current.controls = controls;

    // On-Demand Render Loop with Software WebGL Pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function updateProjectedPins() {
      const rig = sceneRefs.current.rig;
      if (disposed || !container || !rig) return;
      const st = stateRef.current;

      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;

      // Update precision target beacon for the active quiz pin or selected item
      const beaconTarget = st.quizMode ? st.quizTargetItem : st.selectedItem;
      if (beaconTarget) {
        _vec3.set(...beaconTarget.pinPosition);
        const targetBoneId = beaconTarget.boneId || beaconTarget.id;
        if (beaconTarget.pinNormal) {
          _norm3.set(...beaconTarget.pinNormal);
          rig.transformPinPoint(_vec3, _projVec, targetBoneId, _norm3, _norm3);
        } else {
          rig.transformPinPoint(_vec3, _projVec, targetBoneId, null, _norm3);
        }

        const toCam = _vec3.copy(camera.position).sub(_projVec).normalize();
        const facingCamera = _norm3.dot(toCam) >= -0.15;

        const tipWorld = _vec3.copy(_projVec).addScaledVector(_norm3, 0.28);
        tipWorld.project(camera);
        const tipX = (tipWorld.x * 0.5 + 0.5) * w;
        const tipY = (-tipWorld.y * 0.5 + 0.5) * h;

        _projVec.project(camera);
        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;
        const inBounds =
          _projVec.z >= -1 &&
          _projVec.z <= 1 &&
          sx >= 16 &&
          sx <= w - 16 &&
          sy >= 40 &&
          sy <= h - 40;

        setActiveBeacon({ x: sx, y: sy, tipX, tipY, facingCamera, inBounds });
      } else {
        setActiveBeacon((prev) => (prev !== null ? null : prev));
      }

      if ((!st.showPins && !st.showLabels) || st.quizMode) {
        setProjectedPins((prev) => (prev.length > 0 ? [] : prev));
        setLeaderCallouts((prev) => (prev.length > 0 ? [] : prev));
        return;
      }

      camera.getWorldDirection(_camDir);

      // Compute visible candidates (allow key bones too when leader labels are active)
      const shouldShowLabels = st.showLabels && w >= 720;
      const isCandidateVisible = (item: AnatomyItem, forLabels: boolean): boolean => {
        if (st.pinFilter !== 'all' && item.category !== st.pinFilter) return false;
        if (item.category === 'bone' && st.pinFilter === 'all') {
          if (!forLabels) return false;
          const labelBones = new Set([
            'bone_frontal',
            'bone_parietal',
            'bone_occipital',
            'bone_mandible',
            'bone_hyoid',
            'bone_cervical_atlas',
            'bone_zygomatic',
            'bone_temporal',
          ]);
          if (!labelBones.has(item.id)) return false;
        }
        if (item.category === 'muscle' && st.pinFilter !== 'muscle' && st.selectedId !== item.id) {
          if (item.muscleGroup === 'scalp' && !st.showScalpMuscles) return false;
          if (item.muscleGroup === 'mastication' && !st.showMasticationMuscles) return false;
          if (item.muscleGroup === 'neck' && (!st.showNeckMuscles || st.hideSpine)) return false;
        }
        if (
          (item.category === 'meninges' || item.category === 'sinus') &&
          !st.showMeninges &&
          st.pinFilter !== item.category &&
          st.selectedId !== item.id
        ) {
          return false;
        }
        if (
          item.category === 'triangle' &&
          !st.showTriangles &&
          st.pinFilter !== 'triangle' &&
          st.selectedId !== item.id
        ) {
          return false;
        }
        if (st.hideSpine && (item.id === 'bone_cervical_atlas' || item.id === 'bone_hyoid')) {
          return false;
        }
        if (item.requiresCutaway && !st.calvariaCutaway) return false;
        if (!item.requiresCutaway && st.calvariaCutaway && item.pinPosition[1] > 0.22) return false;
        if (item.boneId === 'bone_mandible' && st.hideMandible) return false;
        return true;
      };

      const nextPins: ProjectedPin[] = [];
      const calloutCandidates: {
        item: AnatomyItem;
        x: number;
        y: number;
        score: number;
      }[] = [];

      for (const item of ALL_ANATOMY_ITEMS) {
        const allowPin = st.showPins && isCandidateVisible(item, false);
        const allowLabel = shouldShowLabels && isCandidateVisible(item, true);
        if (!allowPin && !allowLabel) continue;

        _vec3.set(...item.pinPosition);
        const targetBoneId = item.boneId || item.id;
        if (item.pinNormal) {
          _norm3.set(...item.pinNormal);
          rig.transformPinPoint(_vec3, _projVec, targetBoneId, _norm3, _norm3);
        } else {
          rig.transformPinPoint(_vec3, _projVec, targetBoneId, null, null);
        }

        let dotCam = 1;
        let facingVisible = true;
        if (item.pinNormal) {
          const toCam = _vec3.copy(camera.position).sub(_projVec).normalize();
          dotCam = _norm3.dot(toCam);
          if (dotCam < -0.15) {
            facingVisible = false;
          }
        }

        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) continue;

        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;

        if (allowPin && sx >= 16 && sx <= w - 16 && sy >= 60 && sy <= h - 90) {
          nextPins.push({
            id: item.id,
            name: item.name,
            category: item.category,
            x: sx,
            y: sy,
            visible: facingVisible,
            isSelected: st.selectedId === item.id,
          });
        }

        if (
          allowLabel &&
          dotCam >= 0.04 &&
          sx >= w * 0.17 &&
          sx <= w * 0.83 &&
          sy >= 66 &&
          sy <= h - 180
        ) {
          let score = 0;
          if (st.selectedId === item.id) score += 1000;
          if (item.category === 'triangle' && st.showTriangles) score += 420;
          else if ((item.category === 'sinus' || item.category === 'meninges') && st.showMeninges)
            score += 360;
          else if (item.category === 'muscle') score += item.highYield ? 280 : 180;
          else if (item.category === 'bone') {
            score +=
              item.id === 'bone_hyoid' ||
              item.id === 'bone_mandible' ||
              item.id === 'bone_cervical_atlas'
                ? 210
                : 150;
          } else if (item.highYield) score += 135;
          else score += 75;

          score += dotCam * 30;
          calloutCandidates.push({ item, x: sx, y: sy, score });
        }
      }

      setProjectedPins(st.showPins ? nextPins : []);

      if (!shouldShowLabels || calloutCandidates.length === 0) {
        setLeaderCallouts((prev) => (prev.length > 0 ? [] : prev));
        return;
      }

      calloutCandidates.sort((a, b) => b.score - a.score);
      const pickedLeft: typeof calloutCandidates = [];
      const pickedRight: typeof calloutCandidates = [];
      const minAnchorSep = 38;

      for (const cand of calloutCandidates) {
        const isLeft = cand.x < w * 0.5;
        const bucket = isLeft ? pickedLeft : pickedRight;
        if (bucket.length >= 5) continue;
        const allPicked = [...pickedLeft, ...pickedRight];
        if (allPicked.some((p) => Math.hypot(p.x - cand.x, p.y - cand.y) < minAnchorSep)) {
          continue;
        }
        bucket.push(cand);
      }

      const resolveVerticalColumn = (
        items: typeof calloutCandidates,
        side: 'left' | 'right'
      ): LeaderCallout[] => {
        if (items.length === 0) return [];
        const sorted = [...items].sort((a, b) => a.y - b.y);
        const minY = 74;
        const maxY = Math.max(minY + 40, h - 186);
        const gap = Math.min(30, (maxY - minY) / Math.max(1, sorted.length));
        const ys = sorted.map((it) => THREE.MathUtils.clamp(it.y, minY, maxY));

        for (let i = 1; i < ys.length; i++) {
          if (ys[i] - ys[i - 1] < gap) ys[i] = ys[i - 1] + gap;
        }
        if (ys[ys.length - 1] > maxY) {
          ys[ys.length - 1] = maxY;
          for (let i = ys.length - 2; i >= 0; i--) {
            if (ys[i + 1] - ys[i] < gap) ys[i] = ys[i + 1] - gap;
          }
        }

        const railX =
          side === 'left'
            ? THREE.MathUtils.clamp(Math.min(...sorted.map((s) => s.x)) - 42, 185, w * 0.34)
            : THREE.MathUtils.clamp(Math.max(...sorted.map((s) => s.x)) + 42, w * 0.66, w - 195);

        return sorted.map((entry, idx) => {
          const ly = THREE.MathUtils.clamp(ys[idx], minY, maxY);
          const rawElbow = side === 'left' ? entry.x - 18 : entry.x + 18;
          const elbowX =
            side === 'left'
              ? Math.max(railX + 8, Math.min(entry.x - 6, rawElbow))
              : Math.min(railX - 8, Math.max(entry.x + 6, rawElbow));

          const isSelected = st.selectedId === entry.item.id;
          let strokeColor = 'rgba(226, 232, 240, 0.78)';
          let textColorClass = 'text-slate-100 hover:text-amber-200';
          if (isSelected) {
            strokeColor = '#FBBF24';
            textColorClass = 'text-amber-300 font-semibold';
          } else if (entry.item.id === 'tri_posterior') {
            strokeColor = '#22D3EE';
            textColorClass = 'text-cyan-300 hover:text-cyan-100';
          } else if (entry.item.id === 'tri_suboccipital') {
            strokeColor = '#34D399';
            textColorClass = 'text-emerald-300 hover:text-emerald-100';
          } else if (entry.item.id === 'tri_interscalene') {
            strokeColor = '#A78BFA';
            textColorClass = 'text-violet-300 hover:text-violet-100';
          } else if (entry.item.category === 'triangle') {
            strokeColor = '#FBBF24';
            textColorClass = 'text-amber-300 hover:text-amber-100';
          } else if (entry.item.category === 'sinus' || entry.item.category === 'meninges') {
            strokeColor = '#38BDF8';
            textColorClass = 'text-sky-300 hover:text-sky-100';
          }

          return {
            id: entry.item.id,
            label: formatCalloutLabel(entry.item),
            side,
            anchorX: entry.x,
            anchorY: entry.y,
            elbowX,
            labelX: railX,
            labelY: ly,
            strokeColor,
            textColorClass,
            isSelected,
          };
        });
      };

      setLeaderCallouts([
        ...resolveVerticalColumn(pickedLeft, 'left'),
        ...resolveVerticalColumn(pickedRight, 'right'),
      ]);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        let needsFollowUp = false;
        const st = stateRef.current;
        const rig = sceneRefs.current.rig;

        if (rig) {
          if (Math.abs(st.explodeCurrent - st.explodeTarget) > 0.002) {
            st.explodeCurrent = THREE.MathUtils.damp(st.explodeCurrent, st.explodeTarget, 9, delta);
            rig.setExplodeAmount(st.explodeCurrent);
            needsFollowUp = true;
          } else if (st.explodeCurrent !== st.explodeTarget) {
            st.explodeCurrent = st.explodeTarget;
            rig.setExplodeAmount(st.explodeCurrent);
          }

          if (Math.abs(st.jawOpenCurrent - st.jawOpenTarget) > 0.002) {
            st.jawOpenCurrent = THREE.MathUtils.damp(st.jawOpenCurrent, st.jawOpenTarget, 10, delta);
            rig.setJawOpenAmount(st.jawOpenCurrent);
            needsFollowUp = true;
          } else if (st.jawOpenCurrent !== st.jawOpenTarget) {
            st.jawOpenCurrent = st.jawOpenTarget;
            rig.setJawOpenAmount(st.jawOpenCurrent);
          }

          const activeTarget = st.quizMode ? st.quizTargetItem : st.selectedItem;
          if (activeTarget) {
            _vec3.set(...activeTarget.pinPosition);
            if (activeTarget.pinNormal) {
              _norm3.set(...activeTarget.pinNormal);
              rig.setActivePinPosition(_vec3, _norm3, activeTarget.boneId || activeTarget.id);
            } else {
              rig.setActivePinPosition(_vec3, null, activeTarget.boneId || activeTarget.id);
            }
          }
        }

        const tPos = sceneRefs.current.targetCamPos;
        const tLook = sceneRefs.current.targetLookAt;
        if (tPos && tLook) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, tPos.x, 7, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, tPos.y, 7, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, tPos.z, 7, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, tLook.x, 7, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, tLook.y, 7, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, tLook.z, 7, delta);

          if (camera.position.distanceTo(tPos) < 0.015 && controls.target.distanceTo(tLook) < 0.015) {
            camera.position.copy(tPos);
            controls.target.copy(tLook);
            sceneRefs.current.targetCamPos = null;
            sceneRefs.current.targetLookAt = null;
          } else {
            needsFollowUp = true;
          }
        }

        const ctrlChanged = controls.update();
        if (ctrlChanged && !isSoftwareGl) {
          needsFollowUp = true;
        }

        renderer.render(scene, camera);
        updateProjectedPins();

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsFollowUp) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    sceneRefs.current.requestRender = requestRender;
    controls.addEventListener('change', requestRender);

    // Load Real Anatomical GLB Skull Rig
    buildSkullRig(textures)
      .then((rig) => {
        if (disposed) {
          rig.dispose();
          return;
        }
        sceneRefs.current.rig = rig;
        scene.add(rig.root);

        const st = stateRef.current;
        rig.setMaterialMode(st.materialMode);
        rig.setCalvariaCutaway(st.calvariaCutaway);
        rig.setHideMandible(st.hideMandible);
        rig.setHideSpine(st.hideSpine);
        rig.setExplodeAmount(st.explodeCurrent);
        rig.setJawOpenAmount(st.jawOpenCurrent);
        rig.setMuscleVisibility({
          scalp: st.showScalpMuscles,
          mastication: st.showMasticationMuscles,
          neck: st.showNeckMuscles,
        });
        rig.setMeningesVisibility(st.showMeninges);

        const pinTarget = st.quizMode ? st.quizTargetItem : st.selectedItem;
        const activeTriangleId = pinTarget?.category === 'triangle' ? pinTarget.id : null;
        rig.setTrianglesVisibility(st.showTriangles, activeTriangleId, pinTarget?.id || null);
        if (pinTarget) {
          _vec3.set(...pinTarget.pinPosition);
          if (pinTarget.pinNormal) {
            _norm3.set(...pinTarget.pinNormal);
            rig.setActivePinPosition(_vec3, _norm3, pinTarget.boneId || pinTarget.id);
          } else {
            rig.setActivePinPosition(_vec3, null, pinTarget.boneId || pinTarget.id);
          }
        }

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
        setLoadingModel(false);
        requestRender();
      })
      .catch((err) => {
        if (disposed) return;
        console.error('Failed to load anatomical skull GLB:', err);
        setLoadError('Unable to load 3D skull model.');
        setLoadingModel(false);
      });

    // Raycasting for Hover & Click Selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastMoveRaycast = 0;

    function updatePointer(ev: PointerEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function pickAnatomyId(ev: PointerEvent): string | null {
      const rig = sceneRefs.current.rig;
      if (!rig) return null;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(rig.interactiveMeshes, false);
      for (const hit of hits) {
        // Skip clipped-away top portion when Calvaria Cutaway is active
        if (stateRef.current.calvariaCutaway && hit.point.y > 0.145) {
          const idCheck = hit.object.userData?.anatomyId;
          if (idCheck === 'bone_frontal' || idCheck === 'bone_parietal' || idCheck === 'bone_occipital') {
            continue;
          }
        }
        // Skip clipped lower thoracic extension of trapezius/semispinalis/splenius-cervicis
        if (hit.object.userData?.clipBase && hit.point.y < -2.50) {
          continue;
        }
        let obj: THREE.Object3D | null = hit.object;
        let visible = true;
        while (obj) {
          if (!obj.visible) {
            visible = false;
            break;
          }
          obj = obj.parent;
        }
        if (!visible) continue;
        // Click straight through faded superficial muscle layers to underlying deep muscles
        const hitMat = (hit.object as THREE.Mesh).material as THREE.Material | undefined;
        if (hit.object.userData?.type === 'muscle' && hitMat?.transparent && hitMat.opacity < 0.3) {
          continue;
        }
        const id = hit.object.userData?.anatomyId;
        if (id && ANATOMY_BY_ID[id]) return id;
      }
      return null;
    }

    function onPointerDown(ev: PointerEvent) {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    }

    function onPointerUp(ev: PointerEvent) {
      if (stateRef.current.quizMode) return;
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6) return;

      const pickedId = pickAnatomyId(ev);
      if (pickedId) {
        callbacksRef.current.onSelectItem(ANATOMY_BY_ID[pickedId]);
      }
    }

    function onPointerMove(ev: PointerEvent) {
      if (stateRef.current.quizMode) return;
      const rig = sceneRefs.current.rig;
      if (!rig) return;
      const now = performance.now();
      if (now - lastMoveRaycast < 45) return;
      lastMoveRaycast = now;

      const pickedId = pickAnatomyId(ev);
      if (pickedId !== stateRef.current.hoveredId) {
        stateRef.current.hoveredId = pickedId;
        setHoveredItem(pickedId ? ANATOMY_BY_ID[pickedId] : null);
        renderer.domElement.style.cursor = pickedId ? 'pointer' : 'grab';
        rig.setSelectedId(stateRef.current.selectedId, pickedId);
        requestRender();
      }
    }

    function onResize() {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    }

    function onContextLost(e: Event) {
      e.preventDefault();
      setContextLost(true);
    }

    function onContextRestored() {
      setContextLost(false);
      requestRender();
    }

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('webglcontextlost', onContextLost);
    domEl.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      domEl.removeEventListener('webglcontextrestored', onContextRestored);
      sceneRefs.current.rig?.dispose();
      sceneRefs.current.rig = null;
      textures.boneColor.dispose();
      textures.boneBump.dispose();
      textures.boneRoughness.dispose();
      textures.muscleColor.dispose();
      textures.muscleBump.dispose();
      textures.muscleRoughness.dispose();
      textures.contactShadow.dispose();
      envTex.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  const pinCategoryColor = (cat: AnatomyCategory) => {
    switch (cat) {
      case 'foramen':
        return 'bg-sky-400 border-sky-200';
      case 'suture':
        return 'bg-emerald-400 border-emerald-200';
      case 'muscle':
        return 'bg-rose-400 border-rose-200';
      case 'triangle':
        return 'bg-amber-300 border-white';
      case 'meninges':
        return 'bg-indigo-400 border-indigo-200';
      case 'sinus':
        return 'bg-cyan-400 border-cyan-100';
      default:
        return 'bg-amber-400 border-amber-200';
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0F17] select-none">
      {/* Isolated WebGL Mount */}
      <div ref={mountRef} className="w-full h-full touch-none" />

      {/* Loading Indicator while GLB parses */}
      {loadingModel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F17]/90 z-10 px-4 text-center">
          <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-3" />
          <div className="text-xs font-medium text-slate-300">
            Loading 3D osteology &amp; musculature models...
          </div>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F17] text-slate-300 p-6 text-center">
          <p className="text-sm">{loadError}</p>
        </div>
      )}

      {/* Precision Spotter Target Reticle on exact pinned contact point */}
      {!loadingModel && activeBeacon && activeBeacon.inBounds && (quizMode || selectedItem) && (
        <div
          className="pointer-events-none absolute top-0 left-0 z-10"
          style={{
            transform: `translate3d(${activeBeacon.x}px, ${activeBeacon.y}px, 0) translate(-50%, -50%)`,
            opacity: activeBeacon.facingCamera ? 1 : 0.35,
          }}
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border-2 border-amber-300/90 shadow-[0_0_12px_rgba(251,191,36,0.55)]" />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-white shadow" />
            <span className="absolute -top-1.5 w-0.5 h-2 bg-amber-300" />
            <span className="absolute -bottom-1.5 w-0.5 h-2 bg-amber-300" />
            <span className="absolute -left-1.5 h-0.5 w-2 bg-amber-300" />
            <span className="absolute -right-1.5 h-0.5 w-2 bg-amber-300" />
          </div>
        </div>
      )}

      {/* Quiz Pin Offscreen / Opposite-Side Helper */}
      {!loadingModel && quizMode && activeBeacon && (!activeBeacon.inBounds || !activeBeacon.facingCamera) && (
        <div className="pointer-events-none absolute top-2.5 left-3 sm:top-4 sm:left-4 max-w-[54vw] sm:max-w-xs bg-[#111726]/95 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs text-amber-300">
          Pin rotated away — drag to inspect
        </div>
      )}

      {/* Desktop Interactive SVG Leader-Line Callout Labels */}
      {showLabels && !quizMode && !loadingModel && leaderCallouts.length > 0 && (
        <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden z-[5]">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {leaderCallouts.map((c) => (
              <g key={`line_${c.id}`}>
                <polyline
                  points={`${c.anchorX.toFixed(1)},${c.anchorY.toFixed(1)} ${c.elbowX.toFixed(1)},${c.labelY.toFixed(1)} ${c.labelX.toFixed(1)},${c.labelY.toFixed(1)}`}
                  fill="none"
                  stroke={c.strokeColor}
                  strokeWidth={c.isSelected ? 1.5 : 1}
                  strokeOpacity={c.isSelected ? 0.95 : 0.72}
                />
                <circle
                  cx={c.anchorX}
                  cy={c.anchorY}
                  r={c.isSelected ? 3.1 : 2.2}
                  fill={c.strokeColor}
                  fillOpacity={0.95}
                />
              </g>
            ))}
          </svg>
          {leaderCallouts.map((c) => (
            <button
              key={`lbl_${c.id}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const item = ANATOMY_BY_ID[c.id];
                if (item) onSelectItem(item);
              }}
              style={{
                left: `${c.labelX}px`,
                top: `${c.labelY}px`,
                transform: c.side === 'left' ? 'translate(-100%, -50%)' : 'translate(0%, -50%)',
              }}
              className={`pointer-events-auto absolute px-1.5 py-0.5 text-[11.5px] leading-tight whitespace-nowrap transition-colors focus:outline-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] ${
                c.side === 'left' ? 'pr-2 text-right' : 'pl-2 text-left'
              } ${c.textColorClass}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {/* 3D-Projected Anatomical Pin Markers */}
      {showPins && !quizMode && !loadingModel && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {projectedPins.map((pin) => (
            <button
              key={pin.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const item = ANATOMY_BY_ID[pin.id];
                if (item) onSelectItem(item);
              }}
              style={{
                transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -50%)`,
                opacity: pin.visible ? 1 : 0.25,
              }}
              className="pointer-events-auto absolute top-0 left-0 p-2 -m-2 md:p-0 md:m-0 group flex items-center gap-1.5 transition-opacity duration-150 focus:outline-none"
              title={pin.name}
            >
              <span
                className={`block w-3 h-3 rounded-full border shadow-md transition-transform duration-150 group-hover:scale-125 ${
                  pin.isSelected
                    ? 'bg-amber-400 border-white scale-125 ring-2 ring-amber-400/50'
                    : pinCategoryColor(pin.category)
                }`}
              />
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-medium whitespace-nowrap transition-opacity duration-150 ${
                  pin.isSelected && !showLabels
                    ? 'bg-slate-900/95 text-amber-300 border border-amber-500/40 opacity-100'
                    : 'bg-slate-950/90 text-slate-200 border border-slate-700/80 opacity-0 group-hover:opacity-100'
                }`}
              >
                {pin.name}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Subtle Hover Readout in Top-Left */}
      {!quizMode && hoveredItem && (
        <div className="pointer-events-none absolute top-2.5 left-3 sm:top-4 sm:left-4 bg-[#111726]/95 border border-slate-700/70 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 max-w-[52vw] sm:max-w-xs">
          <div className="text-[10px] sm:text-[11px] text-amber-400 font-medium tracking-wide truncate">
            {hoveredItem.subgroup} · {hoveredItem.category.toUpperCase()}
          </div>
          <div className="text-xs sm:text-sm font-semibold text-slate-100 truncate">
            {hoveredItem.name}
          </div>
        </div>
      )}

      {/* Quiet Anatomical Model Attribution (CC BY-SA 2.1 Japan) */}
      <div className="pointer-events-none absolute top-2.5 right-3 sm:top-4 sm:right-4 text-[10px] sm:text-[11px] text-slate-500 max-w-[42vw] sm:max-w-none truncate">
        BodyParts3D / DBCLS (CC BY-SA 2.1 JP)
      </div>

      {/* WebGL Context Lost Fallback */}
      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F17] text-slate-200 p-6 text-center">
          <h3 className="font-display text-lg font-semibold mb-2">3D Viewport Paused</h3>
          <p className="text-sm text-slate-400 max-w-md">
            WebGL rendering context was interrupted. Refresh or switch tabs to restore the interactive skull model.
          </p>
        </div>
      )}
    </div>
  );
};
