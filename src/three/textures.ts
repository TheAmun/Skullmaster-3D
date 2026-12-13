import * as THREE from 'three';

export interface ProceduralTextures {
  boneColor: THREE.CanvasTexture;
  boneBump: THREE.CanvasTexture;
  boneRoughness: THREE.CanvasTexture;
  muscleColor: THREE.CanvasTexture;
  muscleBump: THREE.CanvasTexture;
  muscleRoughness: THREE.CanvasTexture;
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

  // Natural osteology ivory base (warm parchment with subtle mineral sheen)
  bCtx.fillStyle = '#E8DFCA';
  bCtx.fillRect(0, 0, 512, 512);

  bmCtx.fillStyle = '#868686';
  bmCtx.fillRect(0, 0, 512, 512);

  // Cortical bone roughness (0.52 - 0.80)
  rCtx.fillStyle = '#A6A6A6';
  rCtx.fillRect(0, 0, 512, 512);

  // Organic cortical density & mineral mottling
  for (let i = 0; i < 480; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 10 + rand() * 42;
    const shade = rand();
    const grad = bCtx.createRadialGradient(x, y, 0, x, y, r);
    if (shade > 0.45) {
      grad.addColorStop(0, 'rgba(178, 152, 118, 0.22)');
      grad.addColorStop(1, 'rgba(178, 152, 118, 0)');
    } else {
      grad.addColorStop(0, 'rgba(250, 244, 232, 0.22)');
      grad.addColorStop(1, 'rgba(250, 244, 232, 0)');
    }
    bCtx.fillStyle = grad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();

    const bmGrad = bmCtx.createRadialGradient(x, y, 0, x, y, r);
    const val = Math.floor(92 + rand() * 72);
    bmGrad.addColorStop(0, `rgba(${val}, ${val}, ${val}, 0.28)`);
    bmGrad.addColorStop(1, 'rgba(134, 134, 134, 0)');
    bmCtx.fillStyle = bmGrad;
    bmCtx.beginPath();
    bmCtx.arc(x, y, r, 0, Math.PI * 2);
    bmCtx.fill();

    const rGrad = rCtx.createRadialGradient(x, y, 0, x, y, r);
    const rVal = shade > 0.45 ? 202 : 138;
    rGrad.addColorStop(0, `rgba(${rVal}, ${rVal}, ${rVal}, 0.24)`);
    rGrad.addColorStop(1, 'rgba(166, 166, 166, 0)');
    rCtx.fillStyle = rGrad;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Cortical lamellae / periosteal tension grain lines
  for (let i = 0; i < 280; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const len = 18 + rand() * 56;
    const ang = (rand() - 0.5) * 0.42;
    bCtx.save();
    bCtx.translate(x, y);
    bCtx.rotate(ang);
    bCtx.strokeStyle = rand() > 0.5 ? 'rgba(148, 125, 92, 0.16)' : 'rgba(250, 245, 234, 0.18)';
    bCtx.lineWidth = 0.7 + rand() * 1.1;
    bCtx.beginPath();
    bCtx.moveTo(-len * 0.5, 0);
    bCtx.lineTo(len * 0.5, 0);
    bCtx.stroke();
    bCtx.restore();

    bmCtx.save();
    bmCtx.translate(x, y);
    bmCtx.rotate(ang);
    bmCtx.strokeStyle = rand() > 0.5 ? 'rgba(68, 68, 68, 0.24)' : 'rgba(200, 200, 200, 0.22)';
    bmCtx.lineWidth = 0.8 + rand() * 1.1;
    bmCtx.beginPath();
    bmCtx.moveTo(-len * 0.5, 0);
    bmCtx.lineTo(len * 0.5, 0);
    bmCtx.stroke();
    bmCtx.restore();
  }

  // Trabecular micro-porosity & nutrient foramina speckles
  for (let i = 0; i < 4600; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const sz = 0.65 + rand() * 1.6;
    const deep = rand() > 0.74;
    bCtx.fillStyle = deep ? 'rgba(112, 90, 64, 0.34)' : 'rgba(154, 134, 105, 0.22)';
    bCtx.fillRect(x, y, sz, sz);

    bmCtx.fillStyle = deep ? 'rgba(28, 28, 28, 0.5)' : 'rgba(62, 62, 62, 0.34)';
    bmCtx.fillRect(x, y, sz, sz);

    if (deep) {
      rCtx.fillStyle = 'rgba(228, 228, 228, 0.45)';
      rCtx.fillRect(x, y, sz * 1.15, sz * 1.15);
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

  // 2. High-Definition Striated Skeletal Muscle + Feathered Silvery Aponeurosis (512x512)
  const mSize = 512;
  const mCanvas = document.createElement('canvas');
  mCanvas.width = mSize;
  mCanvas.height = mSize;
  const mCtx = mCanvas.getContext('2d')!;

  const mbCanvas = document.createElement('canvas');
  mbCanvas.width = mSize;
  mbCanvas.height = mSize;
  const mbCtx = mbCanvas.getContext('2d')!;

  const mrCanvas = document.createElement('canvas');
  mrCanvas.width = mSize;
  mrCanvas.height = mSize;
  const mrCtx = mrCanvas.getContext('2d')!;

  // Rich warm terracotta-rose muscle belly base
  mCtx.fillStyle = '#B84E41';
  mCtx.fillRect(0, 0, mSize, mSize);
  mbCtx.fillStyle = '#7E7E7E';
  mbCtx.fillRect(0, 0, mSize, mSize);
  mrCtx.fillStyle = '#828282';
  mrCtx.fillRect(0, 0, mSize, mSize);

  // Subtle macro-fascicle shading bands along u (gives 3D bundle volume)
  for (let x = 0; x < mSize; x += 2) {
    const macroWave = Math.sin((x / mSize) * Math.PI * 26) * 0.5 + 0.5;
    const fineWave = Math.sin((x / mSize) * Math.PI * 128 + rand() * 0.5) * 0.5 + 0.5;
    const intensity = macroWave * 0.55 + fineWave * 0.45;

    if (intensity > 0.58) {
      // Raised warm rose-terracotta fascicle ridge
      const alpha = (intensity - 0.52) * 0.65;
      mCtx.fillStyle = `rgba(222, 126, 108, ${alpha.toFixed(3)})`;
      mCtx.fillRect(x, 0, 2, mSize);
      mbCtx.fillStyle = `rgba(218, 218, 218, ${(alpha * 0.9).toFixed(3)})`;
      mbCtx.fillRect(x, 0, 2, mSize);
      mrCtx.fillStyle = `rgba(98, 98, 98, ${(alpha * 0.7).toFixed(3)})`;
      mrCtx.fillRect(x, 0, 2, mSize);
    } else if (intensity < 0.36) {
      // Deep crimson-umber perimysial groove separating muscle bundles
      const alpha = (0.42 - intensity) * 1.15;
      mCtx.fillStyle = `rgba(88, 24, 20, ${Math.min(0.62, alpha).toFixed(3)})`;
      mCtx.fillRect(x, 0, 2, mSize);
      mbCtx.fillStyle = `rgba(26, 26, 26, ${Math.min(0.75, alpha).toFixed(3)})`;
      mbCtx.fillRect(x, 0, 2, mSize);
      mrCtx.fillStyle = `rgba(176, 176, 176, ${Math.min(0.65, alpha).toFixed(3)})`;
      mrCtx.fillRect(x, 0, 2, mSize);
    }
  }

  // Fine silvery-rose endomysial / perimysial collagen threads running along fiber direction
  for (let i = 0; i < 165; i++) {
    const x = rand() * mSize;
    const yStart = rand() * (mSize * 0.3);
    const yLen = mSize * (0.45 + rand() * 0.55);
    const bright = rand() > 0.35;
    mCtx.fillStyle = bright
      ? `rgba(244, 214, 202, ${(0.14 + rand() * 0.18).toFixed(2)})`
      : `rgba(74, 18, 15, ${(0.18 + rand() * 0.16).toFixed(2)})`;
    mCtx.fillRect(x, yStart, 0.9 + rand() * 1.2, yLen);

    const bVal = bright ? 210 : 42;
    mbCtx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.34)`;
    mbCtx.fillRect(x, yStart, 1.0, yLen);
  }

  // Subtle transverse sarcomere micro-banding for close-up inspection
  for (let y = 0; y < mSize; y += 6) {
    mCtx.fillStyle = y % 12 === 0 ? 'rgba(255, 224, 214, 0.05)' : 'rgba(65, 16, 14, 0.05)';
    mCtx.fillRect(0, y, mSize, 2);
  }

  // Feathered silvery-ivory tendinous origins & insertions at v ~ 0 and v ~ 1
  const apTopGrad = mCtx.createLinearGradient(0, 0, 0, mSize * 0.25);
  apTopGrad.addColorStop(0, 'rgba(238, 231, 217, 0.96)');
  apTopGrad.addColorStop(0.42, 'rgba(234, 224, 208, 0.72)');
  apTopGrad.addColorStop(1, 'rgba(234, 224, 208, 0)');
  mCtx.fillStyle = apTopGrad;
  mCtx.fillRect(0, 0, mSize, mSize * 0.25);

  const apBotGrad = mCtx.createLinearGradient(0, mSize * 0.75, 0, mSize);
  apBotGrad.addColorStop(0, 'rgba(234, 224, 208, 0)');
  apBotGrad.addColorStop(0.58, 'rgba(234, 224, 208, 0.72)');
  apBotGrad.addColorStop(1, 'rgba(238, 231, 217, 0.96)');
  mCtx.fillStyle = apBotGrad;
  mCtx.fillRect(0, mSize * 0.75, mSize, mSize * 0.25);

  // Feathered ivory tendon tongues interdigitating cleanly into red muscle fascicles
  for (let x = 0; x < mSize; x += 3) {
    const topReach = mSize * (0.14 + Math.pow(rand(), 1.4) * 0.16);
    const botReach = mSize * (0.14 + Math.pow(rand(), 1.4) * 0.16);

    const gTop = mCtx.createLinearGradient(0, 0, 0, topReach);
    gTop.addColorStop(0, 'rgba(244, 238, 226, 0.92)');
    gTop.addColorStop(0.65, 'rgba(240, 232, 218, 0.52)');
    gTop.addColorStop(1, 'rgba(240, 232, 218, 0)');
    mCtx.fillStyle = gTop;
    mCtx.fillRect(x, 0, 2.2, topReach);

    const gBot = mCtx.createLinearGradient(0, mSize - botReach, 0, mSize);
    gBot.addColorStop(0, 'rgba(240, 232, 218, 0)');
    gBot.addColorStop(0.35, 'rgba(240, 232, 218, 0.52)');
    gBot.addColorStop(1, 'rgba(244, 238, 226, 0.92)');
    mCtx.fillStyle = gBot;
    mCtx.fillRect(x, mSize - botReach, 2.2, botReach);

    // Subtle glossier tendon roughness on aponeurotic ends
    mrCtx.fillStyle = 'rgba(72, 72, 72, 0.45)';
    mrCtx.fillRect(x, 0, 2.2, topReach * 0.75);
    mrCtx.fillRect(x, mSize - botReach * 0.75, 2.2, botReach * 0.75);
  }

  const muscleColor = new THREE.CanvasTexture(mCanvas);
  muscleColor.wrapS = THREE.RepeatWrapping;
  muscleColor.wrapT = THREE.ClampToEdgeWrapping;
  muscleColor.colorSpace = THREE.SRGBColorSpace;
  muscleColor.anisotropy = maxAnisotropy;

  const muscleBump = new THREE.CanvasTexture(mbCanvas);
  muscleBump.wrapS = THREE.RepeatWrapping;
  muscleBump.wrapT = THREE.ClampToEdgeWrapping;
  muscleBump.anisotropy = maxAnisotropy;

  const muscleRoughness = new THREE.CanvasTexture(mrCanvas);
  muscleRoughness.wrapS = THREE.RepeatWrapping;
  muscleRoughness.wrapT = THREE.ClampToEdgeWrapping;
  muscleRoughness.anisotropy = maxAnisotropy;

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
    muscleRoughness,
    contactShadow,
  };
}
