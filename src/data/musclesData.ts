import { AnatomyItem } from '../types/anatomy';

export const MUSCLES_DATA: AnatomyItem[] = [
  // =========================================================================
  // SCALP & FACIAL EXPRESSION (CN VII)
  // =========================================================================
  {
    id: 'muscle_occipitofrontalis',
    name: 'Occipitofrontalis (Frontalis & Occipitalis + Galea Aponeurotica)',
    latinName: 'Musculus occipitofrontalis',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#C95A5A',
    summary:
      'Epicranial muscle consisting of paired frontal and occipital bellies connected across the calvaria by the tough tendinous galea aponeurotica (Layer 3 of SCALP).',
    identificationTip:
      'Covers the cranial vault: Frontalis has NO bony attachment anteriorly (inserts into eyebrow skin), while Occipitalis arises from the highest nuchal line and mastoid.',
    clinicalPearl:
      'SCALP Mnemonic: Skin, Connective tissue (dense vascular—bleeds profusely!), Aponeurosis (galea—gaping wounds if cut transversely!), Loose areolar tissue ("danger area of scalp"—emissary veins spread infection to dural venous sinuses & black eye hematoma!), Pericranium.',
    muscleDetails: {
      origin: 'Frontal belly: Epicranial aponeurosis (galea). Occipital belly: Lateral 2/3 of superior nuchal line & mastoid process.',
      insertion: 'Frontal belly: Skin of eyebrows & root of nose. Occipital belly: Epicranial aponeurosis.',
      action: 'Frontalis elevates eyebrows & wrinkles forehead (surprise); Occipitalis retracts scalp posteriorly.',
      innervation: 'Facial nerve (CN VII): Temporal branches (frontalis) & Posterior auricular branch (occipitalis).',
      bloodSupply: 'Supraorbital, Supratrochlear, Superficial temporal, & Occipital arteries.',
      layerOrTriangle: 'SCALP Layer 3 (Aponeurotic layer)',
    },
    pinPosition: [0.259, 0.579, 0.839],
    pinNormal: [0.25, 0.7, 0.66],
    recommendedView: 'anterior',
  },
  {
    id: 'muscle_orbicularis_oculi',
    name: 'Orbicularis Oculi',
    latinName: 'Musculus orbicularis oculi',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#D16D6A',
    summary:
      'Sphincter muscle encircling the orbital rim and eyelids with palpebral (gentle blinking) and orbital (tight squinting) parts.',
    identificationTip:
      'Concentric circular muscle ring surrounding the entire orbital margin.',
    clinicalPearl:
      'Efferent limb of the corneal blink reflex (afferent = CN V1; efferent = CN VII). In Bell palsy, paralysis prevents eyelid closure (lagophthalmos), risking corneal ulceration.',
    muscleDetails: {
      origin: 'Medial orbital margin, medial palpebral ligament, lacrimal bone.',
      insertion: 'Skin around orbital margin, tarsal plates, lateral palpebral raphe.',
      action: 'Closes eyelids (palpebral = gentle blink; orbital = forced tight closure) & aids tear drainage into lacrimal sac.',
      innervation: 'Facial nerve (CN VII) — Temporal & Zygomatic branches.',
      bloodSupply: 'Facial & Superficial temporal arteries; Ophthalmic branches.',
      layerOrTriangle: 'Facial Expression (Periorbital)',
    },
    pinPosition: [0.278, 0.098, 0.775],
    pinNormal: [0.25, 0.1, 0.96],
    recommendedView: 'anterior',
  },
  {
    id: 'muscle_orbicularis_oris',
    name: 'Orbicularis Oris',
    latinName: 'Musculus orbicularis oris',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#CC6262',
    summary:
      'Complex circular sphincter muscle forming the bulk of the lips, intertwining with buccinator and perioral muscles at the modiolus.',
    identificationTip:
      'Encircles the oral fissure/mouth opening.',
    clinicalPearl:
      'Tested on CN VII exam by asking the patient to puff out cheeks or pucker lips ("whistle").',
    muscleDetails: {
      origin: 'Medial maxilla & mandible, deep surface of perioral skin, modiolus (angle of mouth).',
      insertion: 'Mucous membrane and skin of upper and lower lips.',
      action: 'Closes, compresses, and protrudes lips (kissing, whistling, articulation).',
      innervation: 'Facial nerve (CN VII) — Buccal & Marginal mandibular branches.',
      bloodSupply: 'Superior & Inferior labial branches of Facial artery.',
      layerOrTriangle: 'Facial Expression (Perioral)',
    },
    pinPosition: [0.15, -0.5, 0.865],
    pinNormal: [0.2, 0.0, 0.98],
    recommendedView: 'anterior',
  },
  {
    id: 'muscle_buccinator',
    name: 'Buccinator',
    latinName: 'Musculus buccinator',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#B85454',
    summary:
      'Deep horizontal cheek muscle forming the muscular wall of the cheek; accessory muscle of mastication that keeps food between molars.',
    identificationTip:
      'Spans horizontally between the upper/lower molar alveolar processes and the angle of the mouth, pierced by the parotid (Stensen) duct opposite the 2nd upper molar!',
    clinicalPearl:
      'Often tested: pierced by the PAROTID DUCT! Innervated by CN VII (buccal branch)—NOT CN V3, even though the sensory buccal branch of V3 passes right over it!',
    muscleDetails: {
      origin: 'Alveolar processes of maxilla & mandible (molar region), Pterygomandibular raphe.',
      insertion: 'Angle of mouth (modiolus), blending with orbicularis oris.',
      action: 'Compresses cheek against molar teeth during chewing (prevents pocketing of food); expels air when blowing/whistling.',
      innervation: 'Facial nerve (CN VII) — Buccal branches.',
      bloodSupply: 'Buccal branch of Maxillary artery & Facial artery.',
      layerOrTriangle: 'Facial Expression (Cheek)',
    },
    pinPosition: [0.335, -0.51, 0.527],
    pinNormal: [0.75, 0.0, 0.65],
    recommendedView: 'lateral',
  },
  {
    id: 'muscle_zygomaticus',
    name: 'Zygomaticus Major & Minor (+ Levators & Depressors)',
    latinName: 'Musculus zygomaticus major et minor',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#C96868',
    summary:
      'Diagonal smiling muscles descending from the zygomatic bone to the upper lip and angle of mouth (modiolus), paired with facial elevators/depressors.',
    identificationTip:
      'Follow the ribbon-like diagonal straps running from the cheek prominence (zygomatic arch/bone) downward and medially to the corner of the mouth.',
    clinicalPearl:
      'Loss of tone in CN VII palsy causes flattening of the nasolabial fold and drooping of the corner of the mouth on the affected side.',
    muscleDetails: {
      origin: 'Lateral surface of zygomatic bone.',
      insertion: 'Angle of mouth / modiolus (Major) & skin of upper lip (Minor).',
      action: 'Elevates and draws angle of mouth superolaterally (smiling).',
      innervation: 'Facial nerve (CN VII) — Zygomatic & Buccal branches.',
      bloodSupply: 'Superior labial branch of Facial artery.',
      layerOrTriangle: 'Facial Expression (Midface)',
    },
    pinPosition: [0.377, -0.436, 0.662],
    pinNormal: [0.55, 0.0, 0.83],
    recommendedView: 'anterior',
  },
  {
    id: 'muscle_platysma',
    name: 'Platysma',
    latinName: 'Musculus platysma',
    category: 'muscle',
    subgroup: 'Scalp & Facial Expression',
    muscleGroup: 'scalp',
    highYield: true,
    colorHex: '#BD6464',
    summary:
      'Broad, paper-thin subcutaneous sheet of muscle spanning the superficial fascia of the anterior neck up over the mandible to the lower face.',
    identificationTip:
      'Most superficial muscular layer of the anterior neck, lying directly in the subcutaneous tissue ABOVE the investing deep cervical fascia and external jugular vein!',
    clinicalPearl:
      'Innervated by the cervical branch of CN VII. Surgeons carefully preserve or re-approximate platysma in anterior neck approaches to protect the underlying external jugular vein and marginal mandibular nerve.',
    muscleDetails: {
      origin: 'Superficial fascia over pectoralis major and deltoid (infraclavicular/supraclavicular regions).',
      insertion: 'Inferior border of mandible, skin of cheek, angle of mouth & orbicularis oris.',
      action: 'Draws corners of mouth inferiorly & widens mouth (grimace); tenses skin of neck.',
      innervation: 'Facial nerve (CN VII) — Cervical branch.',
      bloodSupply: 'Submental (from facial a.) & Suprascapular arteries.',
      layerOrTriangle: 'Superficial Neck Fascia',
    },
    pinPosition: [0.349, -1.289, 0.325],
    pinNormal: [0.5, 0.0, 0.85],
    recommendedView: 'neck',
  },

  // =========================================================================
  // MUSCLES OF MASTICATION (CN V3 — Mandibular Nerve)
  // =========================================================================
  {
    id: 'muscle_temporalis',
    name: 'Temporalis',
    latinName: 'Musculus temporalis',
    category: 'muscle',
    subgroup: 'Mastication',
    muscleGroup: 'mastication',
    highYield: true,
    colorHex: '#B84A4A',
    summary:
      'Large, fan-shaped muscle filling the temporal fossa; its powerful converging tendon passes DEEP to the zygomatic arch to insert onto the coronoid process of the mandible.',
    identificationTip:
      'Broad fan filling the side of the cranium below the inferior temporal line, narrowing to dive underneath the zygomatic arch.',
    clinicalPearl:
      'Anterior vertical fibers ELEVATE the mandible; posterior horizontal fibers RETRACT the mandible (the ONLY mastication muscle that strongly retracts!). Supplied by deep temporal nerves (CN V3).',
    muscleDetails: {
      origin: 'Floor of temporal fossa (frontal, parietal, temporal, sphenoid bones) up to inferior temporal line & deep temporal fascia.',
      insertion: 'Apex and medial surface of Coronoid process + anterior border of mandibular ramus.',
      action: 'Elevates mandible (closes jaw); posterior fibers retract mandible.',
      innervation: 'Mandibular nerve (CN V3) — Deep temporal branches.',
      bloodSupply: 'Deep temporal arteries (from 2nd part of maxillary a.) & Middle temporal artery.',
      layerOrTriangle: 'Temporal Fossa',
    },
    pinPosition: [0.682, 0.141, 0.04],
    pinNormal: [0.98, 0.2, 0.0],
    recommendedView: 'lateral',
  },
  {
    id: 'muscle_masseter',
    name: 'Masseter',
    latinName: 'Musculus masseter',
    category: 'muscle',
    subgroup: 'Mastication',
    muscleGroup: 'mastication',
    highYield: true,
    colorHex: '#C44545',
    summary:
      'Thick, rectangular, extremely powerful jaw-closing muscle spanning from the zygomatic arch down to the lateral surface of the mandibular ramus and angle.',
    identificationTip:
      'Quadrangular muscle covering the outer side of the mandibular ramus just anterior to the parotid gland; easily palpated when clenching teeth.',
    clinicalPearl:
      'Together with Medial Pterygoid, forms a muscular "sling" around the mandibular angle. Crossed superficially by the parotid duct and facial nerve branches.',
    muscleDetails: {
      origin: 'Inferior border and medial surface of Maxillary process of zygomatic bone & Zygomatic arch.',
      insertion: 'Lateral surface of mandibular ramus and angle (tuberosity).',
      action: 'Elevates mandible (powerful bite closure); superficial fibers assist slightly in protrusion.',
      innervation: 'Mandibular nerve (CN V3) — Masseteric nerve (passes through mandibular notch).',
      bloodSupply: 'Masseteric artery (from 2nd part of maxillary a.).',
      layerOrTriangle: 'Lateral Mandibular Ramus',
    },
    pinPosition: [0.512, -0.478, 0.209],
    pinNormal: [0.98, 0.0, 0.2],
    recommendedView: 'lateral',
  },
  {
    id: 'muscle_medial_pterygoid',
    name: 'Medial Pterygoid',
    latinName: 'Musculus pterygoideus medialis',
    category: 'muscle',
    subgroup: 'Mastication',
    muscleGroup: 'mastication',
    highYield: true,
    colorHex: '#A63C4A',
    summary:
      'Deep counterpart to the masseter on the MEDIAL side of the mandibular ramus, running downward and posteriorly from the pterygoid fossa to the medial mandibular angle.',
    identificationTip:
      'Located deep inside the infratemporal fossa (use X-Ray or Inferior view): forms the inner half of the masseteric-pterygoid sling around the angle of the jaw.',
    clinicalPearl:
      'Notice the classic parallel fiber direction: Masseter (outside) and Medial Pterygoid (inside) both run down-and-back to ELEVATE the mandible.',
    muscleDetails: {
      origin: 'Deep head: Medial surface of lateral pterygoid plate & pyramidal process of palatine bone. Superficial head: Maxillary tuberosity.',
      insertion: 'Medial surface of mandibular ramus and angle (inferior to mandibular foramen).',
      action: 'Elevates mandible; assists in protrusion and alternating side-to-side grinding.',
      innervation: 'Mandibular nerve (CN V3) — Nerve to medial pterygoid.',
      bloodSupply: 'Pterygoid branches of Maxillary artery.',
      layerOrTriangle: 'Infratemporal Fossa',
    },
    pinPosition: [0.348, -0.477, 0.194],
    pinNormal: [-0.8, 0.0, 0.5],
    recommendedView: 'inferior',
    requiresHideMandible: false,
  },
  {
    id: 'muscle_lateral_pterygoid',
    name: 'Lateral Pterygoid (Superior & Inferior Heads)',
    latinName: 'Musculus pterygoideus lateralis',
    category: 'muscle',
    subgroup: 'Mastication',
    muscleGroup: 'mastication',
    highYield: true,
    colorHex: '#D15B3E',
    summary:
      'Horizontal cone-shaped muscle running posteriorly in the upper infratemporal fossa—the ONLY muscle of mastication that DEPRESSES (opens) and strongly PROTRUDES the mandible!',
    identificationTip:
      'Look horizontally deep to the coronoid process/mandibular notch (use X-Ray mode): runs straight back from the lateral surface of the lateral pterygoid plate to the TMJ capsule and neck of mandibular condyle.',
    clinicalPearl:
      'EXAM FAVORITE: Unilateral CN V3 palsy causes the jaw to deviate TOWARD the paralyzed side when opening, because the intact contralateral lateral pterygoid pushes the jaw across! Maxillary artery passes either superficial or deep to it.',
    muscleDetails: {
      origin: 'Superior head: Infratemporal surface & crest of greater wing of sphenoid. Inferior head: Lateral surface of lateral pterygoid plate.',
      insertion: 'Pterygoid fovea on neck of mandibular condyle + TMJ articular disc & capsule.',
      action: 'Bilateral: PROTRUDES & DEPRESSES mandible (opens jaw by pulling condyle & disc forward onto articular tubercle). Unilateral: deviates chin to opposite side (grinding).',
      innervation: 'Mandibular nerve (CN V3) — Nerve to lateral pterygoid.',
      bloodSupply: 'Pterygoid branches of Maxillary artery.',
      layerOrTriangle: 'Infratemporal Fossa',
    },
    pinPosition: [0.383, -0.23, 0.153],
    pinNormal: [0.8, 0.2, 0.5],
    recommendedView: 'lateral',
  },

  // =========================================================================
  // SUPRAHYOID & INFRAHYOID NECK MUSCLES
  // =========================================================================
  {
    id: 'muscle_digastric',
    name: 'Digastric (Anterior & Posterior Bellies)',
    latinName: 'Musculus digastricus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B54E4E',
    summary:
      'Two-bellied sling muscle bound to the hyoid bone by an intermediate fibrous sling; forms the inferior border of the submandibular triangle.',
    identificationTip:
      'Look underneath the jawline: Anterior belly runs forward from hyoid to digastric fossa of chin; Posterior belly sweeps backward to the mastoid notch.',
    clinicalPearl:
      'DUAL INNERVATION (Embryology Favorite!): Anterior belly = 1st pharyngeal arch -> CN V3 (mylohyoid nerve). Posterior belly = 2nd pharyngeal arch -> CN VII!',
    muscleDetails: {
      origin: 'Anterior belly: Digastric fossa of mandible. Posterior belly: Mastoid notch of temporal bone.',
      insertion: 'Intermediate tendon tethered to body and greater horn of Hyoid bone via fibrous sling.',
      action: 'Depresses mandible against resistance; elevates & steadies hyoid bone during swallowing/speaking.',
      innervation: 'Anterior belly: Nerve to mylohyoid (CN V3). Posterior belly: Digastric branch of Facial nerve (CN VII).',
      bloodSupply: 'Submental a. (anterior) & Posterior auricular / Occipital aa. (posterior).',
      layerOrTriangle: 'Submandibular & Submental Triangles',
    },
    pinPosition: [0.262, -0.763, 0.139],
    pinNormal: [0.4, -0.8, 0.4],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_mylohyoid',
    name: 'Mylohyoid',
    latinName: 'Musculus mylohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#AD5757',
    summary:
      'Flat, triangular muscular sling forming the true muscular FLOOR of the oral cavity (diaphragma oris), supporting the tongue and sublingual gland.',
    identificationTip:
      'Look just deep (superior) to the anterior belly of digastric between the inner mandibular arch and the hyoid bone, joined at a midline fibrous raphe.',
    clinicalPearl:
      'Defines the anatomical boundary between the sublingual space (above) and submandibular space (below). Ludwig angina (floor-of-mouth cellulitis from mandibular molar infection) spreads here and can push the tongue upward to obstruct the airway!',
    muscleDetails: {
      origin: 'Mylohyoid line on medial surface of mandible.',
      insertion: 'Midline mylohyoid raphe & anterior body of hyoid bone.',
      action: 'Elevates hyoid bone, floor of mouth, and tongue during swallowing & speech; assists in depressing mandible.',
      innervation: 'Nerve to mylohyoid (from inferior alveolar nerve, CN V3).',
      bloodSupply: 'Submental artery & Mylohyoid branch of inferior alveolar artery.',
      layerOrTriangle: 'Floor of Mouth / Submandibular Triangle',
    },
    pinPosition: [0.16, -0.869, 0.398],
    pinNormal: [0.0, -0.9, 0.4],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_stylohyoid',
    name: 'Stylohyoid',
    latinName: 'Musculus stylohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B85A5A',
    summary:
      'Slender muscle descending along the upper border of the posterior digastric belly, splitting around the intermediate digastric tendon to attach to the hyoid.',
    identificationTip:
      'Follow the styloid process downward and forward toward the junction of the body and greater horn of the hyoid.',
    clinicalPearl:
      'Derived from 2nd pharyngeal arch (CN VII). Its distal tendon characteristically splits to straddle the intermediate tendon of digastric.',
    muscleDetails: {
      origin: 'Posterior border of styloid process of temporal bone.',
      insertion: 'Body of hyoid bone (at junction with greater horn).',
      action: 'Elevates and retracts hyoid bone, elongating floor of mouth during swallowing.',
      innervation: 'Facial nerve (CN VII) — Stylohyoid branch.',
      bloodSupply: 'Occipital & Facial arteries.',
      layerOrTriangle: 'Suprahyoid / Carotid Boundary',
    },
    pinPosition: [0.302, -0.676, 0.138],
    pinNormal: [0.7, -0.5, 0.5],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_geniohyoid',
    name: 'Geniohyoid',
    latinName: 'Musculus geniohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#A84E5E',
    summary:
      'Short paired strap-like muscle lying superior to the mylohyoid (inside the floor of mouth), pulling the hyoid anterosuperiorly.',
    identificationTip:
      'Situated directly on top of the mylohyoid next to the midline, running from the inner chin (inferior mental spine) straight back to the hyoid body.',
    clinicalPearl:
      'HIGH-YIELD INNERVATION: Innervated by C1 fibers hitchhiking along the hypoglossal nerve (CN XII)—NOT true CN XII fibers! (Remember "G" and "T": Geniohyoid & Thyrohyoid = C1 via CN XII).',
    muscleDetails: {
      origin: 'Inferior mental spine (genial tubercle) on inner mandibular symphysis.',
      insertion: 'Anterior surface of body of hyoid bone.',
      action: 'Pulls hyoid anterosuperiorly, shortening floor of mouth and widening pharynx; depresses mandible.',
      innervation: 'C1 spinal nerve fibers traveling via Hypoglossal nerve (CN XII).',
      bloodSupply: 'Sublingual branch of Lingual artery.',
      layerOrTriangle: 'Suprahyoid (Deep Floor of Mouth)',
    },
    pinPosition: [0.04, -0.878, 0.525],
    pinNormal: [0.0, 0.5, 0.86],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_infrahyoid_straps',
    name: 'Infrahyoid (Strap) Muscles: Sternohyoid, Omohyoid, Sternothyroid, Thyrohyoid',
    latinName: 'Musculi infrahyoidei',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B25252',
    summary:
      'Four ribbon-like "strap" muscles anchoring the hyoid bone and larynx inferiorly to the sternum, clavicle, and scapula inside the muscular triangle.',
    identificationTip:
      'Superficial layer = Sternohyoid (medial) & Omohyoid (lateral, 2 bellies crossed by SCM). Deep layer = Sternothyroid (below thyroid cartilage) & Thyrohyoid (above thyroid cartilage to hyoid).',
    clinicalPearl:
      'Innervation rule: ALL strap muscles except Thyrohyoid are innervated by Ansa Cervicalis (C1–C3)! Thyrohyoid is innervated by C1 via CN XII. Surgeons split the midline avascular linea alba between left/right strap muscles for thyroidectomy/tracheostomy.',
    muscleDetails: {
      origin: 'Manubrium of sternum & medial clavicle (Sternohyoid/Sternothyroid); Superior border of scapula (Omohyoid); Oblique line of thyroid cartilage (Thyrohyoid).',
      insertion: 'Body/greater horn of Hyoid bone (Sternohyoid, Omohyoid, Thyrohyoid) or Oblique line of thyroid cartilage (Sternothyroid).',
      action: 'Depress hyoid and larynx after swallowing (reopening airway) & stabilize hyoid for suprahyoid action; Thyrohyoid elevates larynx.',
      innervation: 'Ansa cervicalis (C1–C3) for Sternohyoid, Sternothyroid, Omohyoid; C1 via CN XII for Thyrohyoid.',
      bloodSupply: 'Superior & Inferior thyroid arteries.',
      layerOrTriangle: 'Muscular Triangle (Anterior Neck)',
    },
    pinPosition: [0.046, -1.305, 0.288],
    pinNormal: [0.3, 0.0, 0.95],
    recommendedView: 'neck',
  },

  // =========================================================================
  // LATERAL, ANTERIOR & POSTERIOR NECK MUSCLES
  // =========================================================================
  {
    id: 'muscle_scm',
    name: 'Sternocleidomastoid (SCM)',
    latinName: 'Musculus sternocleidomastoideus',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#C74B4B',
    summary:
      'Prominent oblique two-headed muscle running diagonally across the side of the neck from sternum & clavicle up to the mastoid process; divides the neck into Anterior and Posterior triangles.',
    identificationTip:
      'Look for the unmistakable thick muscular band sweeping from the manubrium (sternal head) and medial clavicle (clavicular head) obliquely up and back to the mastoid process and superior nuchal line.',
    clinicalPearl:
      'Actions: Unilateral contraction tilts head to IPSILATERAL side and rotates chin to CONTRALATERAL side! Bilateral contraction flexes lower neck / extends atlanto-occipital joint. Deep to SCM lies the Carotid Sheath (CCA/ICA, IJV, Vagus CN X). Erb point (punctum nervosum) emerges at its posterior midpoint!',
    muscleDetails: {
      origin: 'Sternal head: Anterior manubrium. Clavicular head: Superior medial 1/3 of clavicle.',
      insertion: 'Lateral surface of Mastoid process & lateral half of Superior nuchal line.',
      action: 'Unilateral: Ipsilateral lateral flexion + Contralateral rotation of head. Bilateral: Flexes neck / elevates sternum in forced inspiration.',
      innervation: 'Motor: Spinal Accessory nerve (CN XI). Proprioception: C2–C3 ventral rami.',
      bloodSupply: 'Occipital & Superior thyroid arteries.',
      layerOrTriangle: 'Divides Anterior & Posterior Neck Triangles',
    },
    pinPosition: [0.428, -1.208, 0.126],
    pinNormal: [0.85, 0.0, 0.5],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_trapezius',
    name: 'Trapezius (Upper / Descending Fibers)',
    latinName: 'Musculus trapezius',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B84646',
    summary:
      'Broad triangular superficial muscle of the upper back and posterior neck forming the posterior boundary of the posterior cervical triangle.',
    identificationTip:
      'Follow the posterior triangle backward to the anterior border of this massive fan running from the EOP and ligamentum nuchae out to the lateral clavicle and acromion.',
    clinicalPearl:
      'CN XI (Spinal Accessory Nerve) courses superficially across the floor of the Posterior Triangle between SCM and Trapezius—highly vulnerable during lymph node biopsy! Injury causes ipsilateral shoulder droop and inability to abduct arm >90°.',
    muscleDetails: {
      origin: 'External occipital protuberance (EOP), medial 1/3 superior nuchal line, ligamentum nuchae, spinous processes C7–T12.',
      insertion: 'Lateral 1/3 of clavicle, acromion, and spine of scapula.',
      action: 'Upper fibers elevate and upwardly rotate scapula (shrugging); extends & laterally flexes head when scapula is fixed.',
      innervation: 'Motor: Spinal Accessory nerve (CN XI). Proprioception: C3–C4 ventral rami.',
      bloodSupply: 'Transverse cervical artery (superficial branch).',
      layerOrTriangle: 'Posterior border of Posterior Neck Triangle',
    },
    pinPosition: [0.31, -1.027, -0.561],
    pinNormal: [0.7, 0.2, -0.68],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_scalenes',
    name: 'Scalene Muscles (Anterior, Middle & Posterior)',
    latinName: 'Musculi scaleni (anterior, medius, posterior)',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#A64D58',
    summary:
      'Three deep lateral neck muscles descending obliquely from the cervical transverse processes to the 1st and 2nd ribs, forming the floor of the posterior triangle.',
    identificationTip:
      'Look deep to the SCM in the lower lateral neck: Anterior & Middle scalenes insert onto the 1st rib (creating the Interscalene Triangle between them), while Posterior scalene continues to the 2nd rib.',
    clinicalPearl:
      'CRITICAL RELATIONS: The Brachial Plexus trunks + Subclavian ARTERY pass BETWEEN Anterior and Middle scalenes (interscalene triangle—site of Thoracic Outlet Syndrome & interscalene nerve block). The Subclavian VEIN and Phrenic nerve (C3–C5 keeps diaphragm alive!) lie ANTERIOR to Anterior Scalene!',
    muscleDetails: {
      origin: 'Anterior & posterior tubercles of transverse processes of C2–C7 vertebrae.',
      insertion: 'Anterior & Middle scalenes: 1st rib (scalene tubercle). Posterior scalene: 2nd rib.',
      action: 'Flexes & laterally bends neck; elevates 1st and 2nd ribs during forced inspiration.',
      innervation: 'Cervical spinal nerves (Ventral rami C3–C8).',
      bloodSupply: 'Ascending cervical & Inferior thyroid arteries.',
      layerOrTriangle: 'Posterior Triangle Floor / Interscalene Triangle',
    },
    pinPosition: [0.304, -1.3, -0.031],
    pinNormal: [0.9, 0.0, 0.4],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_suboccipital_posterior',
    name: 'Posterior Neck & Suboccipital Triangle (Splenius, Semispinalis, Suboccipitals)',
    latinName: 'Musculi suboccipitales et Splenius capitis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#9E4444',
    summary:
      'Deep postural extensors and rotators of the head (Splenius capitis, Semispinalis capitis, and the 4 Suboccipital muscles beneath the occiput framing C1/C2).',
    identificationTip:
      'Peel away upper trapezius posteriorly: Splenius capitis ("bandage" muscle) runs superolaterally to the mastoid/nuchal line; deep to Semispinalis capitis lies the Suboccipital triangle bounded by Rectus capitis posterior major, Obliquus capitis superior, and Obliquus capitis inferior.',
    clinicalPearl:
      'SUBOCCIPITAL TRIANGLE CONTENTS: Vertebral artery (3rd part looping over C1 posterior arch to enter foramen magnum) + Suboccipital nerve (Dorsal ramus of C1 — purely motor!). Note Greater Occipital Nerve (C2 dorsal ramus) emerges BELOW Obliquus capitis inferior and pierces Semispinalis capitis (occipital neuralgia!).',
    muscleDetails: {
      origin: 'Ligamentum nuchae & C7–T3 spinous processes (Splenius); C1 posterior tubercle / C2 spinous & transverse processes (Suboccipitals).',
      insertion: 'Mastoid process & superior/inferior nuchal lines of occipital bone.',
      action: 'Extends head at atlanto-occipital joint; rotates head ipsilaterally ("No" rotation at C1–C2).',
      innervation: 'Dorsal rami of cervical spinal nerves (Suboccipital nerve C1 for triangle; C2–C6 for Splenius/Semispinalis).',
      bloodSupply: 'Occipital & Vertebral arteries.',
      layerOrTriangle: 'Suboccipital Triangle / Deep Posterior Neck',
    },
    pinPosition: [0.269, -0.701, -0.486],
    pinNormal: [0.3, 0.0, -0.95],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_prevertebral',
    name: 'Prevertebral Muscles (Longus Capitis, Longus Colli, Rectus Capitis Anterior)',
    latinName: 'Musculi prevertebrales',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#944D5A',
    summary:
      'Deep anterior cervical flexors lying directly on the anterior vertebral bodies behind the pharynx and retropharyngeal space, covered by prevertebral fascia.',
    identificationTip:
      'Located directly anterior to the cervical vertebral bodies and basilar occipital bone, deep behind the carotid sheath and esophagus.',
    clinicalPearl:
      'Covered by the prevertebral layer of deep cervical fascia, which extends laterally as the axillary sheath and separates the retropharyngeal ("danger") space from the spine.',
    muscleDetails: {
      origin: 'Anterior tubercles of cervical transverse processes & vertebral bodies C3–T3.',
      insertion: 'Basilar part of occipital bone (clivus inferiorly) & anterior arch of C1.',
      action: 'Flexes the head and cervical spine anteriorly.',
      innervation: 'Ventral rami of cervical spinal nerves (C1–C6).',
      bloodSupply: 'Ascending pharyngeal & Vertebral arteries.',
      layerOrTriangle: 'Prevertebral Compartment',
    },
    pinPosition: [0.143, -0.938, 0.017],
    pinNormal: [0.0, 0.0, 1.0],
    recommendedView: 'neck',
  },
];
