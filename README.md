# Cranial Atlas — 3D Medical Skull, Musculature & Neurovascular Studio

**An interactive WebGL anatomy atlas and practical lab spotter for medical, dental, and neuroscience students**, built with real MRI/CT-derived anatomical meshes, precision 3D landmarks, clinical pearls, and a phone-friendly responsive workspace.

> **100% Client-Side & Zero Setup Secrets** — runs directly in the browser with bundled 3D `.glb` specimens (`public/models/`) and `localStorage` study progress tracking.

---

## Table of Contents

- [Key Capabilities](#key-capabilities)
- [Anatomical Coverage (101 Curated Structures)](#anatomical-coverage-101-curated-structures)
- [Interactive 3D Dissection & Camera Controls](#interactive-3d-dissection--camera-controls)
- [Study Modes](#study-modes)
- [Screenshots](#screenshots)
- [Quick Start](#quick-start)
- [Deploying to GitHub Pages / Static Hosting](#deploying-to-github-pages--static-hosting)
- [Project Architecture](#project-architecture)
- [3D Model Attribution & Licensing](#3d-model-attribution--licensing)
- [Contributing](#contributing)

---

## Key Capabilities

- **Genuine Anatomical Meshes (`BodyParts3D / DBCLS`)**: Real segmented osteology (`cranial_atlas.glb`) and craniofacial/cervical musculature (`cranial_muscles.glb`) enhanced with procedural cortical osteon grain, porosity bump/roughness maps, per-bone ivory shading, and Laplacian ambient occlusion.
- **Precision 3D Pinpointing & Target Reticle**: Selecting any structure or answering a spotter station illuminates the target mesh, projects a crisp 2D crosshair reticle directly onto the anatomical landmark, and alerts you if the pin is rotated away from the camera.
- **Automatic Surgical Dissection & Muscle Reflection**: Inspecting deep structures automatically configures the optimal camera angle, removes the calvaria, hides the mandible or cervical spine (*Norma basalis externa*), or reflects superficial muscles (e.g. *Platysma*, *Sternocleidomastoid*, *Trapezius*) to expose **Neck Triangles** clearly.
- **Intracranial Meninges & Dural Venous Sinuses**: Dedicated **Sinuses & Dura** preset renders a translucent glass cranial vault over the *Falx cerebri*, *Tentorium cerebelli*, *Falx cerebelli*, *Diaphragma sellae*, and interconnected venous sinuses (*Cavernous*, *Petrosal*, *Transverse*, *Sigmoid*, *Sagittal*, *Straight*, and *Confluence*).
- **Phone-Friendly Touch Workspace**: Responsive `100dvh` layout with a 4-tab mobile navigation strip, auto-collapsed 3D controls on phones, `touch-none` WebGL orbit/pinch isolation, enlarged coarse-pointer sliders, and a **Peek 3D** minimize bar during mobile spotter quizzes.

---

## Anatomical Coverage (101 Curated Structures)

| Category | Count | Included Anatomy |
| --- | :---: | --- |
| **Bones & Cervical Spine** | **16** | All 22 skull bones (paired & unpaired: Frontal, Parietal, Occipital, Temporal, Sphenoid, Ethmoid, Nasal, Lacrimal, Zygomatic, Maxilla, Palatine, Inferior Nasal Concha, Vomer, Mandible), plus Hyoid and Cervical Spine (Atlas/Axis) |
| **Foramina, Fossae, Sutures & Processes** | **46** | Anterior, Middle & Posterior cranial fossae, foramina & canals with passing CNs/vessels, sutures & craniometric landmarks (*Pterion*, *Bregma*, *Lambda*, *Asterion*, *Nasion*, *Inion*), and bony processes |
| **Head & Neck Musculature** | **20** | Scalp & Facial Expression (CN VII), Mastication (CN V3), Suprahyoid & Infrahyoid groups, and Lateral/Posterior Neck muscles with Origin, Insertion, Action, Innervation, Blood Supply, and Clinical Pearls |
| **Meninges, Sinuses & Neck Triangles** | **19** | 4 meningeal layers, 4 dural reflections, 9 dural venous sinuses, and **7 Cervical Triangles** (*Anterior overview*, *Submandibular*, *Submental*, *Carotid*, *Muscular*, *Posterior*, and *Suboccipital*) |

---

## Interactive 3D Dissection & Camera Controls

### Camera Presets

| Preset | Anatomical View | Auto-Dissection Behavior |
| --- | --- | --- |
| **Anterior** | *Norma frontalis* | Standard frontal framing |
| **Lateral** | *Norma lateralis* | Temporal fossa, pterion & zygomatic arch |
| **Superior** | *Norma verticalis* | Calvarial sutures, bregma & lambda |
| **Posterior** | *Norma occipitalis* | Lambdoid suture, inion & suboccipital region |
| **Inferior Base** | *Norma basalis externa* | Auto-hides mandible and cervical spine/neck for unobstructed skull base foramina |
| **Cranial Fossae** | *Basis cranii interna* | Activates calvaria cutaway for internal cranial base inspection |
| **Sinuses & Dura** | *Meninges et sinus durae matris* | Activates translucent upper vault + dural folds & venous sinuses at oblique 3/4 view |
| **Jaw & Neck** | *Regio cervicalis* | Frames lateral/anterior neck triangles, hyoid & cervical musculature |

### Material & Dissection Tools

- **Finish Modes**: `Real Bone` (cortical ivory + AO), `Color Bones` (color-coded osteology map), and `X-Ray` (translucent physical glass for internal canals/sinuses).
- **Layer Toggles**: `Skullcap Off`, `Hide Mandible`, `Hide Neck/Spine`, `Pins` (filterable by category), `Scalp/Face`, `Mastication`, `Neck`, `Triangles`, and `Meninges & Sinuses`.
- **Articulation Sliders**:
  - **Explode (`0–100%`)**: Separates individual cranial and facial bones outward along anatomical vectors.
  - **Jaw (`0–45°`)**: Rotates the mandible cleanly around the bilateral temporomandibular joint (TMJ) hinge.

---

## Study Modes

1. **3D Explorer**: Click any mesh or 3D pin directly on the specimen, or browse/search the categorized **Anatomy Atlas** drawer. Includes a **High-Yield Only** filter, *How to Spot on a Real Skull* practical guides, clinical pearls, and persistent **Mastered** / **Bookmarked** tracking in `localStorage`.
2. **Foramina Matrix**: Searchable reference table filtered by cranial fossa (*Anterior*, *Middle*, *Posterior*, *Base & Face*, *Sutures*, *Processes*) plus a complete **Cranial Nerve Exit Summary (CN I–XII)**. Every row includes a one-click **Inspect in 3D** jump button.
3. **Muscles & Neck**: Structured Origin/Insertion/Action/Innervation/Blood Supply cards, the **SCALP** 5-layer clinical breakdown, and boundaries/contents for all **7 Cervical Triangles**.
4. **Practical Exam (Lab Spotter)**:
   - **7 Topic Decks**: *Comprehensive*, *Bones (22)*, *Foramina & CNs*, *Processes & Sutures*, *Scalp, Jaw & Neck*, *Neck Triangles*, and *Meninges & Sinuses*.
   - **Two Question Formats**: Switch anytime between **Multiple Choice** and **Type-In Recall**.
   - **Type Hint Toggle (`On` / `Blind`)**: Show or hide whether the pinned station asks for a Bone, Foramen, Muscle, Triangle, Meningeal Fold, or Venous Sinus.

---

## Screenshots

Screenshots live in [`docs/screenshots/`](docs/screenshots/README.md). To capture fresh retina PNGs directly from the live WebGL scene on both desktop (`1440×900`) and mobile (`390×844`):

```bash
# Terminal 1: start the app
npm run dev

# Terminal 2: install Playwright Chromium once & capture all views
npm install -D playwright
npx playwright install chromium
node scripts/capture-screenshots.mjs
```

Once generated in `docs/screenshots/`, uncomment the gallery block below in `README.md` before pushing:

<!--
| 3D Explorer (Anterior) | Sinuses & Dura |
| :---: | :---: |
| ![3D Explorer Anterior](docs/screenshots/explorer-anterior.png) | ![Sinuses and Dura](docs/screenshots/sinuses-dura.png) |

| Neck Triangles | Norma Basalis Externa |
| :---: | :---: |
| ![Neck Triangles](docs/screenshots/neck-triangles.png) | ![Norma Basalis](docs/screenshots/norma-basalis.png) |

| Practical Spotter Quiz | Foramina Matrix & Mobile |
| :---: | :---: |
| ![Practical Spotter Quiz](docs/screenshots/spotter-quiz.png) | ![Mobile Explorer](docs/screenshots/mobile-explorer.png) |
-->

---

## Quick Start

### Prerequisites

- **Node.js 20+** (or 22 LTS) and `npm`

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000
npm run dev
```

### Verification Commands

```bash
# TypeScript type-check
npm run lint

# Production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying to GitHub Pages / Static Hosting

This repository includes an automated GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) configured for **GitHub Pages**:

1. Push your repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically runs `npm ci`, `npm run lint`, builds with `VITE_BASE_PATH=/<repo-name>/` (so `/models/*.glb` resolves cleanly on subpath URLs), and publishes to GitHub Pages.

For root-domain hosts (**Vercel**, **Netlify**, **Cloudflare Pages**), deploy with default build command `npm run build` and output directory `dist`.

---

## Project Architecture

```mermaid
flowchart LR
  Data["src/data/*\n(101 Structured Anatomy Items)"] --> App["src/App.tsx\n(Dissection, Quiz & Progress State)"]
  GLB["public/models/*.glb\n(BodyParts3D Meshes)"] --> Rig["src/three/skullBuilder.ts\n(Materials, Cutaways, Sinuses, Triangles)"]
  Tex["src/three/textures.ts\n(Procedural Bone & Muscle Maps)"] --> Rig
  Rig --> Viewport["src/components/SkullViewport.tsx\n(Three.js WebGL + Raycasting + Reticle)"]
  App --> Viewport
  App --> Drawer["StudyDrawer / PracticalQuizView"]
  App --> Tables["ForaminaMatrixView / MusclesGuideView"]
```

```text
├── .github/workflows/deploy.yml   # CI check + GitHub Pages deployment
├── docs/screenshots/              # README screenshot assets & guide
├── public/models/
│   ├── cranial_atlas.glb          # Segmented cranial & facial bones + C-spine
│   └── cranial_muscles.glb        # Scalp, mastication & neck musculature
├── scripts/
│   └── capture-screenshots.mjs    # Automated Playwright screenshot generator
├── src/
│   ├── components/
│   │   ├── ControlDock.tsx        # Camera presets, materials, layers & sliders
│   │   ├── ForaminaMatrixView.tsx # Foramina & CN I-XII exit reference table
│   │   ├── MusclesGuideView.tsx   # Muscles, SCALP layers & neck triangles guide
│   │   ├── PracticalQuizView.tsx  # Spotter quiz (MC + Type-In Recall + Type Hint)
│   │   ├── SkullViewport.tsx      # Three.js renderer, OrbitControls & 3D pins
│   │   ├── StudyDrawer.tsx        # Searchable catalog & structure detail pane
│   │   ├── TopBar.tsx             # Responsive header & 4-tab mobile switcher
│   │   └── ViewportWatermark.tsx  # Attribution watermark
│   ├── data/                      # Osteology, landmarks, muscles, meninges & quiz bank
│   ├── three/                     # Procedural textures & GLB rig assembly
│   └── types/anatomy.ts           # Core TypeScript interfaces
├── CONTRIBUTING.md
├── LICENSE
└── package.json
```

---

## 3D Model Attribution & Licensing

- **Application Source Code**: Released under the [MIT License](LICENSE) — Copyright © 2026 **Nour Radwan**.
- **3D Anatomical Models (`public/models/cranial_atlas.glb` & `cranial_muscles.glb`)**: Derived from **BodyParts3D** ([Database Center for Life Science — DBCLS](https://lifesciencedb.jp/bp3d/)) and licensed under **Creative Commons Attribution-ShareAlike 2.1 Japan ([CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/))**.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on adding anatomical records, validating 3D pin coordinates, and running checks.
