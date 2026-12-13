# Screenshots Directory

Place screenshots here (or generate them automatically from the running app) and reference them in the root `README.md`.

## Recommended Filenames

| File | View |
| --- | --- |
| `explorer-anterior.png` | Default 3D Explorer (Anterior View + Study Drawer) |
| `sinuses-dura.png` | Sinuses & Dura preset (Translucent vault + falx, tentorium & dural venous sinuses) |
| `neck-triangles.png` | Jaw & Neck preset with Cervical Triangles overlay enabled |
| `norma-basalis.png` | Inferior Base (*Norma basalis externa*) with mandible & cervical spine hidden |
| `spotter-quiz.png` | Practical Lab Spotter quiz with crosshair pin & structure-type hint |
| `foramina-matrix.png` | Foramina, Fossae & Cranial Nerve Exit Matrix |
| `mobile-explorer.png` | Phone-friendly 3D Atlas & compact bottom drawer (`390×844`) |

## Auto-Capture Command

With the local dev server running (`npm run dev`), run:

```bash
npm install -D playwright
npx playwright install chromium
node scripts/capture-screenshots.mjs
```

After generating the PNGs, uncomment the image gallery table in `README.md`.
