import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BONES_DATA } from '../data/bonesData';
import { MUSCLES_DATA } from '../data/musclesData';
import { RenderMaterialMode } from '../types/anatomy';
import { ProceduralTextures } from './textures';

export interface BonePiece {
  boneId: string;
  matKey: string;
  nodeName: string;
  group: THREE.Group;
  basePosition: THREE.Vector3;
  explodeDir: THREE.Vector3;
  mesh: THREE.Mesh;
}

export interface BoneMaterialSet {
  ivoryMaterial: THREE.MeshStandardMaterial;
  coloredMaterial: THREE.MeshStandardMaterial;
  xrayMaterial: THREE.MeshPhysicalMaterial;
}

export interface SkullRig {
  root: THREE.Group;
  mandiblePivot: THREE.Group;
  highlightPin: THREE.Group;
  bonePieces: BonePiece[];
  boneMaterials: Map<string, BoneMaterialSet>;
  muscleGroups: {
    scalp: THREE.Group;
    mastication: THREE.Group;
    neck: THREE.Group;
  };
  meningesGroup: THREE.Group;
  sinusesGroup: THREE.Group;
  trianglesGroup: THREE.Group;
  muscleMeshes: Map<string, THREE.Mesh[]>;
  interactiveMeshes: THREE.Mesh[];
  setMaterialMode: (mode: RenderMaterialMode) => void;
  setSelectedId: (id: string | null, hoveredId: string | null) => void;
  setExplodeAmount: (t: number) => void;
  setJawOpenAmount: (t: number) => void;
  setCalvariaCutaway: (cut: boolean) => void;
  setHideMandible: (hide: boolean) => void;
  setHideSpine: (hide: boolean) => void;
  setMuscleVisibility: (opts: { scalp: boolean; mastication: boolean; neck: boolean }) => void;
  setMeningesVisibility: (visible: boolean) => void;
  setTrianglesVisibility: (
    visible: boolean,
    activeTriangleId?: string | null,
    focusStructureId?: string | null
  ) => void;
  setActivePinPosition: (
    pos: THREE.Vector3 | null,
    normal?: THREE.Vector3 | null,
    boneId?: string | null
  ) => void;
  transformPinPoint: (
    pos: THREE.Vector3,
    outPos: THREE.Vector3,
    boneId?: string | null,
    normal?: THREE.Vector3 | null,
    outNormal?: THREE.Vector3 | null
  ) => void;
  dispose: () => void;
}

const BONE_COLORS: Record<string, string> = Object.fromEntries(
  BONES_DATA.map((b) => [b.id, b.colorHex || '#D8CCB8'])
);

const NODE_TO_BONE_ID: Record<string, string> = {
  'frontal-bone': 'bone_frontal',
  'right-parietal-bone': 'bone_parietal',
  'left-parietal-bone': 'bone_parietal',
  'occipital-bone': 'bone_occipital',
  'right-temporal-bone': 'bone_temporal',
  'left-temporal-bone': 'bone_temporal',
  'sphenoid-bone': 'bone_sphenoid',
  'ethmoid-bone': 'bone_ethmoid',
  'right-nasal-bone': 'bone_nasal',
  'left-nasal-bone': 'bone_nasal',
  'right-lacrimal-bone': 'bone_lacrimal',
  'left-lacrimal-bone': 'bone_lacrimal',
  'right-zygomatic-bone': 'bone_zygomatic',
  'left-zygomatic-bone': 'bone_zygomatic',
  'right-maxilla': 'bone_maxilla',
  'left-maxilla': 'bone_maxilla',
  'right-palatine-bone': 'bone_palatine',
  'left-palatine-bone': 'bone_palatine',
  'right-inferior-nasal-concha': 'bone_inf_nasal_concha',
  'left-inferior-nasal-concha': 'bone_inf_nasal_concha',
  vomer: 'bone_vomer',
  mandible: 'bone_mandible',
  'hyoid-bone': 'bone_hyoid',
};

const CUTAWAY_CAP_BONES = new Set(['bone_frontal', 'bone_parietal', 'bone_occipital']);

const MODEL_SCALE = 4.2;
const MODEL_OFFSET = new THREE.Vector3(0, -1.78, 0.03);
const TMJ_HINGE = new THREE.Vector3(0, -0.14, 0.07);
const SKULL_CENTER = new THREE.Vector3(0, 0.05, 0);

function mapNodeToBoneId(nodeName: string): string {
  if (NODE_TO_BONE_ID[nodeName]) return NODE_TO_BONE_ID[nodeName];
  return 'bone_cervical_atlas';
}

export async function buildSkullRig(textures: ProceduralTextures): Promise<SkullRig> {
  const root = new THREE.Group();
  const skullBodyGroup = new THREE.Group();
  const mandiblePivot = new THREE.Group();
  mandiblePivot.position.copy(TMJ_HINGE);

  const muscleGroups = {
    scalp: new THREE.Group(),
    mastication: new THREE.Group(),
    neck: new THREE.Group(),
  };

  const REAL_BONE_SHADES: Record<string, number> = {
    bone_frontal: 0xece1ca,
    bone_parietal: 0xe3d6ba,
    bone_occipital: 0xdccbb0,
    bone_temporal: 0xd5c3a3,
    bone_sphenoid: 0xcfb892,
    bone_ethmoid: 0xcab38b,
    bone_maxilla: 0xe8dcc2,
    bone_zygomatic: 0xdfd0b1,
    bone_nasal: 0xd8c6a6,
    bone_lacrimal: 0xcfb996,
    bone_palatine: 0xd5c2a0,
    bone_inf_nasal_concha: 0xcfb994,
    bone_vomer: 0xccb58e,
    bone_mandible: 0xe6d9be,
    bone_hyoid: 0xd7c7a8,
    bone_cervical_atlas: 0xd2c3a6,
  };

  function applyBoneTriplanarUVsAndAO(geo: THREE.BufferGeometry) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const count = pos.count;

    // 1. Clean triplanar UVs so cortical pores/lamellae never stretch across any bone
    const uvs = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const nx = Math.abs(norm.getX(i));
      const ny = Math.abs(norm.getY(i));
      const nz = Math.abs(norm.getZ(i));
      if (nx >= ny && nx >= nz) {
        uvs[i * 2] = z * 1.45;
        uvs[i * 2 + 1] = y * 1.45;
      } else if (ny >= nx && ny >= nz) {
        uvs[i * 2] = x * 1.45;
        uvs[i * 2 + 1] = z * 1.45;
      } else {
        uvs[i * 2] = x * 1.45;
        uvs[i * 2 + 1] = y * 1.45;
      }
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    // 2. Fast Laplacian concavity + boundary edge Ambient Occlusion for bone relief
    const sumX = new Float32Array(count);
    const sumY = new Float32Array(count);
    const sumZ = new Float32Array(count);
    const deg = new Uint16Array(count);
    const edgeUse = new Map<string, number>();

    const index = geo.index;
    const triCount = index ? index.count / 3 : count / 3;
    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;

      const pairs: [number, number][] = [
        [i0, i1],
        [i1, i2],
        [i2, i0],
      ];
      for (const [a, b] of pairs) {
        sumX[a] += pos.getX(b);
        sumY[a] += pos.getY(b);
        sumZ[a] += pos.getZ(b);
        deg[a]++;
        sumX[b] += pos.getX(a);
        sumY[b] += pos.getY(a);
        sumZ[b] += pos.getZ(a);
        deg[b]++;

        const key = a < b ? `${a}_${b}` : `${b}_${a}`;
        edgeUse.set(key, (edgeUse.get(key) || 0) + 1);
      }
    }

    const isBorder = new Uint8Array(count);
    edgeUse.forEach((cnt, key) => {
      if (cnt === 1) {
        const sep = key.indexOf('_');
        isBorder[Number(key.slice(0, sep))] = 1;
        isBorder[Number(key.slice(sep + 1))] = 1;
      }
    });

    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      let occ = 0.0;
      if (deg[i] > 0) {
        const lx = sumX[i] / deg[i] - pos.getX(i);
        const ly = sumY[i] / deg[i] - pos.getY(i);
        const lz = sumZ[i] / deg[i] - pos.getZ(i);
        const lapDot = lx * norm.getX(i) + ly * norm.getY(i) + lz * norm.getZ(i);
        // Concave sulci/foramina/fossae (positive lapDot) get warm crevice darkening
        occ = THREE.MathUtils.clamp(lapDot * 19.0, -0.06, 0.36);
      }
      if (isBorder[i]) occ = Math.max(occ, 0.22);
      // Slight natural underside ambient darkening for Norma basalis relief
      const ny = norm.getY(i);
      if (ny < -0.25) occ += Math.min(0.11, (-ny - 0.25) * 0.14);

      const shade = THREE.MathUtils.clamp(1.0 - occ, 0.56, 1.04);
      // Warm sepia-ivory shift in crevices so hollows read organically rather than gray
      const warmShift = occ > 0 ? occ * 0.14 : 0;
      colors[i * 3] = shade;
      colors[i * 3 + 1] = THREE.MathUtils.clamp(shade - warmShift * 0.45, 0.48, 1.03);
      colors[i * 3 + 2] = THREE.MathUtils.clamp(shade - warmShift * 1.05, 0.38, 1.01);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }

  const meningesGroup = new THREE.Group();
  meningesGroup.visible = false;
  const sinusesGroup = new THREE.Group();
  sinusesGroup.visible = false;
  const vaultGhostGroup = new THREE.Group();
  vaultGhostGroup.visible = false;
  const trianglesGroup = new THREE.Group();
  trianglesGroup.visible = false;

  root.add(skullBodyGroup);
  root.add(mandiblePivot);
  root.add(muscleGroups.scalp);
  root.add(muscleGroups.mastication);
  root.add(muscleGroups.neck);
  root.add(vaultGhostGroup);
  root.add(meningesGroup);
  root.add(sinusesGroup);
  root.add(trianglesGroup);

  const bonePieces: BonePiece[] = [];
  const boneMaterials = new Map<string, BoneMaterialSet>();
  const muscleMeshes = new Map<string, THREE.Mesh[]>();
  const specialMeshes = new Map<string, THREE.Mesh[]>();
  const triangleMeshEntries: {
    id: string;
    fillMesh: THREE.Mesh;
    borderMesh: THREE.Mesh;
    borderMat: THREE.MeshStandardMaterial;
  }[] = [];
  const interactiveMeshes: THREE.Mesh[] = [];
  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];

  // Horizontal craniotomy clipping plane (cuts calvaria above y = 0.14)
  const calvariaClipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.14);
  const upperVaultOnlyClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.14);
  let cutawayActive = false;
  let meningesActive = false;
  let hideSpineActive = false;

  const vaultGhostMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    roughness: 0.35,
    metalness: 0.05,
    transparent: true,
    opacity: 0.11,
    depthWrite: false,
    clippingPlanes: [upperVaultOnlyClipPlane],
    side: THREE.FrontSide,
  });
  disposableMaterials.push(vaultGhostMat);

  function getOrCreateBoneMaterials(boneId: string, nodeName = ''): {
    matKey: string;
    matSet: BoneMaterialSet;
  } {
    const isDisc = nodeName.startsWith('intervertebral-disc-');
    const isThorax =
      nodeName === 'manubrium-of-sternum' ||
      nodeName.endsWith('-clavicle') ||
      nodeName.endsWith('-first-rib') ||
      nodeName.endsWith('-second-rib');
    const matKey = isDisc ? '__cartilage_disc' : isThorax ? '__thorax_clavicle' : boneId;

    const existing = boneMaterials.get(matKey);
    if (existing) return { matKey, matSet: existing };

    if (isDisc) {
      // Pearly blue-slate fibrocartilage for C2-C7 intervertebral discs
      const ivoryMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x91b1bb,
        emissive: 0x0f252c,
        emissiveIntensity: 0.16,
        roughness: 0.34,
        metalness: 0.03,
        clearcoat: 0.34,
        clearcoatRoughness: 0.32,
        vertexColors: true,
        side: THREE.DoubleSide,
      });
      ivoryMaterial.userData.baseEmissive = 0x0f252c;
      ivoryMaterial.userData.baseEmissiveIntensity = 0.16;

      const coloredMaterial = new THREE.MeshStandardMaterial({
        color: 0x67b7c4,
        roughness: 0.36,
        metalness: 0.04,
        vertexColors: true,
        side: THREE.DoubleSide,
      });

      const xrayMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.24,
        metalness: 0.05,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      disposableMaterials.push(ivoryMaterial, coloredMaterial, xrayMaterial);
      const set = { ivoryMaterial, coloredMaterial, xrayMaterial };
      boneMaterials.set(matKey, set);
      return { matKey, matSet: set };
    }

    const isCervical = boneId === 'bone_cervical_atlas' && !isThorax;
    const ivoryHex = isThorax ? 0xe7dbc2 : REAL_BONE_SHADES[boneId] || 0xe2d6be;

    const ivoryMaterial = new THREE.MeshStandardMaterial({
      color: ivoryHex,
      map: textures.boneColor,
      bumpMap: textures.boneBump,
      bumpScale: 0.022,
      roughnessMap: textures.boneRoughness,
      roughness: isCervical ? 0.78 : 0.7,
      metalness: 0.02,
      vertexColors: true,
      side: THREE.DoubleSide,
    });

    const coloredMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(BONE_COLORS[boneId] || '#D8CCB8'),
      map: textures.boneColor,
      bumpMap: textures.boneBump,
      bumpScale: 0.018,
      roughnessMap: textures.boneRoughness,
      roughness: 0.64,
      metalness: 0.03,
      vertexColors: true,
      side: THREE.DoubleSide,
    });

    const xrayMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(BONE_COLORS[boneId] || '#8AB4F8'),
      roughness: 0.25,
      metalness: 0.05,
      transparent: true,
      opacity: isCervical ? 0.18 : 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    disposableMaterials.push(ivoryMaterial, coloredMaterial, xrayMaterial);
    const set = { ivoryMaterial, coloredMaterial, xrayMaterial };
    boneMaterials.set(matKey, set);
    return { matKey, matSet: set };
  }

  // Load genuine BodyParts3D anatomical skull & head/neck muscles GLBs in parallel
  const baseUrl = import.meta.env.BASE_URL || '/';
  const loader = new GLTFLoader();
  const [gltf, musclesGltf] = await Promise.all([
    loader.loadAsync(`${baseUrl}models/cranial_atlas.glb`),
    loader.loadAsync(`${baseUrl}models/cranial_muscles.glb`),
  ]);

  gltf.scene.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return;
    const srcMesh = obj as THREE.Mesh;
    const nodeName = srcMesh.name || srcMesh.parent?.name || '';
    const boneId = mapNodeToBoneId(nodeName);
    const { matKey, matSet } = getOrCreateBoneMaterials(boneId, nodeName);

    const geo = srcMesh.geometry.clone();
    // Apply exact centering and uniform scale directly to geometry vertices
    geo.translate(MODEL_OFFSET.x, MODEL_OFFSET.y, MODEL_OFFSET.z);
    geo.scale(MODEL_SCALE, MODEL_SCALE, MODEL_SCALE);
    geo.computeVertexNormals();
    applyBoneTriplanarUVsAndAO(geo);
    geo.computeBoundingBox();
    disposableGeometries.push(geo);

    const center = new THREE.Vector3();
    geo.boundingBox?.getCenter(center);

    const explodeDir = center.clone().sub(SKULL_CENTER);
    if (explodeDir.lengthSq() < 0.001) {
      explodeDir.set(0, 0.2, 0);
    } else {
      explodeDir.normalize();
    }
    // Keep cervical spine relatively anchored downward when exploding
    if (boneId === 'bone_cervical_atlas' || boneId === 'bone_hyoid') {
      explodeDir.multiplyScalar(0.35);
    }
    if (boneId === 'bone_mandible') {
      explodeDir.set(0, -0.65, 0.45);
    }

    const pieceGroup = new THREE.Group();
    const mesh = new THREE.Mesh(geo, matSet.ivoryMaterial);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { anatomyId: boneId, nodeName, type: 'bone' };

    if (boneId === 'bone_mandible') {
      // Offset geometry relative to TMJ hinge pivot so rotation.x opens jaw accurately
      geo.translate(-TMJ_HINGE.x, -TMJ_HINGE.y, -TMJ_HINGE.z);
      pieceGroup.add(mesh);
      mandiblePivot.add(pieceGroup);
    } else {
      pieceGroup.add(mesh);
      skullBodyGroup.add(pieceGroup);

      // Translucent upper vault reference shell shown ONLY when Skullcap Off + Meninges/Sinuses are active
      if (CUTAWAY_CAP_BONES.has(boneId)) {
        const ghostMesh = new THREE.Mesh(geo, vaultGhostMat);
        ghostMesh.raycast = () => {};
        vaultGhostGroup.add(ghostMesh);
      }
    }

    interactiveMeshes.push(mesh);
    bonePieces.push({
      boneId,
      matKey,
      nodeName,
      group: pieceGroup,
      basePosition: new THREE.Vector3(0, 0, 0),
      explodeDir,
      mesh,
    });
  });

  // =========================================================================
  // GENUINE ANATOMICAL HEAD & NECK MUSCLES (BodyParts3D cranial_muscles.glb)
  // Aligned to cranial_atlas.glb world space: scale = 2.625, offset = (0, -7.4844, 0.0042)
  // =========================================================================
  const MUSCLE_WORLD_SCALE = 2.625;
  const MUSCLE_WORLD_OFFSET = new THREE.Vector3(0, -7.4844, 0.0042);
  // Clip lower thoracic extension of trapezius/semispinalis/splenius-cervicis cleanly at base of neck specimen
  const neckBaseClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.50);

  interface MuscleNodeMapping {
    anatomyId: string;
    groupKey: 'scalp' | 'mastication' | 'neck';
    isAponeurosis?: boolean;
    concentricMode?: 'orbit' | 'mouth';
    clipBase?: boolean;
  }

  const MUSCLE_NODE_MAP: Record<string, MuscleNodeMapping> = {
    'epicranial-aponeurosis': { anatomyId: 'muscle_occipitofrontalis', groupKey: 'scalp', isAponeurosis: true },
    frontalis: { anatomyId: 'muscle_occipitofrontalis', groupKey: 'scalp' },
    occipitalis: { anatomyId: 'muscle_occipitofrontalis', groupKey: 'scalp' },
    temporoparietalis: { anatomyId: 'muscle_occipitofrontalis', groupKey: 'scalp' },
    'orbicularis-oculi': { anatomyId: 'muscle_orbicularis_oculi', groupKey: 'scalp', concentricMode: 'orbit' },
    'corrugator-supercilii': { anatomyId: 'muscle_orbicularis_oculi', groupKey: 'scalp' },
    procerus: { anatomyId: 'muscle_orbicularis_oculi', groupKey: 'scalp' },
    'orbicularis-oris': { anatomyId: 'muscle_orbicularis_oris', groupKey: 'scalp', concentricMode: 'mouth' },
    nasalis: { anatomyId: 'muscle_orbicularis_oris', groupKey: 'scalp' },
    'depressor-septi-nasi': { anatomyId: 'muscle_orbicularis_oris', groupKey: 'scalp' },
    buccinator: { anatomyId: 'muscle_buccinator', groupKey: 'scalp' },
    'zygomaticus-major': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'zygomaticus-minor': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'levator-labii-superioris': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'levator-labii-superioris-alaeque-nasi': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'levator-anguli-oris': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    risorius: { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'depressor-anguli-oris': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    'depressor-labii-inferioris': { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    mentalis: { anatomyId: 'muscle_zygomaticus', groupKey: 'scalp' },
    platysma: { anatomyId: 'muscle_platysma', groupKey: 'scalp' },
    temporalis: { anatomyId: 'muscle_temporalis', groupKey: 'mastication' },
    masseter: { anatomyId: 'muscle_masseter', groupKey: 'mastication' },
    'medial-pterygoid': { anatomyId: 'muscle_medial_pterygoid', groupKey: 'mastication' },
    'lateral-pterygoid': { anatomyId: 'muscle_lateral_pterygoid', groupKey: 'mastication' },
    digastric: { anatomyId: 'muscle_digastric', groupKey: 'neck' },
    stylohyoid: { anatomyId: 'muscle_stylohyoid', groupKey: 'neck' },
    mylohyoid: { anatomyId: 'muscle_mylohyoid', groupKey: 'neck' },
    geniohyoid: { anatomyId: 'muscle_geniohyoid', groupKey: 'neck' },
    sternohyoid: { anatomyId: 'muscle_sternohyoid', groupKey: 'neck' },
    omohyoid: { anatomyId: 'muscle_omohyoid', groupKey: 'neck' },
    sternothyroid: { anatomyId: 'muscle_sternothyroid', groupKey: 'neck' },
    thyrohyoid: { anatomyId: 'muscle_thyrohyoid', groupKey: 'neck' },
    sternocleidomastoid: { anatomyId: 'muscle_scm', groupKey: 'neck' },
    trapezius: { anatomyId: 'muscle_trapezius', groupKey: 'neck', clipBase: true },
    'scalenus-anterior': { anatomyId: 'muscle_scalenus_anterior', groupKey: 'neck' },
    'scalenus-medius': { anatomyId: 'muscle_scalenus_medius', groupKey: 'neck' },
    'scalenus-posterior': { anatomyId: 'muscle_scalenus_posterior', groupKey: 'neck' },
    'splenius-capitis': { anatomyId: 'muscle_splenius_capitis', groupKey: 'neck' },
    'splenius-cervicis': { anatomyId: 'muscle_splenius_cervicis', groupKey: 'neck', clipBase: true },
    semispinalis: { anatomyId: 'muscle_semispinalis', groupKey: 'neck', clipBase: true },
    'rectus-capitis-posterior-major': { anatomyId: 'muscle_rectus_capitis_post_major', groupKey: 'neck' },
    'rectus-capitis-posterior-minor': { anatomyId: 'muscle_rectus_capitis_post_minor', groupKey: 'neck' },
    'obliquus-capitis-superior': { anatomyId: 'muscle_obliquus_capitis_superior', groupKey: 'neck' },
    'obliquus-capitis-inferior': { anatomyId: 'muscle_obliquus_capitis_inferior', groupKey: 'neck' },
    'longus-capitis': { anatomyId: 'muscle_longus_capitis', groupKey: 'neck' },
    'longus-colli': { anatomyId: 'muscle_longus_colli', groupKey: 'neck' },
    'rectus-capitis-anterior': { anatomyId: 'muscle_rectus_capitis_anterior', groupKey: 'neck' },
    'rectus-capitis-lateralis': { anatomyId: 'muscle_rectus_capitis_lateralis', groupKey: 'neck' },
  };

  const muscleColorMap = Object.fromEntries(
    MUSCLES_DATA.map((m) => [m.id, m.colorHex || '#B84A4A'])
  );

  function createMuscleTissueMaterial(hexColor: string, clipBase?: boolean): THREE.MeshPhysicalMaterial {
    // Keep near-white warm base tint so silvery-ivory tendon attachments remain pearly while muscle bellies stay rich terracotta-crimson
    const baseTint = new THREE.Color(0xffffff).lerp(new THREE.Color(hexColor), 0.24);
    const mat = new THREE.MeshPhysicalMaterial({
      color: baseTint,
      map: textures.muscleColor,
      bumpMap: textures.muscleBump,
      bumpScale: 0.017,
      roughnessMap: textures.muscleRoughness,
      roughness: 0.56,
      metalness: 0.02,
      clearcoat: 0.18,
      clearcoatRoughness: 0.42,
      sheen: 0.24,
      sheenRoughness: 0.54,
      sheenColor: new THREE.Color(0xffe4dc),
      vertexColors: true,
      clippingPlanes: clipBase ? [neckBaseClipPlane] : null,
      side: THREE.DoubleSide,
    });
    disposableMaterials.push(mat);
    return mat;
  }

  function applyMuscleVertexAO(geo: THREE.BufferGeometry, nodeName: string) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const count = pos.count;
    const sumX = new Float32Array(count);
    const sumY = new Float32Array(count);
    const sumZ = new Float32Array(count);
    const deg = new Uint16Array(count);

    const index = geo.index;
    const triCount = index ? index.count / 3 : count / 3;
    for (let t = 0; t < triCount; t++) {
      const i0 = index ? index.getX(t * 3) : t * 3;
      const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;
      const pairs: [number, number][] = [
        [i0, i1],
        [i1, i2],
        [i2, i0],
      ];
      for (const [a, b] of pairs) {
        sumX[a] += pos.getX(b);
        sumY[a] += pos.getY(b);
        sumZ[a] += pos.getZ(b);
        deg[a]++;
        sumX[b] += pos.getX(a);
        sumY[b] += pos.getY(a);
        sumZ[b] += pos.getZ(a);
        deg[b]++;
      }
    }

    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      let occ = 0;
      if (deg[i] > 0) {
        const lx = sumX[i] / deg[i] - pos.getX(i);
        const ly = sumY[i] / deg[i] - pos.getY(i);
        const lz = sumZ[i] / deg[i] - pos.getZ(i);
        const lapDot = lx * norm.getX(i) + ly * norm.getY(i) + lz * norm.getZ(i);
        occ = THREE.MathUtils.clamp(lapDot * 14.0, -0.05, 0.28);
      }

      let shade = THREE.MathUtils.clamp(1.0 - occ, 0.68, 1.04);
      let r = shade;
      let g = THREE.MathUtils.clamp(shade - (occ > 0 ? occ * 0.1 : 0), 0.56, 1.04);
      let b = THREE.MathUtils.clamp(shade - (occ > 0 ? occ * 0.14 : 0), 0.52, 1.04);

      // Digastric intermediate tendon shimmer right at hyoid tether
      if (nodeName === 'digastric') {
        const y = pos.getY(i);
        const z = pos.getZ(i);
        if (Math.abs(z - 0.19) < 0.11 && y < -0.78 && y > -0.98) {
          const blend = 1.0 - Math.min(1, Math.abs(z - 0.19) / 0.11);
          r = THREE.MathUtils.lerp(r, 1.18, blend * 0.7);
          g = THREE.MathUtils.lerp(g, 1.32, blend * 0.8);
          b = THREE.MathUtils.lerp(b, 1.38, blend * 0.85);
        }
      }

      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }

  const galeaMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6e0d4,
    bumpMap: textures.boneBump,
    bumpScale: 0.004,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.28,
    clearcoatRoughness: 0.4,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });
  disposableMaterials.push(galeaMat);

  musclesGltf.scene.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return;
    const srcMesh = obj as THREE.Mesh;
    const nodeName = srcMesh.name || srcMesh.parent?.name || '';
    const mapping = MUSCLE_NODE_MAP[nodeName];
    if (!mapping) return;

    const geo = srcMesh.geometry.clone();
    geo.scale(MUSCLE_WORLD_SCALE, MUSCLE_WORLD_SCALE, MUSCLE_WORLD_SCALE);
    geo.translate(MUSCLE_WORLD_OFFSET.x, MUSCLE_WORLD_OFFSET.y, MUSCLE_WORLD_OFFSET.z);
    geo.computeVertexNormals();
    geo.computeBoundingBox();

    // Generate anatomically oriented fascicle & aponeurosis UVs
    const pos = geo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    const bbox = geo.boundingBox!;
    const dx = Math.max(0.05, bbox.max.x - bbox.min.x);
    const dy = Math.max(0.05, bbox.max.y - bbox.min.y);
    const dz = Math.max(0.05, bbox.max.z - bbox.min.z);

    // Precompute directional projection range for oblique muscles (SCM, Masseter, Trapezius)
    let minProj = Infinity;
    let maxProj = -Infinity;
    const projAxis =
      nodeName === 'sternocleidomastoid'
        ? { x: 0, y: -0.91, z: 0.41 }
        : nodeName === 'masseter'
        ? { x: 0, y: -0.88, z: -0.47 }
        : nodeName === 'omohyoid'
        ? { x: 0, y: -0.78, z: 0.62 }
        : null;

    if (projAxis) {
      for (let i = 0; i < pos.count; i++) {
        const p = pos.getX(i) * projAxis.x + pos.getY(i) * projAxis.y + pos.getZ(i) * projAxis.z;
        if (p < minProj) minProj = p;
        if (p > maxProj) maxProj = p;
      }
    }
    const projSpan = Math.max(0.05, maxProj - minProj);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      if (mapping.concentricMode === 'orbit') {
        const cx = x >= 0 ? 0.27 : -0.27;
        const r = Math.hypot(x - cx, y - 0.09);
        uvs[i * 2] = r * 14;
        uvs[i * 2 + 1] = 0.5;
      } else if (mapping.concentricMode === 'mouth') {
        const r = Math.hypot(x * 0.72, y + 0.53);
        uvs[i * 2] = r * 16;
        uvs[i * 2 + 1] = 0.5;
      } else if (nodeName === 'temporalis') {
        // Radial fan converging onto coronoid tendon underneath zygomatic arch
        const cy = -0.24;
        const cz = 0.16;
        const angle = Math.atan2(y - cy, z - cz);
        const dist = Math.hypot((y - cy) * 0.92, (z - cz) * 0.84);
        uvs[i * 2] = angle * 4.4;
        uvs[i * 2 + 1] = THREE.MathUtils.clamp((dist - 0.14) / 0.86, 0.02, 0.72);
      } else if (nodeName === 'trapezius') {
        // Fan radiating from occiput/nuchal origin out to clavicle/acromion
        const angle = Math.atan2(y + 0.42, Math.abs(x) + 0.08);
        const dist = Math.hypot(x * 0.95, y + 0.35);
        uvs[i * 2] = angle * 5.2 + z * 2.2;
        uvs[i * 2 + 1] = THREE.MathUtils.clamp(dist / 1.45, 0.04, 0.94);
      } else if (projAxis) {
        const p = x * projAxis.x + y * projAxis.y + z * projAxis.z;
        const perp = x * 3.8 + (y * projAxis.z - z * projAxis.y) * 4.4;
        uvs[i * 2] = perp;
        uvs[i * 2 + 1] = THREE.MathUtils.clamp((p - minProj) / projSpan, 0.02, 0.98);
      } else if (dz > dy && dz > dx * 0.8) {
        // Anteroposterior muscle belly (buccinator, geniohyoid, lateral pterygoid, zygomaticus)
        uvs[i * 2] = (x + y) * 5.4;
        uvs[i * 2 + 1] = THREE.MathUtils.clamp((z - bbox.min.z) / dz, 0.02, 0.98);
      } else {
        // Superoinferior / oblique muscle belly (frontalis, scalenes, digastric, strap muscles)
        uvs[i * 2] = (x + z) * 5.2;
        uvs[i * 2 + 1] = THREE.MathUtils.clamp((y - bbox.min.y) / dy, 0.02, 0.98);
      }
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    applyMuscleVertexAO(geo, nodeName);
    disposableGeometries.push(geo);

    const colorHex = muscleColorMap[mapping.anatomyId] || '#B84A4A';
    const mat = mapping.isAponeurosis
      ? galeaMat
      : createMuscleTissueMaterial(colorHex, mapping.clipBase);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = !mapping.isAponeurosis;
    mesh.receiveShadow = true;
    mesh.userData = {
      anatomyId: mapping.anatomyId,
      nodeName,
      type: 'muscle',
      clipBase: Boolean(mapping.clipBase),
    };

    muscleGroups[mapping.groupKey].add(mesh);
    interactiveMeshes.push(mesh);
    const list = muscleMeshes.get(mapping.anatomyId) || [];
    list.push(mesh);
    muscleMeshes.set(mapping.anatomyId, list);
  });

  // =========================================================================
  // CRANIAL MENINGES, DURAL FOLDS & DURAL VENOUS SINUSES (ENDOCRANIAL CAVITY)
  // Calibrated to exact measured cranial_atlas.glb inner-table coordinates:
  // Sella floor y~0.097 z=0.24; R/L Cavernous y~0.09 z=0.24; Petrous crest y~0.01;
  // IOP inner table [0,-0.02,-0.77]; Sagittal apex [0,1.03,0]
  // =========================================================================
  function registerSpecialMesh(anatomyId: string, mesh: THREE.Mesh) {
    interactiveMeshes.push(mesh);
    const mat = mesh.material as THREE.MeshStandardMaterial;
    if (!mat.userData.baseSaved && 'emissive' in mat && mat.emissive) {
      mat.userData.baseSaved = true;
      mat.userData.baseEmissive = mat.emissive.getHex();
      mat.userData.baseEmissiveIntensity = mat.emissiveIntensity;
    }
    const list = specialMeshes.get(anatomyId) || [];
    list.push(mesh);
    specialMeshes.set(anatomyId, list);
  }

  // Translucent pearlescent collagen dura so sinuses remain clearly visible behind/beneath folds
  const duraFoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    emissive: 0x334155,
    emissiveIntensity: 0.22,
    roughness: 0.38,
    metalness: 0.04,
    clearcoat: 0.25,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const duraEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    emissive: 0x64748b,
    emissiveIntensity: 0.35,
    roughness: 0.3,
  });
  // Solid luminous venous cobalt channels for high visibility inside cranial cavity
  const sinusMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.52,
    roughness: 0.2,
    metalness: 0.08,
    clearcoat: 0.78,
    clearcoatRoughness: 0.16,
  });
  // Translucent venous sheath ONLY for Cavernous Sinus so ICA + CN VI inside lumen are visible
  const cavernousWallMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    emissive: 0x1e40af,
    emissiveIntensity: 0.48,
    roughness: 0.18,
    clearcoat: 0.7,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const arachnoidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    emissive: 0x0284c7,
    emissiveIntensity: 0.42,
    roughness: 0.28,
    clearcoat: 0.45,
  });
  const mmaMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0x991b1b,
    emissiveIntensity: 0.38,
    roughness: 0.3,
  });
  const nerveFilamentMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xca8a04,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  disposableMaterials.push(
    duraFoldMat,
    duraEdgeMat,
    sinusMat,
    cavernousWallMat,
    arachnoidMat,
    mmaMat,
    nerveFilamentMat
  );

  function cloneMatForId<T extends THREE.Material>(base: T): T {
    const m = base.clone() as T;
    disposableMaterials.push(m);
    return m;
  }

  // 1. Falx Cerebri (sickle-shaped vertical dural fold from Crista Galli to Tentorium)
  {
    const falxPtsYZ: [number, number][] = [
      [0.64, 0.12], // crista galli / frontal crest
      [0.72, 0.44],
      [0.54, 0.78],
      [0.30, 0.96],
      [0.0, 1.03],
      [-0.34, 1.00],
      [-0.64, 0.84],
      [-0.81, 0.50],
      [-0.78, -0.02], // Internal occipital protuberance / Confluence
      [-0.18, 0.29], // Falx-Tentorium junction (Straight Sinus)
      [0.10, 0.34],
      [0.36, 0.28],
      [0.54, 0.18],
    ];
    const shape = new THREE.Shape();
    shape.moveTo(falxPtsYZ[0][0], falxPtsYZ[0][1]);
    for (let i = 1; i < falxPtsYZ.length; i++) {
      shape.lineTo(falxPtsYZ[i][0], falxPtsYZ[i][1]);
    }
    shape.closePath();

    const falxGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: false,
      curveSegments: 24,
    });
    falxGeo.translate(0, 0, -0.006);
    falxGeo.rotateY(-Math.PI / 2);
    disposableGeometries.push(falxGeo);

    const falxMat = cloneMatForId(duraFoldMat);
    const falxMesh = new THREE.Mesh(falxGeo, falxMat);
    falxMesh.userData = { anatomyId: 'men_falx_cerebri', type: 'meninges' };
    meningesGroup.add(falxMesh);
    registerSpecialMesh('men_falx_cerebri', falxMesh);

    // Highlighted free inferior margin cord of Falx Cerebri for crisp silhouette
    const falxEdgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.12, 0.64),
      new THREE.Vector3(0, 0.21, 0.48),
      new THREE.Vector3(0, 0.34, 0.12),
      new THREE.Vector3(0, 0.29, -0.18),
    ]);
    const falxEdgeGeo = new THREE.TubeGeometry(falxEdgeCurve, 18, 0.006, 6, false);
    disposableGeometries.push(falxEdgeGeo);
    const falxEdgeMesh = new THREE.Mesh(falxEdgeGeo, cloneMatForId(duraEdgeMat));
    falxEdgeMesh.userData = { anatomyId: 'men_falx_cerebri', type: 'meninges' };
    meningesGroup.add(falxEdgeMesh);
    registerSpecialMesh('men_falx_cerebri', falxEdgeMesh);
  }

  // 2. Tentorium Cerebelli (translucent pitched roof over Posterior Fossa + clear Tentorial Notch rim)
  {
    const tentMat = cloneMatForId(duraFoldMat);
    const notchRimMat = cloneMatForId(duraEdgeMat);
    const outerSide = (side: number): [number, number, number][] => [
      [side * 0.12, 0.11, 0.14],
      [side * 0.26, 0.05, -0.02],
      [side * 0.36, 0.01, -0.14],
      [side * 0.48, -0.03, -0.48],
      [side * 0.34, -0.02, -0.69],
      [0, -0.02, -0.77],
    ];
    const innerSide = (side: number): [number, number, number][] => [
      [side * 0.11, 0.13, 0.25],
      [side * 0.13, 0.19, 0.06],
      [side * 0.11, 0.25, -0.10],
      [0, 0.29, -0.18],
      [0, 0.14, -0.49],
      [0, -0.02, -0.77],
    ];

    for (const side of [-1, 1]) {
      const outer = outerSide(side);
      const inner = innerSide(side);
      const positions: number[] = [];
      const indices: number[] = [];
      for (let i = 0; i < outer.length; i++) {
        positions.push(...outer[i], ...inner[i]);
      }
      for (let i = 0; i < outer.length - 1; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const tentGeo = new THREE.BufferGeometry();
      tentGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      tentGeo.setIndex(indices);
      tentGeo.computeVertexNormals();
      disposableGeometries.push(tentGeo);

      const tentMesh = new THREE.Mesh(tentGeo, tentMat);
      tentMesh.userData = { anatomyId: 'men_tentorium', type: 'meninges' };
      meningesGroup.add(tentMesh);
      registerSpecialMesh('men_tentorium', tentMesh);

      // Free U-shaped Tentorial Notch (Incisura) border framing midbrain
      const notchCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.11, 0.13, 0.25),
        new THREE.Vector3(side * 0.13, 0.19, 0.06),
        new THREE.Vector3(side * 0.11, 0.25, -0.10),
        new THREE.Vector3(0, 0.29, -0.18),
      ]);
      const notchGeo = new THREE.TubeGeometry(notchCurve, 14, 0.007, 6, false);
      disposableGeometries.push(notchGeo);
      const notchMesh = new THREE.Mesh(notchGeo, notchRimMat);
      notchMesh.userData = { anatomyId: 'men_tentorium', type: 'meninges' };
      meningesGroup.add(notchMesh);
      registerSpecialMesh('men_tentorium', notchMesh);
    }
  }

  // 3. Diaphragma Sellae (over Sella floor at y ~ 0.125) & Falx Cerebelli
  {
    const diagGeo = new THREE.RingGeometry(0.028, 0.095, 24);
    diagGeo.rotateX(-Math.PI / 2);
    diagGeo.translate(0.0, 0.125, 0.23);
    disposableGeometries.push(diagGeo);
    const diagMat = cloneMatForId(duraFoldMat);
    diagMat.opacity = 0.62;
    const diagMesh = new THREE.Mesh(diagGeo, diagMat);
    diagMesh.userData = { anatomyId: 'men_falx_cerebelli_diaphragma', type: 'meninges' };
    meningesGroup.add(diagMesh);
    registerSpecialMesh('men_falx_cerebelli_diaphragma', diagMesh);

    const falxCShape = new THREE.Shape();
    falxCShape.moveTo(-0.77, -0.02);
    falxCShape.lineTo(-0.56, -0.28);
    falxCShape.lineTo(-0.60, -0.06);
    falxCShape.closePath();
    const falxCGeo = new THREE.ExtrudeGeometry(falxCShape, { depth: 0.01, bevelEnabled: false });
    falxCGeo.translate(0, 0, -0.005);
    falxCGeo.rotateY(-Math.PI / 2);
    disposableGeometries.push(falxCGeo);
    const falxCMesh = new THREE.Mesh(falxCGeo, diagMat);
    falxCMesh.userData = { anatomyId: 'men_falx_cerebelli_diaphragma', type: 'meninges' };
    meningesGroup.add(falxCMesh);
    registerSpecialMesh('men_falx_cerebelli_diaphragma', falxCMesh);
  }

  // 4. Periosteal Dura Layer & Middle Meningeal Artery branching arborization (ant & post divisions)
  {
    const duraPatchMat = cloneMatForId(duraFoldMat);
    duraPatchMat.opacity = 0.24;
    const duraLinerGeo = new THREE.SphereGeometry(0.57, 22, 14, 0, Math.PI, Math.PI * 0.49, Math.PI * 0.24);
    duraLinerGeo.scale(1.02, 0.92, 1.18);
    disposableGeometries.push(duraLinerGeo);
    const duraLinerMesh = new THREE.Mesh(duraLinerGeo, duraPatchMat);
    duraLinerMesh.position.set(0, 0.14, 0.0);
    duraLinerMesh.userData = { anatomyId: 'men_dura_spaces', type: 'meninges' };
    meningesGroup.add(duraLinerMesh);
    registerSpecialMesh('men_dura_spaces', duraLinerMesh);

    const mmaMatInst = cloneMatForId(mmaMat);
    for (const side of [-1, 1]) {
      // Anterior division climbing from Foramen Spinosum up toward Pterion
      const mmaAntCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.28, -0.04, 0.11),
        new THREE.Vector3(side * 0.43, 0.02, 0.20),
        new THREE.Vector3(side * 0.51, 0.14, 0.27),
        new THREE.Vector3(side * 0.45, 0.36, 0.25),
      ]);
      const mmaAntGeo = new THREE.TubeGeometry(mmaAntCurve, 18, 0.011, 8, false);
      disposableGeometries.push(mmaAntGeo);
      const mmaAntMesh = new THREE.Mesh(mmaAntGeo, mmaMatInst);
      mmaAntMesh.userData = { anatomyId: 'men_dura_spaces', type: 'meninges' };
      meningesGroup.add(mmaAntMesh);
      registerSpecialMesh('men_dura_spaces', mmaAntMesh);

      // Posterior parietal division curving back along inner squamous temporal
      const mmaPostCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.43, 0.02, 0.20),
        new THREE.Vector3(side * 0.52, 0.08, -0.02),
        new THREE.Vector3(side * 0.52, 0.22, -0.26),
      ]);
      const mmaPostGeo = new THREE.TubeGeometry(mmaPostCurve, 14, 0.0085, 7, false);
      disposableGeometries.push(mmaPostGeo);
      const mmaPostMesh = new THREE.Mesh(mmaPostGeo, mmaMatInst);
      mmaPostMesh.userData = { anatomyId: 'men_dura_spaces', type: 'meninges' };
      meningesGroup.add(mmaPostMesh);
      registerSpecialMesh('men_dura_spaces', mmaPostMesh);
    }
  }

  // 5. Arachnoid Granulations (Pacchionian bodies alongside SSS) & Pia Mater cortical vessels
  {
    const arachMatInst = cloneMatForId(arachnoidMat);
    const granGeo = new THREE.SphereGeometry(0.026, 12, 10);
    disposableGeometries.push(granGeo);
    const granCoords: [number, number, number][] = [
      [0.065, 0.90, 0.26],
      [-0.065, 0.92, 0.18],
      [0.068, 0.99, 0.02],
      [-0.068, 0.99, -0.06],
      [0.068, 0.95, -0.24],
      [-0.065, 0.90, -0.36],
      [0.062, 0.84, 0.38],
    ];
    for (const [gx, gy, gz] of granCoords) {
      const gm = new THREE.Mesh(granGeo, arachMatInst);
      gm.position.set(gx, gy, gz);
      gm.scale.set(1.15, 0.85, 1.35);
      gm.userData = { anatomyId: 'men_arachnoid', type: 'meninges' };
      meningesGroup.add(gm);
      registerSpecialMesh('men_arachnoid', gm);
    }

    const piaMatInst = cloneMatForId(arachnoidMat);
    piaMatInst.color.setHex(0x38bdf8);
    piaMatInst.emissive.setHex(0x0369a1);
    const piaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.16, 0.13, 0.48),
      new THREE.Vector3(0.24, 0.15, 0.30),
      new THREE.Vector3(0.22, 0.15, 0.10),
    ]);
    const piaGeo = new THREE.TubeGeometry(piaCurve, 16, 0.017, 8, false);
    disposableGeometries.push(piaGeo);
    const piaMesh = new THREE.Mesh(piaGeo, piaMatInst);
    piaMesh.userData = { anatomyId: 'men_pia', type: 'meninges' };
    meningesGroup.add(piaMesh);
    registerSpecialMesh('men_pia', piaMesh);
  }

  // 6. Dural Venous Sinuses (Luminous high-contrast venous channels seated cleanly on inner tables)
  function addSinusTube(
    anatomyId: string,
    points: THREE.Vector3[],
    radius: number,
    mat: THREE.Material,
    targetGroup: THREE.Group = sinusesGroup
  ) {
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, 26, radius, 12, false);
    disposableGeometries.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { anatomyId, type: 'sinus' };
    targetGroup.add(mesh);
    registerSpecialMesh(anatomyId, mesh);
    return mesh;
  }

  // Superior Sagittal Sinus + Lateral Venous Lacunae & Bridging Veins
  {
    const sssMat = cloneMatForId(sinusMat);
    addSinusTube(
      'sinus_sss',
      [
        new THREE.Vector3(0, 0.12, 0.64),
        new THREE.Vector3(0, 0.45, 0.72),
        new THREE.Vector3(0, 0.80, 0.48),
        new THREE.Vector3(0, 1.03, 0.0),
        new THREE.Vector3(0, 0.91, -0.52),
        new THREE.Vector3(0, 0.54, -0.81),
        new THREE.Vector3(0, -0.02, -0.77),
      ],
      0.034,
      sssMat
    );

    // Bilateral superior cerebral bridging veins emptying obliquely into SSS
    for (const side of [-1, 1]) {
      addSinusTube(
        'sinus_sss',
        [
          new THREE.Vector3(side * 0.24, 0.76, 0.22),
          new THREE.Vector3(side * 0.10, 0.91, 0.16),
          new THREE.Vector3(0, 0.98, 0.14),
        ],
        0.011,
        sssMat
      );
      addSinusTube(
        'sinus_sss',
        [
          new THREE.Vector3(side * 0.26, 0.72, -0.24),
          new THREE.Vector3(side * 0.11, 0.88, -0.28),
          new THREE.Vector3(0, 0.96, -0.30),
        ],
        0.011,
        sssMat
      );
    }
  }

  // Inferior Sagittal Sinus, Great Cerebral Vein of Galen & Straight Sinus
  {
    const issMat = cloneMatForId(sinusMat);
    issMat.color.setHex(0x60a5fa);
    addSinusTube(
      'sinus_iss_straight',
      [
        new THREE.Vector3(0, 0.23, 0.46),
        new THREE.Vector3(0, 0.34, 0.14),
        new THREE.Vector3(0, 0.29, -0.18),
      ],
      0.017,
      issMat
    );
    // Great Cerebral Vein of Galen curving beneath splenium into Straight Sinus
    addSinusTube(
      'sinus_iss_straight',
      [
        new THREE.Vector3(0, 0.19, -0.02),
        new THREE.Vector3(0, 0.22, -0.11),
        new THREE.Vector3(0, 0.29, -0.18),
      ],
      0.019,
      issMat
    );
    // Straight Sinus along Falx-Tentorium junction
    addSinusTube(
      'sinus_iss_straight',
      [
        new THREE.Vector3(0, 0.29, -0.18),
        new THREE.Vector3(0, 0.14, -0.49),
        new THREE.Vector3(0, -0.02, -0.77),
      ],
      0.027,
      issMat
    );
  }

  // Confluence of Sinuses (Torcular Herophili) & Occipital Sinus
  {
    const confMat = cloneMatForId(sinusMat);
    const confGeo = new THREE.SphereGeometry(0.055, 18, 14);
    disposableGeometries.push(confGeo);
    const confMesh = new THREE.Mesh(confGeo, confMat);
    confMesh.position.set(0, -0.02, -0.77);
    confMesh.scale.set(1.35, 1.05, 0.95);
    confMesh.userData = { anatomyId: 'sinus_confluence', type: 'sinus' };
    sinusesGroup.add(confMesh);
    registerSpecialMesh('sinus_confluence', confMesh);

    // Occipital Sinus descending along Falx Cerebelli to marginal/foramen magnum
    addSinusTube(
      'sinus_confluence',
      [
        new THREE.Vector3(0, -0.03, -0.77),
        new THREE.Vector3(0, -0.16, -0.68),
        new THREE.Vector3(0, -0.28, -0.58),
      ],
      0.015,
      confMat
    );
  }

  // Transverse & Sigmoid Sinuses + Cavernous Sinus (with ICA, CNs & Sphenoparietal) + Petrosal Sinuses
  const transMat = cloneMatForId(sinusMat);
  const cavMat = cloneMatForId(cavernousWallMat);
  const petMat = cloneMatForId(sinusMat);
  petMat.color.setHex(0x60a5fa);
  const icaMat = cloneMatForId(mmaMat);
  const nerveMat = cloneMatForId(nerveFilamentMat);

  for (const side of [-1, 1]) {
    // Transverse -> Sigmoid Sinus seated cleanly inside occipital/mastoid sulci down to Jugular Foramen
    addSinusTube(
      'sinus_transverse_sigmoid',
      [
        new THREE.Vector3(0, -0.02, -0.77),
        new THREE.Vector3(side * 0.27, -0.01, -0.71),
        new THREE.Vector3(side * 0.47, -0.03, -0.49),
        new THREE.Vector3(side * 0.44, -0.12, -0.35),
        new THREE.Vector3(side * 0.23, -0.23, -0.19),
      ],
      0.03,
      transMat
    );

    // Cavernous Sinus flanking Sella Turcica at true sella elevation (y = 0.115)
    const cavGeo = new THREE.CapsuleGeometry(0.044, 0.13, 10, 16);
    cavGeo.rotateX(Math.PI / 2);
    disposableGeometries.push(cavGeo);
    const cavMesh = new THREE.Mesh(cavGeo, cavMat);
    cavMesh.position.set(side * 0.145, 0.115, 0.235);
    cavMesh.userData = { anatomyId: 'sinus_cavernous', type: 'sinus' };
    sinusesGroup.add(cavMesh);
    registerSpecialMesh('sinus_cavernous', cavMesh);

    // Sphenoparietal Sinus draining along posterior edge of Lesser Wing of Sphenoid -> Cavernous Sinus
    addSinusTube(
      'sinus_cavernous',
      [
        new THREE.Vector3(side * 0.42, 0.11, 0.31),
        new THREE.Vector3(side * 0.29, 0.125, 0.37),
        new THREE.Vector3(side * 0.16, 0.115, 0.28),
      ],
      0.015,
      transMat
    );

    // Internal Carotid Artery Siphon INSIDE Cavernous Sinus lumen
    const icaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.145, -0.03, 0.14),
      new THREE.Vector3(side * 0.132, 0.11, 0.20),
      new THREE.Vector3(side * 0.132, 0.13, 0.28),
      new THREE.Vector3(side * 0.125, 0.19, 0.24),
    ]);
    const icaGeo = new THREE.TubeGeometry(icaCurve, 16, 0.013, 8, false);
    disposableGeometries.push(icaGeo);
    const icaMesh = new THREE.Mesh(icaGeo, icaMat);
    icaMesh.userData = { anatomyId: 'sinus_cavernous', type: 'sinus' };
    sinusesGroup.add(icaMesh);
    registerSpecialMesh('sinus_cavernous', icaMesh);

    // CN VI (Abducens inside lumen lateral to ICA) + Lateral wall CN III/IV/V1/V2 -> SOF
    const cn6Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.15, 0.105, 0.14),
      new THREE.Vector3(side * 0.155, 0.11, 0.24),
      new THREE.Vector3(side * 0.21, 0.10, 0.40),
    ]);
    const cn6Geo = new THREE.TubeGeometry(cn6Curve, 12, 0.0065, 6, false);
    disposableGeometries.push(cn6Geo);
    const cn6Mesh = new THREE.Mesh(cn6Geo, nerveMat);
    cn6Mesh.userData = { anatomyId: 'sinus_cavernous', type: 'sinus' };
    sinusesGroup.add(cn6Mesh);
    registerSpecialMesh('sinus_cavernous', cn6Mesh);

    const cnLatCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.185, 0.125, 0.15),
      new THREE.Vector3(side * 0.188, 0.128, 0.25),
      new THREE.Vector3(side * 0.22, 0.11, 0.40),
    ]);
    const cnLatGeo = new THREE.TubeGeometry(cnLatCurve, 12, 0.006, 6, false);
    disposableGeometries.push(cnLatGeo);
    const cnLatMesh = new THREE.Mesh(cnLatGeo, nerveMat);
    cnLatMesh.userData = { anatomyId: 'sinus_cavernous', type: 'sinus' };
    sinusesGroup.add(cnLatMesh);
    registerSpecialMesh('sinus_cavernous', cnLatMesh);

    // Superior Petrosal Sinus riding cleanly along the top crest of the petrous ridge
    addSinusTube(
      'sinus_petrosal',
      [
        new THREE.Vector3(side * 0.16, 0.11, 0.18),
        new THREE.Vector3(side * 0.33, 0.03, -0.08),
        new THREE.Vector3(side * 0.47, -0.025, -0.47),
      ],
      0.019,
      petMat
    );
    // Inferior Petrosal Sinus descending cleanly along dorsal petroclival fissure to Jugular Foramen
    addSinusTube(
      'sinus_petrosal',
      [
        new THREE.Vector3(side * 0.13, 0.08, 0.17),
        new THREE.Vector3(side * 0.17, -0.05, -0.03),
        new THREE.Vector3(side * 0.23, -0.20, -0.18),
      ],
      0.017,
      petMat
    );
  }

  // Anterior & Posterior Intercavernous Sinuses ringing Diaphragma Sellae
  addSinusTube(
    'sinus_cavernous',
    [
      new THREE.Vector3(-0.14, 0.118, 0.295),
      new THREE.Vector3(0, 0.122, 0.305),
      new THREE.Vector3(0.14, 0.118, 0.295),
    ],
    0.015,
    transMat
  );
  addSinusTube(
    'sinus_cavernous',
    [
      new THREE.Vector3(-0.14, 0.11, 0.165),
      new THREE.Vector3(0, 0.115, 0.155),
      new THREE.Vector3(0.14, 0.11, 0.165),
    ],
    0.014,
    transMat
  );

  // =========================================================================
  // CONTOURED 3D CERVICAL TRIANGLE OVERLAYS (HUGGING MEASURED NECK MUSCLES)
  // =========================================================================
  const TRIANGLE_POLYGONS: {
    id: string;
    color: string;
    corners: [
      [number, number, number],
      [number, number, number],
      [number, number, number]
    ];
    mids: [
      [number, number, number],
      [number, number, number],
      [number, number, number]
    ];
    center: [number, number, number];
  }[] = [
    {
      id: 'tri_submandibular',
      color: '#F59E0B',
      corners: [
        [0.12, -0.80, 0.72],
        [0.45, -0.68, 0.22],
        [0.21, -0.92, 0.26],
      ],
      mids: [
        [0.32, -0.73, 0.52],
        [0.35, -0.82, 0.25],
        [0.18, -0.88, 0.51],
      ],
      center: [0.28, -0.81, 0.43],
    },
    {
      id: 'tri_submental',
      color: '#FBBF24',
      corners: [
        [0.0, -0.82, 0.83],
        [-0.15, -0.96, 0.40],
        [0.15, -0.96, 0.40],
      ],
      mids: [
        [-0.08, -0.91, 0.64],
        [0.0, -0.97, 0.43],
        [0.08, -0.91, 0.64],
      ],
      center: [0.0, -0.92, 0.58],
    },
    {
      id: 'tri_carotid',
      color: '#F59E0B',
      corners: [
        [0.21, -0.91, 0.28],
        [0.47, -0.64, 0.04],
        [0.33, -1.32, 0.28],
      ],
      mids: [
        [0.36, -0.78, 0.19],
        [0.42, -0.98, 0.20],
        [0.27, -1.12, 0.31],
      ],
      center: [0.36, -0.96, 0.25],
    },
    {
      id: 'tri_muscular',
      color: '#FB923C',
      corners: [
        [0.03, -0.95, 0.43],
        [0.31, -1.33, 0.28],
        [0.06, -1.94, 0.53],
      ],
      mids: [
        [0.19, -1.14, 0.39],
        [0.22, -1.66, 0.44],
        [0.04, -1.46, 0.53],
      ],
      center: [0.16, -1.42, 0.47],
    },
    {
      id: 'tri_posterior',
      color: '#22D3EE',
      corners: [
        [0.50, -0.52, -0.14],
        [0.50, -1.78, 0.31],
        [0.84, -1.66, -0.22],
      ],
      mids: [
        [0.46, -1.14, 0.06],
        [0.70, -1.74, 0.05],
        [0.54, -1.16, -0.27],
      ],
      center: [0.57, -1.24, -0.04],
    },
    {
      id: 'tri_suboccipital',
      color: '#34D399',
      corners: [
        [0.37, -0.35, -0.49],
        [0.43, -0.53, -0.17],
        [0.05, -0.79, -0.50],
      ],
      mids: [
        [0.43, -0.44, -0.34],
        [0.25, -0.68, -0.37],
        [0.21, -0.56, -0.53],
      ],
      center: [0.29, -0.56, -0.42],
    },
    {
      id: 'tri_interscalene',
      color: '#A78BFA',
      corners: [
        [0.30, -1.06, -0.02],
        [0.47, -1.75, 0.11],
        [0.55, -1.69, -0.11],
      ],
      mids: [
        [0.41, -1.40, 0.07],
        [0.52, -1.72, 0.01],
        [0.45, -1.36, -0.08],
      ],
      center: [0.47, -1.49, 0.0],
    },
  ];

  trianglesGroup.renderOrder = 3;

  for (const tri of TRIANGLE_POLYGONS) {
    // 7-vertex contoured fan (3 corners, 3 curved mid-edges, 1 raised center) so the triangle wraps cleanly
    const [c0, c1, c2] = tri.corners;
    const [m01, m12, m20] = tri.mids;
    const ctr = tri.center;
    const flat = new Float32Array([
      ...ctr, // 0
      ...c0,  // 1
      ...m01, // 2
      ...c1,  // 3
      ...m12, // 4
      ...c2,  // 5
      ...m20, // 6
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(flat, 3));
    geo.setIndex([
      0, 1, 2,
      0, 2, 3,
      0, 3, 4,
      0, 4, 5,
      0, 5, 6,
      0, 6, 1,
    ]);
    geo.computeVertexNormals();
    disposableGeometries.push(geo);

    const fillMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(tri.color),
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    const borderMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(tri.color),
      emissive: new THREE.Color(tri.color),
      emissiveIntensity: 0.78,
      roughness: 0.18,
      metalness: 0.12,
    });
    disposableMaterials.push(fillMat, borderMat);

    const fillMesh = new THREE.Mesh(geo, fillMat);
    fillMesh.renderOrder = 3;
    fillMesh.userData = { anatomyId: tri.id, type: 'triangle' };

    const perimeterCurve = new THREE.CatmullRomCurve3(
      [c0, m01, c1, m12, c2, m20].map((p) => new THREE.Vector3(...p)),
      true,
      'catmullrom',
      0.35
    );
    const borderGeo = new THREE.TubeGeometry(perimeterCurve, 48, 0.0062, 8, true);
    disposableGeometries.push(borderGeo);
    const borderMesh = new THREE.Mesh(borderGeo, borderMat);
    borderMesh.renderOrder = 4;
    borderMesh.userData = { anatomyId: tri.id, type: 'triangle' };

    trianglesGroup.add(fillMesh);
    trianglesGroup.add(borderMesh);
    registerSpecialMesh(tri.id, fillMesh);
    registerSpecialMesh(tri.id, borderMesh);
    triangleMeshEntries.push({ id: tri.id, fillMesh, borderMesh, borderMat });
  }

  // =========================================================================
  // HIGH-CONTRAST SURGICAL 3D ANATOMICAL PIN MARKER
  // =========================================================================
  const highlightPin = new THREE.Group();
  highlightPin.visible = false;
  const pinStemMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.75,
    roughness: 0.18,
    metalness: 0.65,
  });
  const pinHeadMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.05,
    roughness: 0.12,
    metalness: 0.3,
  });
  const pinRingMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });
  const pinTipDotMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
  });
  disposableMaterials.push(pinStemMat, pinHeadMat, pinRingMat, pinTipDotMat);

  const stemGeo = new THREE.CylinderGeometry(0.011, 0.004, 0.28, 12);
  stemGeo.translate(0, 0.14, 0);
  const headGeo = new THREE.SphereGeometry(0.048, 18, 16);
  headGeo.translate(0, 0.295, 0);
  const tipGeo = new THREE.SphereGeometry(0.016, 12, 10);
  tipGeo.translate(0, 0.005, 0);
  const ringGeo = new THREE.RingGeometry(0.028, 0.058, 28);
  ringGeo.rotateX(-Math.PI / 2);
  ringGeo.translate(0, 0.004, 0);
  disposableGeometries.push(stemGeo, headGeo, tipGeo, ringGeo);

  highlightPin.add(new THREE.Mesh(stemGeo, pinStemMat));
  highlightPin.add(new THREE.Mesh(headGeo, pinHeadMat));
  highlightPin.add(new THREE.Mesh(tipGeo, pinTipDotMat));
  highlightPin.add(new THREE.Mesh(ringGeo, pinRingMat));
  root.add(highlightPin);

  // Contact shadow grounding plane
  const shadowPlaneGeo = new THREE.PlaneGeometry(3.8, 3.8);
  const shadowPlaneMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.5,
  });
  disposableGeometries.push(shadowPlaneGeo);
  disposableMaterials.push(shadowPlaneMat);
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -2.52, 0);
  root.add(shadowPlane);

  // =========================================================================
  // INTERACTIVE RIG CONTROLS
  // =========================================================================
  let currentMode: RenderMaterialMode = 'ivory';

  function applyClippingPlanes() {
    bonePieces.forEach((p) => {
      const shouldClip = cutawayActive && CUTAWAY_CAP_BONES.has(p.boneId);
      const mats = boneMaterials.get(p.matKey);
      if (!mats) return;
      const planes = shouldClip ? [calvariaClipPlane] : null;
      mats.ivoryMaterial.clippingPlanes = planes;
      mats.coloredMaterial.clippingPlanes = planes;
      mats.xrayMaterial.clippingPlanes = planes;
      mats.ivoryMaterial.needsUpdate = true;
      mats.coloredMaterial.needsUpdate = true;
      mats.xrayMaterial.needsUpdate = true;
    });
  }

  function setMaterialMode(mode: RenderMaterialMode) {
    currentMode = mode;
    bonePieces.forEach((p) => {
      const mats = boneMaterials.get(p.matKey);
      if (!mats) return;
      p.mesh.material =
        mode === 'ivory'
          ? mats.ivoryMaterial
          : mode === 'colored'
          ? mats.coloredMaterial
          : mats.xrayMaterial;
    });
  }

  function setSelectedId(id: string | null, hoveredId: string | null) {
    boneMaterials.forEach((mats, matKey) => {
      const effectiveBoneId =
        matKey === '__cartilage_disc' || matKey === '__thorax_clavicle'
          ? 'bone_cervical_atlas'
          : matKey;
      const isSelected = effectiveBoneId === id;
      const isHovered = effectiveBoneId === hoveredId && !isSelected;
      [mats.ivoryMaterial, mats.coloredMaterial, mats.xrayMaterial].forEach((mat) => {
        if (isSelected) {
          mat.emissive.setHex(0xb45309);
          mat.emissiveIntensity = currentMode === 'xray' ? 0.85 : 0.35;
        } else if (isHovered) {
          mat.emissive.setHex(0x0284c7);
          mat.emissiveIntensity = 0.24;
        } else {
          mat.emissive.setHex(mat.userData.baseEmissive ?? 0x000000);
          mat.emissiveIntensity = mat.userData.baseEmissiveIntensity ?? 0;
        }
      });
    });

    muscleMeshes.forEach((meshes, mId) => {
      const isSelected = mId === id;
      const isHovered = mId === hoveredId && !isSelected;
      meshes.forEach((m) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (isSelected) {
          mat.emissive.setHex(0xd97706);
          mat.emissiveIntensity = 0.44;
        } else if (isHovered) {
          mat.emissive.setHex(0x38bdf8);
          mat.emissiveIntensity = 0.22;
        } else {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
      });
    });

    specialMeshes.forEach((meshes, sId) => {
      const isSelected = sId === id;
      const isHovered = sId === hoveredId && !isSelected;
      meshes.forEach((m) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        if ('emissive' in mat && mat.emissive) {
          if (isSelected) {
            mat.emissive.setHex(0xf59e0b);
            mat.emissiveIntensity = 0.65;
          } else if (isHovered) {
            mat.emissive.setHex(0x38bdf8);
            mat.emissiveIntensity = 0.45;
          } else {
            mat.emissive.setHex(mat.userData.baseEmissive ?? 0x000000);
            mat.emissiveIntensity = mat.userData.baseEmissiveIntensity ?? 0;
          }
        }
      });
    });
  }

  function setExplodeAmount(t: number) {
    const clamped = THREE.MathUtils.clamp(t, 0, 1);
    bonePieces.forEach((p) => {
      p.group.position.copy(p.basePosition).addScaledVector(p.explodeDir, clamped * 0.72);
    });
  }

  function setJawOpenAmount(t: number) {
    const clamped = THREE.MathUtils.clamp(t, 0, 1);
    mandiblePivot.rotation.x = clamped * 0.48;
    mandiblePivot.position.set(
      TMJ_HINGE.x,
      TMJ_HINGE.y - clamped * 0.04,
      TMJ_HINGE.z + clamped * 0.07
    );
  }

  function setCalvariaCutaway(cut: boolean) {
    if (cutawayActive === cut) return;
    cutawayActive = cut;
    applyClippingPlanes();
    vaultGhostGroup.visible = cutawayActive && meningesActive;
  }

  function setHideMandible(hide: boolean) {
    mandiblePivot.visible = !hide;
  }

  function setHideSpine(hide: boolean) {
    hideSpineActive = hide;
    bonePieces.forEach((p) => {
      if (p.boneId === 'bone_cervical_atlas' || p.boneId === 'bone_hyoid') {
        p.group.visible = !hide;
      }
    });
    shadowPlane.visible = !hide;
  }

  function setMuscleVisibility(opts: { scalp: boolean; mastication: boolean; neck: boolean }) {
    muscleGroups.scalp.visible = opts.scalp;
    muscleGroups.mastication.visible = opts.mastication;
    muscleGroups.neck.visible = opts.neck && !hideSpineActive;
  }

  function setMeningesVisibility(visible: boolean) {
    meningesActive = visible;
    meningesGroup.visible = visible;
    sinusesGroup.visible = visible;
    vaultGhostGroup.visible = cutawayActive && meningesActive;
  }

  function setTrianglesVisibility(
    visible: boolean,
    activeTriangleId?: string | null,
    focusStructureId?: string | null
  ) {
    const anyTrianglesShown = visible || Boolean(activeTriangleId);
    trianglesGroup.visible = anyTrianglesShown;

    triangleMeshEntries.forEach((entry) => {
      const showAll = visible;
      const isTarget = activeTriangleId === entry.id;
      const shouldShow = showAll || isTarget;
      entry.fillMesh.visible = shouldShow;
      entry.borderMesh.visible = shouldShow;
      const fillMat = entry.fillMesh.material as THREE.MeshBasicMaterial;
      fillMat.opacity = isTarget ? 0.25 : 0.14;
      entry.borderMat.emissiveIntensity = isTarget ? 1.15 : 0.78;
      entry.borderMat.userData.baseEmissiveIntensity = entry.borderMat.emissiveIntensity;
    });

    // Reflect superficial covering muscles automatically so deep triangles & deep neck muscles show clearly
    const deepPosterior =
      activeTriangleId === 'tri_suboccipital' ||
      focusStructureId === 'muscle_rectus_capitis_post_major' ||
      focusStructureId === 'muscle_rectus_capitis_post_minor' ||
      focusStructureId === 'muscle_obliquus_capitis_superior' ||
      focusStructureId === 'muscle_obliquus_capitis_inferior';
    const midPosterior =
      focusStructureId === 'muscle_semispinalis' ||
      focusStructureId === 'muscle_splenius_cervicis' ||
      focusStructureId === 'muscle_splenius_capitis';
    const deepScalene =
      activeTriangleId === 'tri_interscalene' ||
      focusStructureId === 'muscle_scalenus_anterior' ||
      focusStructureId === 'muscle_scalenus_medius' ||
      focusStructureId === 'muscle_scalenus_posterior';
    const deepStrap =
      focusStructureId === 'muscle_sternothyroid' || focusStructureId === 'muscle_thyrohyoid';
    const prevertebral =
      focusStructureId === 'muscle_longus_capitis' ||
      focusStructureId === 'muscle_longus_colli' ||
      focusStructureId === 'muscle_rectus_capitis_anterior' ||
      focusStructureId === 'muscle_rectus_capitis_lateralis';

    muscleMeshes.forEach((meshes, anatomyId) => {
      meshes.forEach((m) => {
        const nodeName = String(m.userData?.nodeName || '');
        const mat = m.material as THREE.MeshPhysicalMaterial;
        let ghostOpacity: number | null = null;

        if (anatomyId === focusStructureId) {
          ghostOpacity = null;
        } else if (anyTrianglesShown && nodeName === 'platysma') {
          ghostOpacity = 0.14;
        } else if (
          deepPosterior &&
          (nodeName === 'trapezius' ||
            nodeName === 'semispinalis' ||
            nodeName === 'splenius-capitis' ||
            nodeName === 'splenius-cervicis')
        ) {
          ghostOpacity = 0.14;
        } else if (
          midPosterior &&
          (nodeName === 'trapezius' ||
            (focusStructureId === 'muscle_semispinalis' && nodeName === 'splenius-capitis'))
        ) {
          ghostOpacity = 0.15;
        } else if (
          deepScalene &&
          (nodeName === 'sternocleidomastoid' || nodeName === 'trapezius' || nodeName === 'omohyoid')
        ) {
          ghostOpacity = 0.16;
        } else if (
          deepStrap &&
          (nodeName === 'sternohyoid' || nodeName === 'sternocleidomastoid' || nodeName === 'platysma')
        ) {
          ghostOpacity = 0.16;
        } else if (
          prevertebral &&
          (nodeName === 'sternocleidomastoid' ||
            nodeName === 'trapezius' ||
            nodeName === 'sternohyoid' ||
            nodeName === 'omohyoid' ||
            nodeName === 'sternothyroid' ||
            nodeName === 'thyrohyoid' ||
            nodeName === 'digastric' ||
            nodeName === 'stylohyoid')
        ) {
          ghostOpacity = 0.12;
        }

        if (ghostOpacity !== null) {
          mat.transparent = true;
          mat.opacity = ghostOpacity;
          mat.depthWrite = false;
        } else {
          mat.transparent = false;
          mat.opacity = 1.0;
          mat.depthWrite = true;
        }
        mat.needsUpdate = true;
      });
    });
  }

  const _tmpQuat = new THREE.Quaternion();

  function transformPinPoint(
    pos: THREE.Vector3,
    outPos: THREE.Vector3,
    boneId?: string | null,
    normal?: THREE.Vector3 | null,
    outNormal?: THREE.Vector3 | null
  ) {
    outPos.copy(pos);
    const piece = boneId ? bonePieces.find((p) => p.boneId === boneId) : undefined;
    if (piece) {
      outPos.add(piece.group.position);
    }
    if (outNormal) {
      if (normal) outNormal.copy(normal).normalize();
      else outNormal.copy(pos).normalize();
      if (outNormal.lengthSq() < 0.001) outNormal.set(0, 1, 0);
    }
    if (boneId === 'bone_mandible') {
      mandiblePivot.updateMatrix();
      outPos.sub(TMJ_HINGE).applyMatrix4(mandiblePivot.matrix);
      if (outNormal) {
        _tmpQuat.setFromEuler(mandiblePivot.rotation);
        outNormal.applyQuaternion(_tmpQuat).normalize();
      }
    }
  }

  function setActivePinPosition(
    pos: THREE.Vector3 | null,
    normal?: THREE.Vector3 | null,
    boneId?: string | null
  ) {
    if (!pos) {
      highlightPin.visible = false;
      return;
    }
    highlightPin.visible = true;
    const transformedNormal = new THREE.Vector3();
    transformPinPoint(pos, highlightPin.position, boneId, normal, transformedNormal);
    highlightPin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), transformedNormal);
  }

  function dispose() {
    disposableGeometries.forEach((g) => g.dispose());
    disposableMaterials.forEach((m) => m.dispose());
  }

  return {
    root,
    mandiblePivot,
    highlightPin,
    bonePieces,
    boneMaterials,
    muscleGroups,
    meningesGroup,
    sinusesGroup,
    trianglesGroup,
    muscleMeshes,
    interactiveMeshes,
    setMaterialMode,
    setSelectedId,
    setExplodeAmount,
    setJawOpenAmount,
    setCalvariaCutaway,
    setHideMandible,
    setHideSpine,
    setMuscleVisibility,
    setMeningesVisibility,
    setTrianglesVisibility,
    setActivePinPosition,
    transformPinPoint,
    dispose,
  };
}
