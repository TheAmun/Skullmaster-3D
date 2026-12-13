# Contributing to Cranial Atlas

Contributions that improve anatomical accuracy, 3D pin precision, clinical pearls, or accessibility are warmly welcome.

## Development Workflow

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-topic
   ```
2. Install dependencies and start the local server:
   ```bash
   npm install
   npm run dev
   ```
3. Before opening a pull request, confirm both TypeScript checks and the production bundle succeed:
   ```bash
   npm run lint
   npm run build
   ```

## Anatomical Data Structure

All structured study items live under `src/data/`:

| File | Coverage |
| --- | --- |
| `src/data/bonesData.ts` | Individual skull bones, hyoid, and cervical spine metadata + exploded-view vectors |
| `src/data/landmarksData.ts` | Foramina, canals, fossae, sutures, craniometric points, and bony processes |
| `src/data/musclesData.ts` | Scalp/facial, mastication, suprahyoid/infrahyoid, and lateral/posterior neck muscles |
| `src/data/meningesData.ts` | Meningeal layers, dural reflections, dural venous sinuses, and 7 cervical triangles |
| `src/data/anatomyIndex.ts` | Combined registry, camera presets, SCALP & triangle summaries, and spotter quiz generator |

When adding or adjusting a 3D pin (`pinPosition` and `pinNormal`), verify the coordinates in **Real Bone** mode as well as **Skullcap Off**, **Hide Mandible**, and **Hide Neck/Spine** views so the amber crosshair reticle lands cleanly on the target surface.

## Attribution Requirement

Any pull request modifying or extending the `.glb` anatomical meshes in `public/models/` must preserve attribution to **BodyParts3D / DBCLS** under **CC BY-SA 2.1 JP**.
