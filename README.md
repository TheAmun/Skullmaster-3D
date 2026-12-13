# Cranial Atlas — 3D Medical Skull, Musculature & Neurovascular Studio

**An interactive WebGL anatomy atlas and practical lab spotter for medical, dental, and neuroscience students**, built with real MRI/CT-derived anatomical meshes, precision 3D landmarks, clinical pearls, and a phone-friendly responsive workspace.

> **100% Client-Side & Zero Setup Secrets** — runs directly in the browser with bundled 3D `.glb` specimens and persistent `localStorage` study progress tracking.

---

## Previews

| 3D Osteology Explorer (*Norma frontalis*) | Sinuses & Dural Reflections |
| :---: | :---: |
| ![3D Osteology Explorer](docs/screenshots/explorer-anterior.png) | ![Sinuses and Dural Reflections](docs/screenshots/sinuses-dura.png) |

| Cervical Musculature & Neck Triangles | Practical Spotter Quiz (*Foramina & CNs*) |
| :---: | :---: |
| ![Cervical Musculature and Neck Triangles](docs/screenshots/neck-triangles.png) | ![Practical Spotter Quiz](docs/screenshots/spotter-quiz.png) |

---

## Table of Contents

- [Previews](#previews)
- [Key Capabilities](#key-capabilities)
- [Anatomical Coverage (101 Curated Structures)](#anatomical-coverage-101-curated-structures)
- [Interactive 3D Dissection & Camera Controls](#interactive-3d-dissection--camera-controls)
- [Study Modes](#study-modes)
- [Quick Start](#quick-start)
- [3D Model Attribution & Licensing](#3d-model-attribution--licensing)
- [Contributing](#contributing)

---

## Key Capabilities

- **Genuine Anatomical Meshes (`BodyParts3D / DBCLS`)**: Real segmented osteology and craniofacial/cervical musculature enhanced with procedural cortical osteon grain, porosity bump/roughness maps, per-bone ivory shading, and Laplacian ambient occlusion.
- **Precision 3D Pinpointing & Target Reticle**: Selecting any structure or answering a spotter station illuminates the target mesh, projects a crisp 2D crosshair reticle directly onto the anatomical landmark, and alerts you if the pin is rotated away from the camera.
- **Automatic Surgical Dissection & Muscle Reflection**: Inspecting deep structures automatically configures the optimal camera angle, removes the calvaria, hides the mandible or cervical spine (*Norma basalis externa*), or reflects superficial muscles (e.g. *Platysma*, *Sternocleidomastoid*, *Trapezius*) to expose **Neck Triangles** clearly.
- **Intracranial Meninges & Dural Venous Sinuses**: Dedicated **Sinuses & Dura** preset renders a translucent glass cranial vault over the *Falx cerebri*, *Tentorium cerebelli*, *Falx cerebelli*, *Diaphragma sellae*, and interconnected venous sinuses (*Cavernous*, *Petrosal*, *Transverse*, *Sigmoid*, *Sagittal*, *Straight*, and *Confluence*).
- **Phone-Friendly Touch Workspace**: Responsive `100dvh` layout with a 4-tab mobile navigation strip, auto-collapsed 3D controls on phones, touch gesture isolation for smooth WebGL orbit/pinch-to-zoom, enlarged touch sliders, and a **Peek 3D** minimize bar during mobile spotter quizzes.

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

## 3D Model Attribution & Licensing

- **Application Source Code**: Released under the [MIT License](LICENSE) — Copyright © 2026 **Nour Radwan**.
- **3D Anatomical Models (`public/models/cranial_atlas.glb` & `cranial_muscles.glb`)**: Derived from **BodyParts3D** ([Database Center for Life Science — DBCLS](https://lifesciencedb.jp/bp3d/)) and licensed under **Creative Commons Attribution-ShareAlike 2.1 Japan ([CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/))**.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on adding anatomical records, validating 3D pin coordinates, and running checks.
