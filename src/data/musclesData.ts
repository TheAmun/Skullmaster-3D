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
  // =========================================================================
  // INFRAHYOID (STRAP) MUSCLES — DIVIDED INDIVIDUALLY
  // =========================================================================
  {
    id: 'muscle_sternohyoid',
    name: 'Sternohyoid',
    latinName: 'Musculus sternohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#BA5454',
    summary:
      'Thin, superficial medial ribbon-like strap muscle running vertically from the posterior manubrium and sternoclavicular joint straight up to the hyoid body.',
    identificationTip:
      'Most superficial and medial of the infrahyoid strap muscles flanking the midline trachea inside the muscular triangle.',
    clinicalPearl:
      'Together with the contralateral sternohyoid, defines the avascular midline raphe (linea alba) incised between the strap muscles during tracheostomy or thyroidectomy. Innervated by Ansa Cervicalis (C1–C3).',
    muscleDetails: {
      origin: 'Posterior surface of manubrium of sternum, sternoclavicular joint ligament, & medial end of clavicle.',
      insertion: 'Inferior border of body of hyoid bone.',
      action: 'Depresses hyoid bone and larynx after swallowing and phonation.',
      innervation: 'Ansa cervicalis (C1–C3 ventral rami).',
      bloodSupply: 'Superior & Inferior thyroid arteries.',
      layerOrTriangle: 'Muscular Triangle (Superficial Strap)',
    },
    pinPosition: [0.098, -1.547, 0.238],
    pinNormal: [0.3, 0.0, 0.95],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_omohyoid',
    name: 'Omohyoid (Superior & Inferior Bellies)',
    latinName: 'Musculus omohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#C45B4D',
    summary:
      'Two-bellied strap muscle joined by an intermediate tendon anchored to the clavicle by a fascial sling; its superior belly subdivides the Anterior triangle (Carotid vs Muscular), while its inferior belly subdivides the Posterior triangle (Occipital vs Omoclavicular).',
    identificationTip:
      'Follow its oblique superior belly downward from the hyoid across the carotid sheath, passing deep to SCM to become the inferior belly sweeping toward the scapula.',
    clinicalPearl:
      'KEY TRIANGLE BOUNDARY MUSCLE! Because its intermediate tendon blends with the carotid sheath fascia, contraction helps keep the internal jugular vein patent during deep inspiration. Innervated by Ansa Cervicalis (C1–C3).',
    muscleDetails: {
      origin: 'Inferior belly: Superior border of scapula near suprascapular notch (deep to transverse scapular ligament).',
      insertion: 'Superior belly inserts onto inferior border of body of hyoid bone (lateral to sternohyoid); bellies meet at an intermediate tendon.',
      action: 'Depresses, retracts, and steadies hyoid bone; tenses deep cervical fascia over IJV.',
      innervation: 'Ansa cervicalis (C1–C3 ventral rami).',
      bloodSupply: 'Superior thyroid & Suprascapular arteries.',
      layerOrTriangle: 'Divides Carotid/Muscular & Occipital/Omoclavicular Triangles',
    },
    pinPosition: [0.185, -1.304, 0.234],
    pinNormal: [0.55, 0.0, 0.84],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_sternothyroid',
    name: 'Sternothyroid',
    latinName: 'Musculus sternothyroideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#A64D52',
    summary:
      'Deep, wide infrahyoid strap muscle lying immediately posterior (deep) to sternohyoid and draping directly over the lateral lobe of the thyroid gland.',
    identificationTip:
      'Look directly underneath the sternohyoid lower in the neck: stops at the oblique line of the thyroid cartilage rather than continuing to the hyoid bone.',
    clinicalPearl:
      'CRITICAL THYROID LANDMARK: Its upward attachment to the oblique line of the thyroid cartilage acts as a fascial ceiling—preventing an enlarging thyroid goiter from expanding superiorly (forcing retrosternal growth instead!). Also forms the direct anterior hood over the superior thyroid pole.',
    muscleDetails: {
      origin: 'Posterior surface of manubrium of sternum (inferior to sternohyoid) & 1st costal cartilage.',
      insertion: 'Oblique line on lamina of thyroid cartilage.',
      action: 'Depresses larynx (thyroid cartilage) after swallowing and draws larynx downward during low-pitched speech.',
      innervation: 'Ansa cervicalis (C1–C3 ventral rami).',
      bloodSupply: 'Superior & Inferior thyroid arteries.',
      layerOrTriangle: 'Muscular Triangle (Deep Strap — over Thyroid Gland)',
    },
    pinPosition: [0.143, -1.788, 0.204],
    pinNormal: [0.35, 0.0, 0.93],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_thyrohyoid',
    name: 'Thyrohyoid',
    latinName: 'Musculus thyrohyoideus',
    category: 'muscle',
    subgroup: 'Suprahyoid & Infrahyoid',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#AD5A5A',
    summary:
      'Short, quadrilateral deep strap muscle appearing as the upward continuation of sternothyroid spanning the thyrohyoid membrane from the thyroid cartilage to the hyoid bone.',
    identificationTip:
      'Look immediately superior to sternothyroid between the oblique line of the thyroid cartilage and the greater horn of the hyoid.',
    clinicalPearl:
      'HIGH-YIELD INNERVATION EXCEPTION: Unlike the other 3 strap muscles (Ansa cervicalis), Thyrohyoid is innervated by a separate nerve to thyrohyoid carrying C1 fibers hitchhiking on CN XII! Remember "G" & "T" = Geniohyoid & Thyrohyoid (C1 via CN XII).',
    muscleDetails: {
      origin: 'Oblique line on lamina of thyroid cartilage.',
      insertion: 'Inferior border of body and greater horn of hyoid bone.',
      action: 'Depresses hyoid bone OR, when hyoid is fixed, elevates larynx during swallowing and high-pitched phonation.',
      innervation: 'C1 spinal nerve fibers traveling via Hypoglossal nerve (CN XII — nerve to thyrohyoid).',
      bloodSupply: 'Superior thyroid artery (infrahyoid branch).',
      layerOrTriangle: 'Muscular / Carotid Boundary (Deep Strap)',
    },
    pinPosition: [0.157, -1.105, 0.22],
    pinNormal: [0.45, 0.0, 0.89],
    recommendedView: 'neck',
  },

  // =========================================================================
  // LATERAL, ANTERIOR & POSTERIOR NECK MUSCLES — DIVIDED INDIVIDUALLY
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
    pinPosition: [0.414, -1.265, 0.18],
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
    id: 'muscle_scalenus_anterior',
    name: 'Anterior Scalene (Scalenus Anterior)',
    latinName: 'Musculus scalenus anterior',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B0525E',
    summary:
      'Critical anatomical landmark of the deep lower neck descending from C3–C6 anterior tubercles to the scalene tubercle of the 1st rib, separating subclavian vein/phrenic nerve anteriorly from subclavian artery/brachial plexus posteriorly.',
    identificationTip:
      'Most anterior of the 3 scalenes, lying deep to the clavicular head of SCM and crossed vertically on its anterior surface by the Phrenic nerve ("C3, 4, 5 keeps the diaphragm alive").',
    clinicalPearl:
      'KEY NEUROVASCULAR ANCHOR: Subclavian VEIN + Phrenic Nerve lie ANTERIOR to Anterior Scalene; Subclavian ARTERY + Brachial Plexus trunks pass POSTERIOR to it through the Interscalene Triangle (Thoracic Outlet Syndrome compression site!).',
    muscleDetails: {
      origin: 'Anterior tubercles of transverse processes of C3–C6 vertebrae.',
      insertion: 'Scalene tubercle and superior surface of 1st rib (between subclavian vein and artery grooves).',
      action: 'Flexes neck anteriorly and laterally; rotates neck contralaterally; elevates 1st rib in forced inspiration.',
      innervation: 'Cervical spinal nerves (Ventral rami C4–C6).',
      bloodSupply: 'Ascending cervical artery (from thyrocervical trunk).',
      layerOrTriangle: 'Posterior Triangle Floor / Anterior Border of Interscalene Triangle',
    },
    pinPosition: [0.358, -1.41, 0.009],
    pinNormal: [0.85, 0.0, 0.52],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_scalenus_medius',
    name: 'Middle Scalene (Scalenus Medius)',
    latinName: 'Musculus scalenus medius',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#A24B58',
    summary:
      'Largest and longest of the scalene muscles forming the posterior boundary of the interscalene triangle and pierced directly by the long thoracic and dorsal scapular nerves.',
    identificationTip:
      'Broad belly immediately posterior to the Anterior Scalene (across the interscalene groove where the brachial plexus roots emerge) descending to the 1st rib.',
    clinicalPearl:
      'PIERCED BY TWO CLASSIC NERVES: Dorsal scapular nerve (C5 -> rhomboids) and upper roots (C5–C6) of the Long thoracic nerve (serratus anterior — "winged scapula" if injured!). Also forms the posterior wall of an interscalene brachial plexus block.',
    muscleDetails: {
      origin: 'Posterior tubercles of transverse processes of C2–C7 vertebrae (often C1).',
      insertion: 'Superior surface of 1st rib (posterior to subclavian artery groove).',
      action: 'Laterally flexes cervical spine; elevates 1st rib during forced inspiration.',
      innervation: 'Cervical spinal nerves (Ventral rami C3–C8).',
      bloodSupply: 'Ascending & Deep cervical arteries.',
      layerOrTriangle: 'Posterior Triangle Floor / Posterior Border of Interscalene Triangle',
    },
    pinPosition: [0.379, -1.304, -0.093],
    pinNormal: [0.92, 0.0, 0.38],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_scalenus_posterior',
    name: 'Posterior Scalene (Scalenus Posterior)',
    latinName: 'Musculus scalenus posterior',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#944552',
    summary:
      'Smallest and most posterior of the scalene muscles, distinguished by bypassing the 1st rib to insert onto the outer surface of the 2nd rib.',
    identificationTip:
      'Follow the deepest, most posterior scalene slip behind middle scalene downward past the 1st rib to the 2nd rib.',
    clinicalPearl:
      'Exam distinction: Anterior & Middle scalenes insert on the 1st rib, whereas Posterior scalene inserts on the 2nd rib! Shares fascial continuity with levator scapulae in the posterior triangle floor.',
    muscleDetails: {
      origin: 'Posterior tubercles of transverse processes of C4–C6 (lower cervical) vertebrae.',
      insertion: 'External surface of 2nd rib.',
      action: 'Laterally flexes lower neck and elevates 2nd rib during forced inspiration.',
      innervation: 'Lower cervical spinal nerves (Ventral rami C6–C8).',
      bloodSupply: 'Deep cervical & Transverse cervical arteries.',
      layerOrTriangle: 'Posterior Triangle Floor (Deep Posterolateral)',
    },
    pinPosition: [0.449, -1.473, -0.215],
    pinNormal: [0.94, 0.0, -0.34],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_splenius_capitis',
    name: 'Splenius Capitis',
    latinName: 'Musculus splenius capitis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#A64646',
    summary:
      'Broad, flat "bandage" muscle of the posterior neck sweeping superolaterally from the midline ligamentum nuchae and C7–T3 spines to the mastoid process and occipital bone, forming the upper floor of the posterior triangle.',
    identificationTip:
      'Peel away Trapezius posteriorly: its fibers run upward and outward ("V-shape") like an Ace bandage wrapping deep neck extensors, inserting right behind SCM onto the mastoid.',
    clinicalPearl:
      'Works synergistically with the CONTRALATERAL SCM to rotate the head! ("Splenius capitis rotates head to the SAME side; SCM rotates head to the OPPOSITE side"). Pierced/overlain posteriorly near its medial origin by the Greater Occipital Nerve (C2).',
    muscleDetails: {
      origin: 'Inferior half of ligamentum nuchae & spinous processes of C7–T3 (T4) vertebrae.',
      insertion: 'Lateral aspect of mastoid process & lateral 1/3 of superior nuchal line (deep to SCM).',
      action: 'Bilateral: Extends head and neck. Unilateral: Laterally flexes and rotates head to IPSILATERAL side.',
      innervation: 'Posterior (dorsal) rami of middle cervical spinal nerves (C3–C5).',
      bloodSupply: 'Occipital & Deep cervical arteries.',
      layerOrTriangle: 'Upper Floor of Posterior Triangle / Superficial Spinotransversalis',
    },
    pinPosition: [0.197, -1.196, -0.551],
    pinNormal: [0.4, 0.0, -0.92],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_splenius_cervicis',
    name: 'Splenius Cervicis',
    latinName: 'Musculus splenius cervicis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#963F42',
    summary:
      'Slender lateral/inferior companion to splenius capitis running from upper thoracic spinous processes up to the transverse processes of C1–C3 (C4) vertebrae.',
    identificationTip:
      'Located immediately inferolateral to splenius capitis deep to rhomboids and trapezius, attaching to the upper cervical transverse processes rather than the skull.',
    clinicalPearl:
      'Because it attaches to C1–C3 transverse processes, splenius cervicis contributes strongly to atlanto-axial ipsilateral head rotation without crossing the atlanto-occipital joint.',
    muscleDetails: {
      origin: 'Spinous processes of T3–T6 vertebrae.',
      insertion: 'Posterior tubercles of transverse processes of C1–C3 (or C4) vertebrae.',
      action: 'Bilateral: Extends cervical spine. Unilateral: Laterally flexes and ipsilaterally rotates upper cervical vertebrae.',
      innervation: 'Posterior (dorsal) rami of lower cervical spinal nerves (C5–C7).',
      bloodSupply: 'Deep cervical & Descending occipital branches.',
      layerOrTriangle: 'Posterior Neck (Spinotransversalis Group)',
    },
    pinPosition: [0.242, -1.803, -0.735],
    pinNormal: [0.4, 0.0, -0.92],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_semispinalis',
    name: 'Semispinalis Capitis & Cervicis',
    latinName: 'Musculus semispinalis capitis et cervicis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#9E484D',
    summary:
      'Massive vertical longitudinal muscle forming the thick muscular cushion of the back of the neck directly deep to trapezius and splenius capitis, roofing the suboccipital triangle.',
    identificationTip:
      'Visible immediately deep to splenius capitis as thick vertical columns flanking the ligamentum nuchae ascending between the superior and inferior nuchal lines.',
    clinicalPearl:
      'OCCIPITAL NEURALGIA LANDMARK: The Greater Occipital Nerve (dorsal ramus of C2) pierces Semispinalis Capitis just inferolateral to the EOP to supply posterior scalp sensation—entrapment or spasm here causes occipital headaches!',
    muscleDetails: {
      origin: 'Transverse/articular processes of C4–T6 vertebrae.',
      insertion: 'Medial area between superior and inferior nuchal lines of occipital bone (Capitis) & C2–C5 spines (Cervicis).',
      action: 'Powerful extensor of the head and cervical/thoracic spine; stabilizes atlanto-occipital posture.',
      innervation: 'Posterior (dorsal) rami of cervical spinal nerves (notably C1–C6).',
      bloodSupply: 'Deep cervical & Occipital arteries.',
      layerOrTriangle: 'Roof of Suboccipital Region (Transversospinalis)',
    },
    pinPosition: [0.168, -1.465, -0.593],
    pinNormal: [0.3, 0.0, -0.95],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_rectus_capitis_post_major',
    name: 'Rectus Capitis Posterior Major',
    latinName: 'Musculus rectus capitis posterior major',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#B54E52',
    summary:
      'Triangular suboccipital muscle rising obliquely from the C2 spinous process to the inferior nuchal line, forming the MEDIAL border of the Suboccipital Triangle.',
    identificationTip:
      'Peel away trapezius and semispinalis capitis: forms the superomedial leg of the Suboccipital Triangle connecting the bifid C2 spine up to the occiput.',
    clinicalPearl:
      'Crosses BOTH the atlanto-axial (C1–C2) and atlanto-occipital joints, enabling ipsilateral head rotation ("No") and extension. Innervated by Suboccipital nerve (C1 dorsal ramus).',
    muscleDetails: {
      origin: 'Spinous process of Axis (C2 vertebra).',
      insertion: 'Lateral part of inferior nuchal line of occipital bone.',
      action: 'Extends head at atlanto-occipital joint and rotates head ipsilaterally at atlanto-axial joint.',
      innervation: 'Suboccipital nerve (Posterior/dorsal ramus of C1).',
      bloodSupply: 'Vertebral & Occipital (descending branch) arteries.',
      layerOrTriangle: 'Medial Border of Suboccipital Triangle',
    },
    pinPosition: [0.23, -0.561, -0.505],
    pinNormal: [0.35, 0.0, -0.94],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_rectus_capitis_post_minor',
    name: 'Rectus Capitis Posterior Minor',
    latinName: 'Musculus rectus capitis posterior minor',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#A64549',
    summary:
      'Small deep midline suboccipital muscle arising from the posterior tubercle of the Atlas (C1) to the medial inferior nuchal line—located medial to, and NOT forming a border of, the suboccipital triangle.',
    identificationTip:
      'Tucked deeply medial to Rectus Capitis Posterior Major right beneath the occipital bone, anchoring to the C1 posterior arch rather than C2.',
    clinicalPearl:
      'EXAM DISTINCTION: Unlike the other 3 suboccipital muscles, Rectus Capitis Posterior Minor does NOT border the Suboccipital Triangle and has a fibrous myodural bridge attaching to the posterior atlanto-occipital membrane and cervical dura!',
    muscleDetails: {
      origin: 'Posterior tubercle on posterior arch of Atlas (C1 vertebra).',
      insertion: 'Medial third of inferior nuchal line of occipital bone (and area below it).',
      action: 'Extends head and serves as a fine postural proprioceptor at the atlanto-occipital joint.',
      innervation: 'Suboccipital nerve (Posterior/dorsal ramus of C1).',
      bloodSupply: 'Vertebral & Deep cervical arteries.',
      layerOrTriangle: 'Deep Suboccipital (Medial to Suboccipital Triangle)',
    },
    pinPosition: [0.082, -0.432, -0.543],
    pinNormal: [0.15, 0.0, -0.99],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_obliquus_capitis_superior',
    name: 'Obliquus Capitis Superior',
    latinName: 'Musculus obliquus capitis superior',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#BA5458',
    summary:
      'Deep suboccipital muscle ascending superomedially from the transverse process of C1 to the occipital bone between the superior and inferior nuchal lines, forming the SUPEROLATERAL border of the Suboccipital Triangle.',
    identificationTip:
      'Forms the lateral upward wall of the Suboccipital Triangle running cleanly from the lateral tip of C1 transverse process up onto the occipital squama.',
    clinicalPearl:
      'Together with Rectus Capitis Posterior Major and Obliquus Capitis Inferior, frames the Suboccipital Triangle containing the 3rd part of the Vertebral Artery and Suboccipital Nerve (C1).',
    muscleDetails: {
      origin: 'Superior surface of transverse process of Atlas (C1 vertebra).',
      insertion: 'Occipital bone between superior and inferior nuchal lines (lateral to semispinalis capitis).',
      action: 'Extends head and laterally flexes head ipsilaterally at the atlanto-occipital joint.',
      innervation: 'Suboccipital nerve (Posterior/dorsal ramus of C1).',
      bloodSupply: 'Vertebral & Occipital arteries.',
      layerOrTriangle: 'Superolateral Border of Suboccipital Triangle',
    },
    pinPosition: [0.363, -0.394, -0.376],
    pinNormal: [0.65, 0.0, -0.76],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_obliquus_capitis_inferior',
    name: 'Obliquus Capitis Inferior',
    latinName: 'Musculus obliquus capitis inferior',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: true,
    colorHex: '#9C3E44',
    summary:
      'Strongest and only suboccipital muscle that does NOT attach to the skull—spanning obliquely from the C2 spinous process to the C1 transverse process as the INFEROLATERAL border of the Suboccipital Triangle.',
    identificationTip:
      'Follow the base of the Suboccipital Triangle from the C2 spinous process outward and slightly upward to the C1 transverse process—the Greater Occipital Nerve (C2) hooks right underneath its inferior border!',
    clinicalPearl:
      'TWO CLASSIC EXAM FACTS: (1) Only suboccipital muscle with NO cranial attachment (C2 -> C1)! (2) The Greater Occipital Nerve (C2 dorsal ramus) emerges immediately INFERIOR to Obliquus Capitis Inferior before turning upward over the triangle roof.',
    muscleDetails: {
      origin: 'Lateral surface of spinous process of Axis (C2 vertebra).',
      insertion: 'Inferior and posterior aspect of transverse process of Atlas (C1 vertebra).',
      action: 'Rotates Atlas (and head) ipsilaterally ("No" rotation) at the atlanto-axial joint.',
      innervation: 'Suboccipital nerve (Posterior/dorsal ramus of C1).',
      bloodSupply: 'Vertebral & Deep cervical arteries.',
      layerOrTriangle: 'Inferolateral Border of Suboccipital Triangle',
    },
    pinPosition: [0.193, -0.678, -0.311],
    pinNormal: [0.4, 0.0, -0.92],
    recommendedView: 'posterior',
  },
  {
    id: 'muscle_longus_capitis',
    name: 'Longus Capitis',
    latinName: 'Musculus longus capitis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#9B5160',
    summary:
      'Broad, flat upper prevertebral flexor ascending from C3–C6 anterior tubercles to the basilar part of the occipital bone (clivus) just behind the pharynx and retropharyngeal space.',
    identificationTip:
      'Sits high along the anterior cervical spine overlapping the upper part of Longus Colli, attaching right onto the inferior clivus anterior to the foramen magnum.',
    clinicalPearl:
      'Covered anteriorly by prevertebral fascia forming the posterior wall of the retropharyngeal ("danger") space—retropharyngeal abscesses compress the pharynx anteriorly while being walled off posteriorly from the spine by this fascia.',
    muscleDetails: {
      origin: 'Anterior tubercles of transverse processes of C3–C6 vertebrae.',
      insertion: 'Basilar part of occipital bone (inferior surface anterior to pharyngeal tubercle/foramen magnum).',
      action: 'Flexes head and upper cervical spine anteriorly.',
      innervation: 'Ventral rami of C1–C3 spinal nerves.',
      bloodSupply: 'Ascending pharyngeal & Ascending cervical arteries.',
      layerOrTriangle: 'Prevertebral Compartment (Anterior Spine)',
    },
    pinPosition: [0.202, -0.828, -0.005],
    pinNormal: [0.3, 0.0, 0.95],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_longus_colli',
    name: 'Longus Colli',
    latinName: 'Musculus longus colli',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#8C4856',
    summary:
      'Longest deep prevertebral muscle hugging the anterior surfaces of cervical and upper thoracic vertebral bodies (C1–T3) with superior oblique, inferior oblique, and vertical parts.',
    identificationTip:
      'Deep longitudinal ribbon lying directly on the anterior vertebral bodies from T3 up to the C1 anterior tubercle beneath the esophagus and pharynx.',
    clinicalPearl:
      'Sympathetic trunk lies right on top of Longus Colli & Longus Capitis embedded in or just anterior to the prevertebral fascia—a classic surgical target for stellate/cervical sympathetic blocks and anterior C-spine discectomy (ACDF) retraction.',
    muscleDetails: {
      origin: 'Anterior bodies of C5–T3 vertebrae & anterior tubercles of C3–C5 transverse processes.',
      insertion: 'Anterior tubercle of Atlas (C1), bodies of C2–C4, & transverse processes of C5–C6.',
      action: 'Flexes cervical spine anteriorly; weak lateral flexion and contralateral rotation of neck.',
      innervation: 'Ventral rami of C2–C6 spinal nerves.',
      bloodSupply: 'Vertebral & Inferior thyroid (ascending cervical) arteries.',
      layerOrTriangle: 'Prevertebral Compartment (Vertebral Bodies)',
    },
    pinPosition: [0.129, -1.244, -0.02],
    pinNormal: [0.2, 0.0, 0.98],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_rectus_capitis_anterior',
    name: 'Rectus Capitis Anterior',
    latinName: 'Musculus rectus capitis anterior',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#94525D',
    summary:
      'Short, deep prevertebral muscle tucked directly anterior to the atlanto-occipital joint deep behind the upper end of Longus Capitis.',
    identificationTip:
      'Look deeply at the craniocervical junction directly anterior to the occipital condyles between C1 lateral mass and the occipital basilar clivus.',
    clinicalPearl:
      'Stabilizes the atlanto-occipital joint from the front during nodding ("Yes") flexion; supplied directly by the ventral loop between C1 and C2.',
    muscleDetails: {
      origin: 'Anterior surface of lateral mass and root of transverse process of Atlas (C1).',
      insertion: 'Inferior surface of basilar part of occipital bone (just anterior to occipital condyle).',
      action: 'Flexes head at the atlanto-occipital joint.',
      innervation: 'Ventral rami of C1–C2 spinal nerves.',
      bloodSupply: 'Vertebral & Ascending pharyngeal arteries.',
      layerOrTriangle: 'Deep Prevertebral (Atlanto-Occipital Junction)',
    },
    pinPosition: [0.153, -0.38, -0.02],
    pinNormal: [0.25, 0.0, 0.97],
    recommendedView: 'neck',
  },
  {
    id: 'muscle_rectus_capitis_lateralis',
    name: 'Rectus Capitis Lateralis',
    latinName: 'Musculus rectus capitis lateralis',
    category: 'muscle',
    subgroup: 'Lateral & Posterior Neck',
    muscleGroup: 'neck',
    highYield: false,
    colorHex: '#A15660',
    summary:
      'Short lateral deep craniocervical muscle passing upward from the C1 transverse process to the jugular process of the occipital bone—lying directly posterior to the Internal Jugular Vein exit.',
    identificationTip:
      'Bridges the short gap between the lateral C1 transverse process and the occipital bone immediately posterior to the jugular foramen.',
    clinicalPearl:
      'SURGICAL BASE LANDMARK: Separates the Internal Jugular Vein & CN IX–XI anteriorly from the Vertebral Artery & C1 suboccipital structures posteriorly at the jugular foramen.',
    muscleDetails: {
      origin: 'Superior surface of transverse process of Atlas (C1).',
      insertion: 'Inferior surface of jugular process of occipital bone.',
      action: 'Laterally flexes head ipsilaterally and stabilizes the atlanto-occipital joint.',
      innervation: 'Ventral rami of C1–C2 spinal nerves.',
      bloodSupply: 'Vertebral & Occipital arteries.',
      layerOrTriangle: 'Lateral Craniocervical (Behind Jugular Foramen)',
    },
    pinPosition: [0.359, -0.427, -0.149],
    pinNormal: [0.8, 0.0, 0.6],
    recommendedView: 'neck',
  },
];
