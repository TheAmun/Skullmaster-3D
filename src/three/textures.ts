import * as THREE from 'three';

export interface ProceduralTextures {
  boneColor: THREE.CanvasTexture;
  boneBump: THREE.CanvasTexture;
  boneRoughness: THREE.CanvasTexture;
  muscleColor: THREE.CanvasTexture;
  muscleBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextures {
  const rand = seededRandom(4207);

  // 1. Cortical Bone Albedo, Bump, and Roughness Maps (512x512)
  const boneCanvas = document.createElement('canvas');
  boneCanvas.width = 512;
  boneCanvas.height = 512;
  const bCtx = boneCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bmCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;

  // Natural museum osteology ivory base (warm parchment, never bleached white)
  bCtx.fillStyle = '#E4DAC3';
  bCtx.fillRect(0, 0, 512, 512);

  bmCtx.fillStyle = '#868686';
  bmCtx.fillRect(0, 0, 512, 512);

  // Mid-high cortical bone roughness (0.58 - 0.85)
  rCtx.fillStyle = '#B0B0B0';
  rCtx.fillRect(0, 0, 512, 512);

  // Organic cortical density & mineral mottling
  for (let i = 0; i < 480; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 10 + rand() * 44;
    const shade = rand();
    const grad = bCtx.createRadialGradient(x, y, 0, x, y, r);
    if (shade > 0.45) {
      grad.addColorStop(0, 'rgba(176, 152, 118, 0.24)');
      grad.addColorStop(1, 'rgba(176, 152, 118, 0)');
    } else {
      grad.addColorStop(0, 'rgba(246, 239, 224, 0.22)');
      grad.addColorStop(1, 'rgba(246, 239, 224, 0)');
    }
    bCtx.fillStyle = grad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();

    const bmGrad = bmCtx.createRadialGradient(x, y, 0, x, y, r);
    const val = Math.floor(90 + rand() * 72);
    bmGrad.addColorStop(0, `rgba(${val}, ${val}, ${val}, 0.28)`);
    bmGrad.addColorStop(1, 'rgba(134, 134, 134, 0)');
    bmCtx.fillStyle = bmGrad;
    bmCtx.beginPath();
    bmCtx.arc(x, y, r, 0, Math.PI * 2);
    bmCtx.fill();

    const rGrad = rCtx.createRadialGradient(x, y, 0, x, y, r);
    const rVal = shade > 0.45 ? 210 : 145;
    rGrad.addColorStop(0, `rgba(${rVal}, ${rVal}, ${rVal}, 0.25)`);
    rGrad.addColorStop(1, 'rgba(176, 176, 176, 0)');
    rCtx.fillStyle = rGrad;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Subtle cortical lamellae / periosteal tension grain lines
  for (let i = 0; i < 240; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const len = 18 + rand() * 52;
    const ang = (rand() - 0.5) * 0.45;
    bCtx.save();
    bCtx.translate(x, y);
    bCtx.rotate(ang);
    bCtx.strokeStyle = rand() > 0.5 ? 'rgba(150, 128, 96, 0.16)' : 'rgba(248, 242, 228, 0.16)';
    bCtx.lineWidth = 0.8 + rand() * 1.1;
    bCtx.beginPath();
    bCtx.moveTo(-len * 0.5, 0);
    bCtx.lineTo(len * 0.5, 0);
    bCtx.stroke();
    bCtx.restore();

    bmCtx.save();
    bmCtx.translate(x, y);
    bmCtx.rotate(ang);
    bmCtx.strokeStyle = rand() > 0.5 ? 'rgba(72, 72, 72, 0.22)' : 'rgba(195, 195, 195, 0.20)';
    bmCtx.lineWidth = 0.9 + rand() * 1.1;
    bmCtx.beginPath();
    bmCtx.moveTo(-len * 0.5, 0);
    bmCtx.lineTo(len * 0.5, 0);
    bmCtx.stroke();
    bmCtx.restore();
  }

  // Trabecular micro-porosity & nutrient foramina speckles
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const sz = 0.7 + rand() * 1.7;
    const deep = rand() > 0.75;
    bCtx.fillStyle = deep ? 'rgba(116, 96, 70, 0.34)' : 'rgba(154, 134, 105, 0.24)';
    bCtx.fillRect(x, y, sz, sz);

    bmCtx.fillStyle = deep ? 'rgba(32, 32, 32, 0.48)' : 'rgba(65, 65, 65, 0.32)';
    bmCtx.fillRect(x, y, sz, sz);

    if (deep) {
      rCtx.fillStyle = 'rgba(235, 235, 235, 0.45)';
      rCtx.fillRect(x, y, sz * 1.2, sz * 1.2);
    }
  }

  const boneColor = new THREE.CanvasTexture(boneCanvas);
  boneColor.wrapS = THREE.RepeatWrapping;
  boneColor.wrapT = THREE.RepeatWrapping;
  boneColor.repeat.set(3.2, 3.2);
  boneColor.colorSpace = THREE.SRGBColorSpace;
  boneColor.anisotropy = maxAnisotropy;

  const boneBump = new THREE.CanvasTexture(bumpCanvas);
  boneBump.wrapS = THREE.RepeatWrapping;
  boneBump.wrapT = THREE.RepeatWrapping;
  boneBump.repeat.set(3.2, 3.2);
  boneBump.anisotropy = maxAnisotropy;

  const boneRoughness = new THREE.CanvasTexture(roughCanvas);
  boneRoughness.wrapS = THREE.RepeatWrapping;
  boneRoughness.wrapT = THREE.RepeatWrapping;
  boneRoughness.repeat.set(3.2, 3.2);
  boneRoughness.anisotropy = maxAnisotropy;

  // 2. Striated Skeletal Muscle Texture (256x256)
  const mCanvas = document.createElement('canvas');
  mCanvas.width = 256;
  mCanvas.height = 256;
  const mCtx = mCanvas.getContext('2d')!;

  const mbCanvas = document.createElement('canvas');
  mbCanvas.width = 256;
  mbCanvas.height = 256;
  const mbCtx = mbCanvas.getContext('2d')!;

  mCtx.fillStyle = '#EFE6E6';
  mCtx.fillRect(0, 0, 256, 256);
  mbCtx.fillStyle = '#808080';
  mbCtx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 3) {
    const light = rand() > 0.45;
    mCtx.fillStyle = light ? 'rgba(255, 248, 248, 0.45)' : 'rgba(165, 115, 115, 0.34)';
    mCtx.fillRect(x, 0, 1.4, 256);

    const bVal = light ? 185 : 70;
    mbCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.42)`;
    mbCtx.fillRect(x, 0, 1.4, 256);
  }

  for (let i = 0; i < 40; i++) {
    const x = rand() * 256;
    mCtx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    mCtx.fillRect(x, 0, 2.2, 256);
  }

  const apGrad = mCtx.createLinearGradient(0, 0, 0, 256);
  apGrad.addColorStop(0, 'rgba(255, 252, 248, 0.55)');
  apGrad.addColorStop(0.12, 'rgba(255, 252, 248, 0)');
  apGrad.addColorStop(0.88, 'rgba(255, 252, 248, 0)');
  apGrad.addColorStop(1, 'rgba(255, 252, 248, 0.55)');
  mCtx.fillStyle = apGrad;
  mCtx.fillRect(0, 0, 256, 256);

  const muscleColor = new THREE.CanvasTexture(mCanvas);
  muscleColor.wrapS = THREE.RepeatWrapping;
  muscleColor.wrapT = THREE.ClampToEdgeWrapping;
  muscleColor.colorSpace = THREE.SRGBColorSpace;
  muscleColor.anisotropy = maxAnisotropy;

  const muscleBump = new THREE.CanvasTexture(mbCanvas);
  muscleBump.wrapS = THREE.RepeatWrapping;
  muscleBump.wrapT = THREE.ClampToEdgeWrapping;
  muscleBump.anisotropy = maxAnisotropy;

  // 3. Soft Contact Shadow Radial Texture
  const sCanvas = document.createElement('canvas');
  sCanvas.width = 256;
  sCanvas.height = 256;
  const sCtx = sCanvas.getContext('2d')!;
  const sGrad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 124);
  sGrad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  sGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 256, 256);

  const contactShadow = new THREE.CanvasTexture(sCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    boneColor,
    boneBump,
    boneRoughness,
    muscleColor,
    muscleBump,
    contactShadow,
  };
}
