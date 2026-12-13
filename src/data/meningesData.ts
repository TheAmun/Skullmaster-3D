import { AnatomyItem } from '../types/anatomy';

export const MENINGES_AND_TRIANGLES_DATA: AnatomyItem[] = [
  // =========================================================================
  // NECK TRIANGLES & FASCIAL COMPARTMENTS
  // =========================================================================
  {
    id: 'tri_submandibular',
    name: 'Submandibular (Digastric) Triangle',
    latinName: 'Trigonum submandibulare',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#F59E0B',
    summary:
      'Upper subdivision of the Anterior Cervical Triangle nestled directly beneath the body of the mandible between the anterior and posterior bellies of the digastric muscle.',
    identificationTip:
      'Look right under the jawline: bounded superiorly by the inferior border of the mandible and inferiorly by the V-shaped sling of the anterior and posterior bellies of the digastric; its muscular floor is formed by the mylohyoid and hyoglossus.',
    clinicalPearl:
      'Contains the Submandibular salivary gland (wrapped around posterior border of mylohyoid!), Facial artery & vein, Submandibular lymph nodes, Hypoglossal nerve (CN XII), and Nerve to mylohyoid (CN V3). Submandibular duct (Wharton duct) is crossed twice by the Lingual nerve ("water under the bridge").',
    contents: [
      { structure: 'Submandibular gland & submandibular lymph nodes', type: 'Other' },
      { structure: 'Facial artery & facial vein', type: 'Artery' },
      { structure: 'Hypoglossal nerve (CN XII) & Nerve to mylohyoid (CN V3)', type: 'CN' },
    ],
    partsAndFeatures: [
      'Superior boundary: Inferior border of mandible + line from angle to mastoid',
      'Anteroinferior boundary: Anterior belly of digastric',
      'Posteroinferior boundary: Posterior belly of digastric & stylohyoid',
      'Floor: Mylohyoid (anteriorly) and Hyoglossus (posteriorly)',
    ],
    pinPosition: [0.28, -0.81, 0.43],
    pinNormal: [0.52, -0.42, 0.74],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_submental',
    name: 'Submental Triangle',
    latinName: 'Trigonum submentale',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#FBBF24',
    summary:
      'Unpaired midline suprahyoid triangle directly beneath the chin, bounded laterally by the paired anterior bellies of digastric and inferiorly by the hyoid body.',
    identificationTip:
      'Look straight under the chin in the midline: bounded above by the mandibular symphysis, below by the hyoid bone, and on left & right by the two anterior bellies of digastric; the mylohyoid raphe forms its floor.',
    clinicalPearl:
      'Houses the Submental lymph nodes, which receive primary lymphatic drainage from the tip of the tongue, anterior floor of mouth, lower lip midline, and mandibular incisors, plus small veins forming the Anterior Jugular Vein.',
    contents: [
      { structure: 'Submental lymph nodes (draining tip of tongue & lower incisors)', type: 'Other' },
      { structure: 'Tributaries of Anterior jugular vein', type: 'Vein' },
    ],
    partsAndFeatures: [
      'Apex: Mandibular symphysis (chin)',
      'Base: Body of hyoid bone',
      'Lateral borders: Left & right anterior bellies of digastric',
      'Floor: Paired mylohyoid muscles meeting at median raphe',
    ],
    pinPosition: [0.0, -0.92, 0.58],
    pinNormal: [0.0, -0.68, 0.73],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_carotid',
    name: 'Carotid Triangle',
    latinName: 'Trigonum caroticum',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#EF4444',
    summary:
      'Major vascular triangle of the anterior neck framed by the SCM, posterior belly of digastric, and superior belly of omohyoid, providing surgical access to the carotid sheath.',
    identificationTip:
      'Trace the anterior border of SCM up toward the jaw: the space tucked between SCM posteriorly, the posterior belly of digastric superiorly, and the superior belly of omohyoid anteroinferiorly is the Carotid Triangle.',
    clinicalPearl:
      'Bifurcation of the Common Carotid Artery into ICA & ECA occurs at the level of the upper border of the thyroid cartilage (C3–C4) here! Houses the Carotid Sinus (baroreceptor, CN IX) and Carotid Body (chemoreceptor, CN IX/X), IJV, CN X, CN XII, and Ansa Cervicalis.',
    contents: [
      { structure: 'Common carotid bifurcation (ICA & ECA) + Carotid sinus & body', type: 'Artery' },
      { structure: 'Internal jugular vein (IJV) & tributaries', type: 'Vein' },
      { structure: 'Vagus nerve (CN X), Hypoglossal nerve (CN XII), Ansa cervicalis', type: 'CN' },
    ],
    partsAndFeatures: [
      'Superior boundary: Posterior belly of digastric & stylohyoid',
      'Anteroinferior boundary: Superior belly of omohyoid',
      'Posterior boundary: Anterior border of sternocleidomastoid (SCM)',
      'Floor: Thyrohyoid, hyoglossus, inferior & middle pharyngeal constrictors',
    ],
    pinPosition: [0.36, -0.96, 0.25],
    pinNormal: [0.8, 0.05, 0.59],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_muscular',
    name: 'Muscular (Omotracheal) Triangle',
    latinName: 'Trigonum musculare',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#FB7185',
    summary:
      'Inferomedial division of the anterior neck triangle containing the infrahyoid strap muscles, thyroid & parathyroid glands, larynx, and trachea.',
    identificationTip:
      'Look along the lower front of the neck from the hyoid bone down to the suprasternal notch, between the midline anteriorly, the superior belly of omohyoid superolaterally, and the anterior border of SCM inferolaterally.',
    clinicalPearl:
      'Surgical corridor for thyroidectomy and tracheostomy: surgeons incise the midline avascular fascia between left and right sternohyoid/sternothyroid strap muscles without cutting muscle fibers.',
    contents: [
      { structure: 'Infrahyoid strap muscles (Sternohyoid, Sternothyroid, Thyrohyoid, Omohyoid)', type: 'Other' },
      { structure: 'Thyroid & Parathyroid glands, Larynx, Trachea, Esophagus', type: 'Other' },
    ],
    partsAndFeatures: [
      'Medial boundary: Anterior midline of neck (hyoid to manubrium)',
      'Superolateral boundary: Superior belly of omohyoid',
      'Inferolateral boundary: Anterior border of lower SCM',
    ],
    pinPosition: [0.16, -1.42, 0.47],
    pinNormal: [0.36, 0.05, 0.93],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_posterior',
    name: 'Posterior (Lateral Cervical) Triangle',
    latinName: 'Regio cervicalis lateralis',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#38BDF8',
    summary:
      'Large triangular region on the side of the neck bounded by the SCM, Trapezius, and Clavicle, subdivided by the inferior belly of omohyoid into Occipital and Supraclavicular triangles.',
    identificationTip:
      'Find the broad wedge on the side of the neck between the posterior edge of SCM in front, the anterior edge of Trapezius behind, and the middle third of the Clavicle at the bottom.',
    clinicalPearl:
      'EXAM CLASSIC: Spinal Accessory Nerve (CN XI) runs superficially across the roof/investing fascia just above Erb point—cervical lymph node biopsy here can injure CN XI, causing winged scapula/inability to abduct arm >90° and shoulder droop! Also houses External Jugular Vein, Virchow node (left supraclavicular), Brachial plexus trunks, and 3rd part of Subclavian artery.',
    contents: [
      { structure: 'Spinal accessory nerve (CN XI — superficial & vulnerable!)', type: 'CN' },
      { structure: 'Cervical plexus cutaneous nerves (Erb point) & Phrenic nerve (on anterior scalene)', type: 'CN' },
      { structure: 'Brachial plexus trunks & 3rd part of Subclavian artery', type: 'Artery' },
      { structure: 'External jugular vein & Supraclavicular lymph nodes (Virchow node)', type: 'Vein' },
    ],
    partsAndFeatures: [
      'Anterior border: Posterior border of SCM',
      'Posterior border: Anterior border of Trapezius',
      'Base (inferior): Middle third of Clavicle',
      'Floor (covered by prevertebral fascia): Splenius capitis, Levator scapulae, Posterior/Middle/Anterior scalenes',
    ],
    pinPosition: [0.57, -1.24, -0.04],
    pinNormal: [0.97, 0.15, -0.15],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_suboccipital',
    name: 'Suboccipital Triangle',
    latinName: 'Trigonum suboccipitale',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#10B981',
    summary:
      'Deep triangular space beneath the occipital bone and semispinalis capitis bounded by three suboccipital muscles over the posterior arch of C1 (Atlas).',
    identificationTip:
      'Deep in the upper posterior neck just below the occiput: bounded superomedially by Rectus capitis posterior major, superolaterally by Obliquus capitis superior, and inferiorly by Obliquus capitis inferior.',
    clinicalPearl:
      'CONTENTS: 3rd (atlas) part of the Vertebral Artery (looping medially in a groove on C1 posterior arch to pierce the posterior atlanto-occipital membrane and enter Foramen Magnum) + Suboccipital nerve (Dorsal ramus of C1 — purely motor!). Greater Occipital Nerve (C2 dorsal ramus) hooks BELOW Obliquus capitis inferior.',
    contents: [
      { structure: 'Vertebral artery (3rd / suboccipital part entering foramen magnum)', type: 'Artery' },
      { structure: 'Suboccipital nerve (Dorsal ramus of C1 — motor to suboccipitals)', type: 'CN' },
      { structure: 'Suboccipital venous plexus', type: 'Vein' },
    ],
    partsAndFeatures: [
      'Superomedial border: Rectus capitis posterior major',
      'Superolateral border: Obliquus capitis superior',
      'Inferior border: Obliquus capitis inferior (C2 spinous -> C1 transverse)',
      'Floor: Posterior arch of C1 (Atlas) & Posterior atlanto-occipital membrane',
    ],
    pinPosition: [0.29, -0.56, -0.42],
    pinNormal: [0.48, 0.15, -0.86],
    recommendedView: 'posterior',
    muscleGroup: 'neck',
  },
  {
    id: 'tri_interscalene',
    name: 'Interscalene Triangle (Thoracic Outlet)',
    latinName: 'Hiatus scalenorum',
    category: 'triangle',
    subgroup: 'Neck Triangles & Fascia',
    highYield: true,
    colorHex: '#A78BFA',
    summary:
      'Narrow triangular cleft in the floor of the posterior neck between the Anterior Scalene anteriorly, Middle Scalene posteriorly, and superior surface of the 1st Rib inferiorly.',
    identificationTip:
      'Trace the scalene muscles down to the 1st rib deep behind the lower SCM: the V-shaped gap splitting Anterior Scalene (in front) from Middle Scalene (behind) above the 1st rib is the Interscalene Triangle.',
    clinicalPearl:
      'CRITICAL DISTINCTION: Brachial Plexus roots/trunks + Subclavian ARTERY pass BETWEEN Anterior and Middle scalenes (compressed in Neurogenic/Arterial Thoracic Outlet Syndrome; site of interscalene nerve block!). Subclavian VEIN and Phrenic Nerve (C3–C5) pass ANTERIOR to Anterior Scalene!',
    contents: [
      { structure: 'Brachial plexus trunks (C5–T1 ventral rami)', type: 'CN' },
      { structure: 'Subclavian artery (2nd/3rd part)', type: 'Artery' },
    ],
    partsAndFeatures: [
      'Anterior border: Anterior scalene muscle',
      'Posterior border: Middle scalene muscle',
      'Inferior base: Superior surface of 1st rib (between scalene tubercle & subclavian groove)',
      'Relation: Phrenic nerve & Subclavian vein run ANTERIOR to Anterior Scalene',
    ],
    pinPosition: [0.47, -1.49, 0.0],
    pinNormal: [0.98, 0.12, 0.12],
    recommendedView: 'neck',
    muscleGroup: 'neck',
  },

  // =========================================================================
  // CRANIAL MENINGES & DURAL REFLECTIONS
  // =========================================================================
  {
    id: 'men_dura_spaces',
    name: 'Dura Mater (Periosteal & Meningeal Layers) + Epidural/Subdural Spaces',
    latinName: 'Dura mater encephali (Pachymeninx)',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: true,
    colorHex: '#E5DEC9',
    summary:
      'Thick, tough bilaminar fibrous outer meningeal membrane consisting of an outer Periosteal layer (endosteum of skull, ends at foramen magnum) and an inner Meningeal layer (continuous with spinal dura, invaginates to form dural folds & sinuses).',
    identificationTip:
      'Lines the entire inner cranial vault; the two dural layers are fused tightly EXCEPT where they split to enclose the Dural Venous Sinuses and project inward as the Falx and Tentorium.',
    clinicalPearl:
      'HEMATOMA COMPARISON: (1) Epidural hematoma (potential space between skull & periosteal dura): Middle Meningeal Artery rupture at pterion -> arterial pressure strips periosteal dura up to SUTURE LINES -> BICONVEX (lens-shaped) CT bleed + lucid interval! (2) Subdural hematoma (potential space between meningeal dura & arachnoid): Bridging veins tear (elderly/alcoholics) -> crosses suture lines freely (stopped only by Falx/Tentorium) -> CRESCENT-SHAPED CT bleed!',
    contents: [
      { structure: 'Middle meningeal artery & vein (runs in periosteal dura grooves)', type: 'Artery' },
      { structure: 'Sensory innervation: CN V1 (ant), CN V2/V3 (mid), CN X/XII + C1–C3 (post)', type: 'CN' },
    ],
    partsAndFeatures: [
      'Outer Periosteal layer: Adherent to skull sutures; stops at Foramen Magnum',
      'Inner Meningeal layer: Reflects inward as Falx Cerebri, Tentorium Cerebelli, Falx Cerebelli, Diaphragma Sellae',
      'Epidural space: Potential space (biconvex arterial bleed bounded by sutures)',
      'Subdural space: Potential dural border cell plane (crescentic venous bleed crossing sutures)',
    ],
    pinPosition: [0.48, 0.11, 0.25],
    pinNormal: [-0.85, 0.45, 0.15],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'men_falx_cerebri',
    name: 'Falx Cerebri',
    latinName: 'Falx cerebri',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: true,
    colorHex: '#EDE6D6',
    summary:
      'Large sickle-shaped vertical midline reflection of meningeal dura descending into the longitudinal cerebral fissure between the left and right cerebral hemispheres.',
    identificationTip:
      'With the skullcap removed, spot the vertical crescent curtain running front-to-back along the exact midline: anchored anteriorly to the Crista Galli and Frontal Crest, and fused posteriorly onto the upper surface of the Tentorium Cerebelli.',
    clinicalPearl:
      'Houses the Superior Sagittal Sinus in its attached upper convex border, the Inferior Sagittal Sinus in its free lower concave border, and the Straight Sinus along its posterior attachment to the tentorium. Mass lesions push the cingulate gyrus underneath its free edge -> Subfalcine (Cingulate) Herniation compressing the Anterior Cerebral Artery!',
    partsAndFeatures: [
      'Anterior attachment: Crista galli & Frontal crest',
      'Superior attached border: Encloses Superior Sagittal Sinus along sagittal groove',
      'Inferior free border: Encloses Inferior Sagittal Sinus above corpus callosum',
      'Posterior attachment: Superior midline of Tentorium Cerebelli (houses Straight Sinus)',
    ],
    pinPosition: [0.0, 0.56, 0.12],
    pinNormal: [1.0, 0.1, 0.0],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'men_tentorium',
    name: 'Tentorium Cerebelli & Tentorial Notch (Incisura)',
    latinName: 'Tentorium cerebelli',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: true,
    colorHex: '#E5DEC9',
    summary:
      'Arched, tent-like transverse dural septum separating the occipital/temporal lobes (supratentorial compartment) above from the cerebellum & brainstem (infratentorial posterior fossa) below.',
    identificationTip:
      'Inside the opened cranium, look posteriorly above the posterior cranial fossa: the horizontal-sloping fibrous roof spanning from the petrous temporal ridges backward to the transverse sinus grooves, leaving a central U-shaped anterior opening (Tentorial Notch) for the midbrain!',
    clinicalPearl:
      'TENTORIAL (UNCAL) HERNIATION: Raised supratentorial pressure pushes the medial temporal uncus downward through the Tentorial Notch, compressing (1) Ipsilateral CN III (blown fixed pupil, eye "down and out"), (2) Posterior Cerebral Artery (contralateral homonymous hemianopsia), and (3) Cerebral peduncle (Kernohan notch -> false localizing ipsilateral hemiparesis)!',
    partsAndFeatures: [
      'Outer attached border: Posterior clinoid processes, Superior petrous ridges (Sup. Petrosal Sinus), Transverse sinus grooves',
      'Inner free U-shaped border: Forms the Tentorial Notch surrounding the Midbrain',
      'Midline ridge: Meets Falx Cerebri superiorly at the Straight Sinus',
    ],
    pinPosition: [0.27, 0.07, -0.32],
    pinNormal: [0.15, 0.95, 0.25],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'men_falx_cerebelli_diaphragma',
    name: 'Diaphragma Sellae & Falx Cerebelli',
    latinName: 'Diaphragma sellae et Falx cerebelli',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: true,
    colorHex: '#DFD7C4',
    summary:
      'Two smaller dural folds: Diaphragma Sellae forms a horizontal circular dural roof over the Sella Turcica (pierced centrally by the pituitary stalk/infundibulum); Falx Cerebelli is a small vertical midline fold below the tentorium between cerebellar hemispheres.',
    identificationTip:
      'Look directly over the Sella Turcica in the central middle cranial fossa for the Diaphragma Sellae tenting between the 4 clinoid processes, and below the internal occipital protuberance along the internal occipital crest for the Falx Cerebelli.',
    clinicalPearl:
      'A defective or incompetent Diaphragma Sellae allows arachnoid & CSF to herniate into the sella, flattening the pituitary gland ("Empty Sella Syndrome"). Falx Cerebelli encloses the Occipital Sinus.',
    partsAndFeatures: [
      'Diaphragma Sellae: Spans anterior & posterior clinoid processes over hypophyseal fossa; pierced by infundibulum',
      'Falx Cerebelli: Attached to internal occipital crest below tentorium; encloses Occipital Sinus',
    ],
    pinPosition: [0.0, 0.125, 0.23],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'men_arachnoid',
    name: 'Arachnoid Mater, Arachnoid Granulations & Subarachnoid Space',
    latinName: 'Arachnoidea mater encephali',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: true,
    colorHex: '#BAE6FD',
    summary:
      'Delicate avascular cobweb-like middle meningeal layer loosely enveloping the brain (bridging across sulci without dipping in), separated from pia mater by the CSF-filled Subarachnoid Space and herniating into dural venous sinuses as Arachnoid Granulations.',
    identificationTip:
      'Notice the cluster of pale cauliflower-like tufts (Arachnoid Granulations / Pacchionian bodies) protruding alongside the Superior Sagittal Sinus, pitting the inner table of the parietal bones (foveolae granulares).',
    clinicalPearl:
      'CSF produced by choroid plexus circulates in the Subarachnoid Space (Cisterna Magna, Prepontine, Interpeduncular) and is resorbed one-way via Arachnoid Granulations into the Superior Sagittal Sinus! Rupture of a Berry aneurysm at the Circle of Willis causes Subarachnoid Hemorrhage ("worst headache of my life" + nuchal rigidity + xanthochromia).',
    contents: [
      { structure: 'Cerebrospinal fluid (CSF) in subarachnoid space & cisterns', type: 'Other' },
      { structure: 'Circle of Willis & cerebral arteries + Bridging veins', type: 'Artery' },
    ],
    partsAndFeatures: [
      'Bridges over sulci (unlike Pia Mater)',
      'Arachnoid granulations (Pacchionian bodies): Resorb CSF into Superior Sagittal Sinus',
      'Subarachnoid cisterns: Cisterna magna, Pontine, Interpeduncular, Quadrigeminal',
    ],
    pinPosition: [0.068, 0.99, 0.02],
    pinNormal: [0.45, 0.88, 0.0],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'men_pia',
    name: 'Pia Mater & Perivascular (Virchow-Robin) Spaces',
    latinName: 'Pia mater encephali',
    category: 'meninges',
    subgroup: 'Cranial Meninges & Dural Folds',
    highYield: false,
    colorHex: '#7DD3FC',
    summary:
      'Microscopic, highly vascular innermost meningeal membrane intimately adherent to the cortical surface of the brain, dipping faithfully into every sulcus and fissure.',
    identificationTip:
      'Forms the innermost microscopic boundary directly gripping the cortex and investing penetrating cortical vessels; combines with ependyma in ventricles to form the Tela Choroidea & Choroid Plexus.',
    clinicalPearl:
      'Together, Arachnoid + Pia Mater are called the Leptomeninges ("thin meninges"—inflamed in bacterial/viral leptomeningitis), whereas Dura Mater is the Pachymeninx ("thick meninges").',
    pinPosition: [0.24, 0.15, 0.30],
    pinNormal: [0.3, 0.9, 0.2],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },

  // =========================================================================
  // DURAL VENOUS SINUSES (ENDOTHELIAL-LINED, VALVELESS CHANNELS)
  // =========================================================================
  {
    id: 'sinus_sss',
    name: 'Superior Sagittal Sinus (SSS)',
    latinName: 'Sinus sagittalis superior',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#2563EB',
    summary:
      'Largest midline dural venous sinus running anteroposteriorly along the superior attached border of the Falx Cerebri beneath the sagittal suture.',
    identificationTip:
      'Look along the top arched crest of the Falx Cerebri: begins anteriorly near Foramen Cecum, widens progressively posteriorly as it receives superior cerebral bridging veins and arachnoid granulations, and empties into the Confluence of Sinuses.',
    clinicalPearl:
      'Often drains preferentially into the RIGHT Transverse Sinus. Because it drains CSF via arachnoid granulations AND superior cerebral veins, Superior Sagittal Sinus Thrombosis (hypercoagulable states, OCPs, pregnancy, dehydration) presents with severe intracranial hypertension (headache, papilledema) + bilateral parasagittal venous hemorrhagic infarcts ("empty delta sign" on CTV)!',
    contents: [
      { structure: 'Superior cerebral (bridging) veins', type: 'Vein' },
      { structure: 'Arachnoid granulations (CSF resorption)', type: 'Other' },
      { structure: 'Emissary veins (via parietal foramina & foramen cecum)', type: 'Vein' },
    ],
    pinPosition: [0.0, 1.03, 0.0],
    pinNormal: [0.25, 0.96, 0.0],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'sinus_iss_straight',
    name: 'Inferior Sagittal Sinus & Straight Sinus',
    latinName: 'Sinus sagittalis inferior et Sinus rectus',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#3B82F6',
    summary:
      'Deep midline venous drainage pathway: Inferior Sagittal Sinus runs along the free inferior edge of the Falx Cerebri and unites with the Great Cerebral Vein of Galen to form the Straight Sinus along the Falx–Tentorium junction.',
    identificationTip:
      'Look at the lower free concave edge of the Falx Cerebri (Inferior Sagittal Sinus), then follow where the bottom of the Falx meets the top midline ridge of the Tentorium Cerebelli sloping backward—that diagonal channel is the Straight Sinus!',
    clinicalPearl:
      'The Straight Sinus drains the DEEP cerebral venous system (Internal cerebral veins -> Great cerebral vein of Galen) to the Confluence of Sinuses (typically preferentially into the LEFT Transverse Sinus).',
    contents: [
      { structure: 'Great cerebral vein (of Galen) -> Straight sinus', type: 'Vein' },
      { structure: 'Inferior sagittal sinus (medial cerebral hemispheres)', type: 'Vein' },
    ],
    pinPosition: [0.0, 0.16, -0.45],
    pinNormal: [0.82, 0.57, 0.0],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'sinus_confluence',
    name: 'Confluence of Sinuses (Torcular Herophili)',
    latinName: 'Confluens sinuum',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#1D4ED8',
    summary:
      'Prominent venous junction situated immediately anterior to the Internal Occipital Protuberance where the Superior Sagittal, Straight, and Occipital sinuses converge and bifurcate into Left and Right Transverse Sinuses.',
    identificationTip:
      'Look at the inner midline back wall of the posterior cranial fossa (directly opposite the External Occipital Protuberance / Inion): where the vertical SSS, diagonal Straight Sinus, and horizontal L/R Transverse Sinuses all meet!',
    clinicalPearl:
      'Located directly deep to the External Occipital Protuberance (Inion). Occipital fractures or posterior fossa craniotomies near the Inion risk catastrophic venous hemorrhage here.',
    pinPosition: [0.0, -0.02, -0.77],
    pinNormal: [0.2, 0.35, 0.91],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'sinus_transverse_sigmoid',
    name: 'Transverse & Sigmoid Sinuses',
    latinName: 'Sinus transversus et Sinus sigmoideus',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#2563EB',
    summary:
      'Paired major venous outflow tracts: Transverse Sinuses curve laterally from the Confluence in the outer border of the Tentorium to the Asterion, then plunge downward as S-shaped Sigmoid Sinuses through the Jugular Foramen to become the Internal Jugular Veins.',
    identificationTip:
      'From the Confluence at the back midline, trace the horizontal blue channel laterally along the tentorium edge toward the ear (Transverse Sinus); behind the petrous temporal bone at Asterion, watch it bend into an S-curve dropping down into the Jugular Foramen (Sigmoid Sinus)!',
    clinicalPearl:
      'Sigmoid Sinus lies immediately posterior to the Mastoid Air Cells (separated only by a thin plate of bone!). Acute Mastoiditis can erode directly into the Sigmoid Sinus causing Sigmoid Sinus Thrombosis + septic emboli! Asterion overlies the Transverse–Sigmoid junction.',
    contents: [
      { structure: 'Receives Superior Petrosal Sinus at Transverse–Sigmoid junction', type: 'Vein' },
      { structure: 'Exits Jugular Foramen to form Internal Jugular Vein (IJV)', type: 'Vein' },
    ],
    pinPosition: [0.45, -0.03, -0.49],
    pinNormal: [-0.55, 0.55, 0.62],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'sinus_cavernous',
    name: 'Cavernous Sinus',
    latinName: 'Sinus cavernosus',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#1E40AF',
    summary:
      'Paired trabeculated venous plexuses flanking the body of the sphenoid and Sella Turcica, extending from the Superior Orbital Fissure anteriorly to the Petrous Apex posteriorly.',
    identificationTip:
      'Look immediately to the left and right sides of the Sella Turcica (hypophyseal fossa) in the middle cranial fossa—connected across the midline by Anterior and Posterior Intercavernous Sinuses.',
    clinicalPearl:
      'HIGHEST-YIELD SINUS ON EXAMS! INSIDE lumen (medial): Internal Carotid Artery + Sympathetic plexus + ABDUCENS NERVE (CN VI — most medial & ONLY CN inside the lumen -> FIRST nerve affected in cavernous sinus thrombosis or ICA aneurysm = loss of lateral gaze!). LATERAL WALL (Superior to Inferior): CN III, CN IV, CN V1, CN V2 ("O TOM CAT"). Danger Triangle of Face -> Facial vein -> Superior ophthalmic vein -> Cavernous sinus thrombosis!',
    contents: [
      { structure: 'Internal Carotid Artery (ICA) + Sympathetic plexus [INSIDE lumen]', type: 'Artery' },
      { structure: 'Abducens nerve (CN VI) [INSIDE lumen — lateral to ICA, injured FIRST!]', type: 'CN' },
      { structure: 'Oculomotor nerve (CN III) [Lateral wall — top]', type: 'CN' },
      { structure: 'Trochlear nerve (CN IV) [Lateral wall]', type: 'CN' },
      { structure: 'Ophthalmic nerve (CN V1) & Maxillary nerve (CN V2) [Lateral wall — bottom]', type: 'CN' },
    ],
    pinPosition: [0.145, 0.125, 0.235],
    pinNormal: [0.45, 0.88, 0.1],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
  {
    id: 'sinus_petrosal',
    name: 'Superior & Inferior Petrosal Sinuses',
    latinName: 'Sinus petrosus superior et inferior',
    category: 'sinus',
    subgroup: 'Dural Venous Sinuses',
    highYield: true,
    colorHex: '#60A5FA',
    summary:
      'Paired posterior drainage channels of the Cavernous Sinus: Superior Petrosal Sinus runs along the superior crest of the petrous ridge to the Transverse–Sigmoid junction; Inferior Petrosal Sinus runs in the petroclival groove directly to the Jugular Foramen / IJV.',
    identificationTip:
      'Trace backward from the Cavernous Sinus along the petrous temporal bone: Superior Petrosal rides along the sharp top ridge (where Tentorium attaches), while Inferior Petrosal runs lower along the seam between Petrous Temporal and Clivus straight into the Jugular Foramen!',
    clinicalPearl:
      'Inferior Petrosal Sinus passes beneath the petroclinoid (Gruber) ligament through Dorello Canal alongside CN VI—and is the clinical sampling site (Bilateral Inferior Petrosal Sinus Sampling, BIPSS) to diagnose pituitary Cushing disease! Superior Petrosal Sinus drains the cavernous sinus to the sigmoid/transverse sinus.',
    contents: [
      { structure: 'Drains Cavernous Sinus -> Transverse–Sigmoid junction (Superior Petrosal)', type: 'Vein' },
      { structure: 'Drains Cavernous Sinus -> Internal Jugular Vein via Jugular Foramen (Inferior Petrosal)', type: 'Vein' },
    ],
    pinPosition: [0.33, 0.03, -0.08],
    pinNormal: [0.3, 0.9, 0.3],
    recommendedView: 'meninges',
    requiresCutaway: true,
  },
];
