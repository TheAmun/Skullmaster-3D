import { AnatomyItem, CameraPreset, CameraPresetId, QuizQuestion } from '../types/anatomy';
import { BONES_DATA } from './bonesData';
import { LANDMARKS_DATA } from './landmarksData';
import { MENINGES_AND_TRIANGLES_DATA } from './meningesData';
import { MUSCLES_DATA } from './musclesData';

export const ALL_ANATOMY_ITEMS: AnatomyItem[] = [
  ...BONES_DATA,
  ...LANDMARKS_DATA,
  ...MUSCLES_DATA,
  ...MENINGES_AND_TRIANGLES_DATA,
];

export const ANATOMY_BY_ID: Record<string, AnatomyItem> = Object.fromEntries(
  ALL_ANATOMY_ITEMS.map((item) => [item.id, item])
);

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  anterior: {
    id: 'anterior',
    label: 'Anterior',
    latinView: 'Norma frontalis',
    position: [0, 0.05, 4.1],
    target: [0, -0.05, 0],
  },
  lateral: {
    id: 'lateral',
    label: 'Lateral',
    latinView: 'Norma lateralis',
    position: [4.1, 0.1, 0.15],
    target: [0, -0.05, 0],
  },
  superior: {
    id: 'superior',
    label: 'Superior',
    latinView: 'Norma verticalis',
    position: [0, 4.2, 0.25],
    target: [0, 0.05, 0],
  },
  posterior: {
    id: 'posterior',
    label: 'Posterior',
    latinView: 'Norma occipitalis',
    position: [0, 0.05, -4.1],
    target: [0, -0.05, 0],
  },
  inferior: {
    id: 'inferior',
    label: 'Inferior Base',
    latinView: 'Norma basalis',
    position: [0, -3.35, 0.32],
    target: [0, -0.20, 0.06],
    suggestHideMandible: true,
    suggestHideSpine: true,
  },
  internal: {
    id: 'internal',
    label: 'Cranial Fossae',
    latinView: 'Basis cranii interna',
    position: [0, 2.75, 1.05],
    target: [0, -0.02, 0.05],
    suggestCutaway: true,
  },
  meninges: {
    id: 'meninges',
    label: 'Sinuses & Dura',
    latinView: 'Meninges et sinus durae matris',
    position: [1.55, 1.48, 1.24],
    target: [0, 0.18, -0.06],
    suggestCutaway: true,
    suggestMeninges: true,
  },
  neck: {
    id: 'neck',
    label: 'Jaw & Neck',
    latinView: 'Regio cervicalis',
    position: [2.75, -0.95, 2.55],
    target: [0.14, -1.02, -0.02],
  },
};

export const SCALP_LAYERS = [
  {
    letter: 'S',
    name: 'Skin',
    summary: 'Thick hair-bearing skin rich in sebaceous glands and sweat glands.',
    clinical: 'Common site for sebaceous (pilar) cysts.',
  },
  {
    letter: 'C',
    name: 'Connective Tissue (Dense)',
    summary: 'Fibrous subcutaneous layer housing dense anastomosing arteries/veins and sensory nerves.',
    clinical: 'Blood vessels are tethered to tough septa and cannot retract when cut — scalp lacerations bleed profusely!',
  },
  {
    letter: 'A',
    name: 'Aponeurosis (Galea Aponeurotica)',
    summary: 'Tough tendinous sheet linking Frontalis anteriorly, Occipitalis posteriorly, and Temporoparietalis laterally.',
    clinical: 'Transverse cuts across the galea gape widely due to opposing pull of frontalis and occipitalis.',
  },
  {
    letter: 'L',
    name: 'Loose Areolar Tissue',
    summary: 'Spongy subaponeurotic plane containing valveless emissary veins connecting scalp veins to dural venous sinuses.',
    clinical: 'THE DANGER AREA OF THE SCALP: infections spread to dural sinuses; blood spreads freely down into eyelids ("black eye" / raccoon eyes) because frontalis has no bony insertion!',
  },
  {
    letter: 'P',
    name: 'Pericranium',
    summary: 'External periosteum tightly adherent along cranial suture lines.',
    clinical: 'Subperiosteal hematomas (cephalohematoma in newborns) are strictly bounded by suture lines and do NOT cross the midline.',
  },
];

export const NECK_TRIANGLES = [
  {
    name: 'Anterior Triangle (Overview)',
    boundaries: 'Superior: Inferior border of mandible · Anterior: Midline of neck · Posterior: Anterior border of SCM',
    contents: 'Subdivided into Submental, Submandibular, Carotid, and Muscular triangles.',
  },
  {
    name: 'Submandibular (Digastric) Triangle',
    boundaries: 'Inferior border of mandible + Anterior & Posterior bellies of Digastric',
    contents: 'Submandibular gland & lymph nodes, Facial artery & vein, Hypoglossal nerve (CN XII), Nerve to mylohyoid (CN V3).',
  },
  {
    name: 'Submental Triangle',
    boundaries: 'Body of hyoid (base), Anterior bellies of Digastric (sides), Mandibular symphysis (apex)',
    contents: 'Submental lymph nodes (drain tip of tongue & lower lip) and tributaries forming anterior jugular veins.',
  },
  {
    name: 'Carotid Triangle',
    boundaries: 'Posterior belly of Digastric, Superior belly of Omohyoid, Anterior border of SCM',
    contents: 'Common carotid bifurcation (Carotid sinus & body), Internal jugular vein, Vagus nerve (CN X), Hypoglossal nerve (CN XII), Ansa cervicalis.',
  },
  {
    name: 'Muscular (Omotracheal) Triangle',
    boundaries: 'Superior belly of Omohyoid, Anterior border of SCM, Midline of neck',
    contents: 'Infrahyoid strap muscles (Sternohyoid, Sternothyroid, Thyrohyoid), Thyroid & Parathyroid glands, Trachea, Esophagus.',
  },
  {
    name: 'Posterior (Lateral Cervical) Triangle',
    boundaries: 'Posterior border of SCM, Anterior border of Trapezius, Middle 1/3 of Clavicle (floor: Scalenes, Levator scapulae, Splenius capitis)',
    contents: 'Spinal Accessory nerve (CN XI — superficial & vulnerable!), External jugular vein, Brachial plexus trunks, Subclavian artery (3rd part), Cutaneous branches of Cervical plexus (Erb point).',
  },
  {
    name: 'Suboccipital Triangle',
    boundaries: 'Rectus capitis posterior major (medial), Obliquus capitis superior (superolateral), Obliquus capitis inferior (inferolateral)',
    contents: '3rd part of Vertebral artery + Suboccipital nerve (Dorsal ramus of C1). Note: Greater occipital nerve (C2) passes inferior to it.',
  },
];

export const CRANIAL_NERVE_EXIT_SUMMARY = [
  { cn: 'CN I', name: 'Olfactory', exit: 'Cribriform plate foramina (Ethmoid)', fossa: 'Anterior Cranial Fossa' },
  { cn: 'CN II', name: 'Optic', exit: 'Optic canal (+ Ophthalmic artery)', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN III', name: 'Oculomotor', exit: 'Superior orbital fissure', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN IV', name: 'Trochlear', exit: 'Superior orbital fissure', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN V1', name: 'Ophthalmic (Trigeminal)', exit: 'Superior orbital fissure (+ Supraorbital foramen)', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN V2', name: 'Maxillary (Trigeminal)', exit: 'Foramen rotundum -> IOF -> Infraorbital foramen', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN V3', name: 'Mandibular (Trigeminal)', exit: 'Foramen ovale (+ Mental & Mandibular foramina)', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN VI', name: 'Abducens', exit: 'Superior orbital fissure', fossa: 'Middle Cranial Fossa' },
  { cn: 'CN VII', name: 'Facial', exit: 'Internal acoustic meatus -> Stylomastoid foramen', fossa: 'Posterior Cranial Fossa' },
  { cn: 'CN VIII', name: 'Vestibulocochlear', exit: 'Internal acoustic meatus (remains in petrous temporal)', fossa: 'Posterior Cranial Fossa' },
  { cn: 'CN IX', name: 'Glossopharyngeal', exit: 'Jugular foramen', fossa: 'Posterior Cranial Fossa' },
  { cn: 'CN X', name: 'Vagus', exit: 'Jugular foramen', fossa: 'Posterior Cranial Fossa' },
  { cn: 'CN XI', name: 'Accessory', exit: 'Enters Foramen magnum (spinal root) -> exits Jugular foramen', fossa: 'Posterior Cranial Fossa' },
  { cn: 'CN XII', name: 'Hypoglossal', exit: 'Hypoglossal canal', fossa: 'Posterior Cranial Fossa' },
];

export type QuizTopicFilter =
  | 'all'
  | 'bones'
  | 'foramina'
  | 'processes_sutures'
  | 'muscles'
  | 'triangles'
  | 'meninges_sinuses';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MENINGES_AND_SINUS_CLINICAL_BANK: {
  targetId: string;
  question: string;
  correct: string;
  distractors: string[];
  explanation: string;
}[] = [
  {
    targetId: 'sinus_cavernous',
    question:
      'Which cranial nerve travels INSIDE the lumen of the Cavernous Sinus immediately lateral to the Internal Carotid Artery (and is typically injured FIRST in cavernous sinus thrombosis)?',
    correct: 'Abducens nerve (CN VI)',
    distractors: [
      'Oculomotor nerve (CN III)',
      'Trochlear nerve (CN IV)',
      'Maxillary nerve (CN V2)',
    ],
    explanation:
      'Inside the Cavernous Sinus lumen lie the ICA + sympathetic plexus and CN VI. In contrast, CN III, IV, V1, and V2 run embedded within the lateral dural wall.',
  },
  {
    targetId: 'men_tentorium',
    question:
      'Uncal herniation through the Tentorial Notch (Incisura) compresses which cranial nerve first, producing an ipsilateral "blown" dilated pupil and a "down-and-out" eye?',
    correct: 'Oculomotor nerve (CN III)',
    distractors: [
      'Abducens nerve (CN VI)',
      'Optic nerve (CN II)',
      'Trochlear nerve (CN IV)',
    ],
    explanation:
      'The medial temporal uncus herniates downward through the Tentorial Notch between brainstem and free tentorial edge, compressing CN III parasympathetic fibers and the PCA.',
  },
  {
    targetId: 'men_dura_spaces',
    question:
      'A biconvex (lens-shaped) intracranial hematoma strictly bounded by cranial suture lines after trauma to the pterion occurs in which plane?',
    correct: 'Epidural space (between skull endosteum and periosteal dura — Middle Meningeal Artery)',
    distractors: [
      'Subdural space (between meningeal dura and arachnoid — bridging veins)',
      'Subarachnoid space (between arachnoid and pia — Berry aneurysm)',
      'Loose areolar scalp space (Layer 4 — emissary veins)',
    ],
    explanation:
      'Because the outer periosteal dura is tightly tacked down at cranial suture lines, arterial blood from the Middle Meningeal Artery forms a classic lens-shaped epidural hematoma that stops at sutures.',
  },
  {
    targetId: 'men_arachnoid',
    question:
      'Where do Arachnoid Granulations (Pacchionian bodies) protrude to resorb CSF back into the cerebral venous circulation?',
    correct: 'Superior Sagittal Sinus (and adjacent venous lacunae)',
    distractors: [
      'Cavernous Sinus',
      'Inferior Petrosal Sinus',
      'Cerebral Aqueduct of Sylvius',
    ],
    explanation:
      'CSF produced by choroid plexus flows through the subarachnoid space and drains one-way across arachnoid granulations into the Superior Sagittal Sinus.',
  },
  {
    targetId: 'sinus_transverse_sigmoid',
    question:
      'Untreated acute Mastoiditis can erode posteriorly through a thin bony wall directly into which dural venous sinus, causing septic thrombosis?',
    correct: 'Sigmoid Sinus',
    distractors: [
      'Superior Sagittal Sinus',
      'Inferior Sagittal Sinus',
      'Cavernous Sinus',
    ],
    explanation:
      'The Sigmoid Sinus curves in an S-shaped groove immediately posterior to the mastoid air cells before exiting the Jugular Foramen as the Internal Jugular Vein.',
  },
  {
    targetId: 'sinus_iss_straight',
    question:
      'The Great Cerebral Vein (of Galen) unites with the Inferior Sagittal Sinus along the junction of the Falx Cerebri and Tentorium Cerebelli to form which sinus?',
    correct: 'Straight Sinus',
    distractors: [
      'Superior Petrosal Sinus',
      'Occipital Sinus',
      'Transverse Sinus',
    ],
    explanation:
      'The Straight Sinus runs backward along the attachment of the Falx Cerebri to the Tentorium Cerebelli into the Confluence of Sinuses.',
  },
];

export function generateQuizDeck(topic: QuizTopicFilter, count = 12): QuizQuestion[] {
  let pool: AnatomyItem[] = ALL_ANATOMY_ITEMS;
  if (topic === 'bones') {
    pool = BONES_DATA;
  } else if (topic === 'foramina') {
    pool = LANDMARKS_DATA.filter((i) => i.category === 'foramen');
  } else if (topic === 'processes_sutures') {
    pool = LANDMARKS_DATA.filter((i) => i.category !== 'foramen');
  } else if (topic === 'muscles') {
    pool = MUSCLES_DATA;
  } else if (topic === 'triangles') {
    pool = MENINGES_AND_TRIANGLES_DATA.filter((i) => i.category === 'triangle');
  } else if (topic === 'meninges_sinuses') {
    pool = MENINGES_AND_TRIANGLES_DATA.filter(
      (i) => i.category === 'meninges' || i.category === 'sinus'
    );
  }

  const prioritized = shuffle(pool).slice(0, Math.min(count, pool.length));

  return prioritized.map((target, index) => {
    const sameCategoryDistractors = shuffle(
      ALL_ANATOMY_ITEMS.filter(
        (candidate) =>
          candidate.id !== target.id &&
          (candidate.category === target.category ||
            (topic === 'meninges_sinuses' &&
              (candidate.category === 'meninges' || candidate.category === 'sinus')) ||
            (topic === 'all' && candidate.subgroup === target.subgroup))
      )
    )
      .slice(0, 3)
      .map((c) => c.name);

    const fallbackDistractors = shuffle(
      ALL_ANATOMY_ITEMS.filter(
        (c) => c.id !== target.id && !sameCategoryDistractors.includes(c.name)
      )
    )
      .slice(0, 3 - sameCategoryDistractors.length)
      .map((c) => c.name);

    const distractorNames = [...sameCategoryDistractors, ...fallbackDistractors];

    // 1. Meninges & Sinuses clinical/contents questions
    if (
      (target.category === 'meninges' || target.category === 'sinus') &&
      index % 2 === 1
    ) {
      const bankMatch = MENINGES_AND_SINUS_CLINICAL_BANK.find((q) => q.targetId === target.id);
      if (bankMatch) {
        return {
          id: `q_${target.id}_${index}`,
          targetItem: target,
          promptType: 'meninges_clinical',
          questionText: bankMatch.question,
          options: shuffle([bankMatch.correct, ...bankMatch.distractors]),
          correctAnswer: bankMatch.correct,
          explanation: bankMatch.explanation,
        };
      }
      if (target.contents && target.contents.length > 0) {
        const mainContent = target.contents[0].structure;
        const otherContents = shuffle(
          ALL_ANATOMY_ITEMS.filter(
            (x) => x.id !== target.id && x.contents && x.contents.length > 0
          ).map((x) => x.contents![0].structure)
        )
          .filter((s) => s !== mainContent)
          .slice(0, 3);
        return {
          id: `q_${target.id}_${index}`,
          targetItem: target,
          promptType: 'foramen_contents',
          questionText: `Examine the highlighted ${target.name}. Which structure is directly associated with or drains into it?`,
          options: shuffle([mainContent, ...otherContents]),
          correctAnswer: mainContent,
          explanation: `${target.name}: ${target.contents.map((c) => c.structure).join('; ')}. ${target.clinicalPearl}`,
        };
      }
    }

    // 2. Neck Triangle contents / boundary questions
    if (target.category === 'triangle' && index % 2 === 1) {
      if (target.contents && target.contents.length > 0 && index % 4 === 1) {
        const mainContent = target.contents[0].structure;
        const triDistractors = shuffle(
          MENINGES_AND_TRIANGLES_DATA.filter(
            (t) =>
              t.category === 'triangle' &&
              t.id !== target.id &&
              t.contents &&
              t.contents.length > 0
          ).map((t) => t.contents![0].structure)
        )
          .filter((s) => s !== mainContent)
          .slice(0, 3);
        return {
          id: `q_${target.id}_${index}`,
          targetItem: target,
          promptType: 'triangle_anatomy',
          questionText: `Inspect the pinned cervical triangle (${target.name}). Which key anatomical structure is a signature content of this triangle?`,
          options: shuffle([mainContent, ...triDistractors]),
          correctAnswer: mainContent,
          explanation: `${target.name}: ${target.contents.map((c) => c.structure).join('; ')}. ${target.clinicalPearl}`,
        };
      }
      if (target.partsAndFeatures && target.partsAndFeatures.length > 0) {
        const boundaryText = target.partsAndFeatures.slice(0, 3).join(' · ');
        const otherBoundaries = shuffle(
          MENINGES_AND_TRIANGLES_DATA.filter(
            (t) => t.category === 'triangle' && t.id !== target.id && t.partsAndFeatures
          ).map((t) => t.partsAndFeatures!.slice(0, 3).join(' · '))
        ).slice(0, 3);
        return {
          id: `q_${target.id}_${index}`,
          targetItem: target,
          promptType: 'triangle_anatomy',
          questionText: `Which set of muscular/bony boundaries defines the highlighted ${target.name}?`,
          options: shuffle([boundaryText, ...otherBoundaries]),
          correctAnswer: boundaryText,
          explanation: `${target.identificationTip} ${target.clinicalPearl}`,
        };
      }
    }

    // 3. Foramen contents questions
    const canAskContents =
      target.category === 'foramen' &&
      target.contents &&
      target.contents.length > 0 &&
      index % 3 === 1;
    if (canAskContents && target.contents) {
      const mainContent = target.contents[0].structure;
      const otherForamina = shuffle(
        LANDMARKS_DATA.filter(
          (l) => l.id !== target.id && l.contents && l.contents.length > 0
        )
      );
      const contentDistractors = otherForamina
        .map((f) => f.contents![0].structure)
        .filter((s) => s !== mainContent)
        .slice(0, 3);

      return {
        id: `q_${target.id}_${index}`,
        targetItem: target,
        promptType: 'foramen_contents',
        questionText: `Examine the pinned foramen (${target.name}). Which key neurovascular structure passes through it?`,
        options: shuffle([mainContent, ...contentDistractors]),
        correctAnswer: mainContent,
        explanation: `${target.name}: ${target.contents.map((c) => c.structure).join('; ')}. ${target.clinicalPearl}`,
      };
    }

    // 4. Muscle innervation & action/triangle questions
    if (target.category === 'muscle' && target.muscleDetails && index % 3 === 1) {
      const correctInn = target.muscleDetails.innervation;
      const innDistractors = shuffle(
        Array.from(
          new Set(
            MUSCLES_DATA.filter(
              (m) => m.id !== target.id && m.muscleDetails?.innervation !== correctInn
            ).map((m) => m.muscleDetails!.innervation)
          )
        )
      ).slice(0, 3);

      return {
        id: `q_${target.id}_${index}`,
        targetItem: target,
        promptType: 'muscle_innervation',
        questionText: `Identify the primary motor innervation for the pinned muscle (${target.name}):`,
        options: shuffle([correctInn, ...innDistractors]),
        correctAnswer: correctInn,
        explanation: `${target.name} — Action: ${target.muscleDetails.action} ${target.clinicalPearl}`,
      };
    }

    if (target.category === 'muscle' && target.muscleDetails && index % 3 === 2) {
      const correctAction = target.muscleDetails.action;
      const actionDistractors = shuffle(
        MUSCLES_DATA.filter(
          (m) => m.id !== target.id && m.muscleDetails?.action !== correctAction
        ).map((m) => m.muscleDetails!.action)
      ).slice(0, 3);

      return {
        id: `q_${target.id}_${index}`,
        targetItem: target,
        promptType: 'muscle_innervation',
        questionText: `Examine the pinned muscle on the 3D model (${target.name}). What is its primary action?`,
        options: shuffle([correctAction, ...actionDistractors]),
        correctAnswer: correctAction,
        explanation: `Origin: ${target.muscleDetails.origin} -> Insertion: ${target.muscleDetails.insertion}. ${target.clinicalPearl}`,
      };
    }

    // 5. Default Practical Spotter: pinpoint exact structure on 3D specimen
    return {
      id: `q_${target.id}_${index}`,
      targetItem: target,
      promptType: 'identify_pin',
      questionText: `Practical Spotter: Inspect the glowing pin and target reticle on the 3D specimen. Which structure is tagged?`,
      options: shuffle([target.name, ...distractorNames]),
      correctAnswer: target.name,
      explanation: `${target.identificationTip} ${target.clinicalPearl}`,
    };
  });
}
