import { AnatomyItem } from '../types/anatomy';

export const LANDMARKS_DATA: AnatomyItem[] = [
  // =========================================================================
  // ANTERIOR CRANIAL FOSSA & ORBITAL / FACIAL FORAMINA
  // =========================================================================
  {
    id: 'foramen_cecum',
    name: 'Foramen Cecum',
    latinName: 'Foramen caecum',
    category: 'foramen',
    subgroup: 'Anterior Cranial Fossa',
    boneId: 'bone_frontal',
    highYield: true,
    summary:
      'Small midline pit/foramen located directly anterior to the crista galli at the frontoethmoidal junction.',
    identificationTip:
      'Open the calvaria and look at the very front midline of the anterior cranial fossa, immediately in front of the vertical crista galli crest.',
    clinicalPearl:
      'Usually blind-ending in adults, but in ~1% or children transmits an emissary vein connecting the nasal cavity mucosa to the superior sagittal sinus—a potential route for nasal infections to spread intracranially.',
    contents: [
      { structure: 'Emissary vein (variable, nasal cavity to superior sagittal sinus)', type: 'Vein' },
    ],
    pinPosition: [0.0, 0.09, 0.66],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_cribriform',
    name: 'Cribriform Plate & Olfactory Foramina',
    latinName: 'Lamina cribrosa ossis ethmoidalis',
    category: 'foramen',
    subgroup: 'Anterior Cranial Fossa',
    boneId: 'bone_ethmoid',
    highYield: true,
    summary:
      'Sieve-like horizontal plate of the ethmoid bone flanking the crista galli, forming the roof of the nasal cavity.',
    identificationTip:
      'Look inside the anterior cranial fossa on either side of the central shark-fin crista galli—the depressed perforated bone strips are the cribriform plates.',
    clinicalPearl:
      'Basilar skull fractures involving the anterior cranial fossa shear the CN I fila olfactoria passing through here, resulting in anosmia (loss of smell) and CSF rhinorrhea.',
    contents: [
      { structure: 'Olfactory nerve rootlets (CN I — fila olfactoria)', type: 'CN' },
      { structure: 'Anterior ethmoidal nerve & vessels (via cribriform slit)', type: 'Other' },
    ],
    pinPosition: [0.06, 0.06, 0.56],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'proc_crista_galli',
    name: 'Crista Galli',
    latinName: 'Crista galli',
    category: 'process',
    subgroup: 'Anterior Cranial Fossa',
    boneId: 'bone_ethmoid',
    highYield: true,
    summary:
      'Vertical "rooster’s comb" bony projection rising from the midline of the ethmoid bone into the anterior cranial fossa.',
    identificationTip:
      'Look at the floor of the anterior cranial fossa right between the frontal lobes; the sharp midline triangular crest rising upward is the crista galli.',
    clinicalPearl:
      'Serves as the anterior bony anchor for the falx cerebri (the dural fold separating the cerebral hemispheres).',
    pinPosition: [0.0, 0.12, 0.58],
    pinNormal: [0.0, 0.9, 0.4],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_supraorbital',
    name: 'Supraorbital Foramen / Notch',
    latinName: 'Foramen / Incisura supraorbitalis',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_frontal',
    highYield: true,
    summary:
      'Notch or complete foramen along the medial third of the superior orbital rim of the frontal bone.',
    identificationTip:
      'Run your finger along the upper eyebrow rim of the orbit; at the junction of the medial 1/3 and lateral 2/3, feel the distinct notch or hole. Vertically aligned with the infraorbital and mental foramina!',
    clinicalPearl:
      'Rule of Vertical Alignment: Supraorbital, Infraorbital, and Mental foramina all lie roughly on a vertical line passing through the pupil / 2nd premolar. Landmark for supraorbital nerve (V1) block.',
    contents: [
      { structure: 'Supraorbital nerve (from CN V1 — ophthalmic)', type: 'CN' },
      { structure: 'Supraorbital artery & vein (from ophthalmic)', type: 'Artery' },
    ],
    pinPosition: [0.23, 0.25, 0.84],
    pinNormal: [0.1, 0.2, 0.97],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_infraorbital',
    name: 'Infraorbital Foramen',
    latinName: 'Foramen infraorbitale',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_maxilla',
    highYield: true,
    summary:
      'Prominent foramen on the anterior maxilla located ~1 cm directly inferior to the infraorbital margin.',
    identificationTip:
      'Look directly below the lower rim of the orbit on the maxillary bone, aligned vertically beneath the supraorbital notch.',
    clinicalPearl:
      'Landmark for infraorbital nerve block (anesthetizes lower eyelid, lateral nose, upper lip, and maxillary anterior teeth). Numbness here suggests an orbital floor blowout or Le Fort II fracture.',
    contents: [
      { structure: 'Infraorbital nerve (termination of CN V2 — maxillary)', type: 'CN' },
      { structure: 'Infraorbital artery & vein', type: 'Artery' },
    ],
    pinPosition: [0.22, -0.18, 0.82],
    pinNormal: [0.2, -0.05, 0.98],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_mental',
    name: 'Mental Foramen',
    latinName: 'Foramen mentale',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_mandible',
    highYield: true,
    summary:
      'Paired opening on the anterolateral body of the mandible, typically located inferior to the apex of the 2nd premolar.',
    identificationTip:
      'Look on the front-side of the lower jaw body halfway between the upper alveolar border and lower mandibular base, right below the premolars.',
    clinicalPearl:
      'Exit site of the inferior alveolar nerve’s terminal branch (mental nerve, CN V3). Essential dental nerve block site for lower lip, chin, and anterior mandibular gingiva.',
    contents: [
      { structure: 'Mental nerve (branch of inferior alveolar n., CN V3)', type: 'CN' },
      { structure: 'Mental artery & vein', type: 'Artery' },
    ],
    pinPosition: [0.21, -0.76, 0.72],
    pinNormal: [0.45, -0.1, 0.88],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_zygomaticofacial',
    name: 'Zygomaticofacial Foramen',
    latinName: 'Foramen zygomaticofaciale',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_zygomatic',
    highYield: false,
    summary:
      'Small foramen (sometimes double or absent) on the convex anterolateral cheek surface of the zygomatic bone.',
    identificationTip:
      'Inspect the prominent malar surface of the cheekbone just inferolateral to the orbital rim for a small pinpoint opening.',
    clinicalPearl:
      'Transmits sensory fibers from CN V2 to the skin over the cheekbone prominence.',
    contents: [
      { structure: 'Zygomaticofacial nerve (from CN V2)', type: 'CN' },
      { structure: 'Zygomaticofacial vessels', type: 'Artery' },
    ],
    pinPosition: [0.49, -0.15, 0.63],
    pinNormal: [0.75, 0.0, 0.66],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_optic_canal',
    name: 'Optic Canal',
    latinName: 'Canalis opticus',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Short round canal situated between the two roots of the lesser wing of the sphenoid, connecting the middle cranial fossa to the orbital apex.',
    identificationTip:
      'Look either straight into the back-medial apex of the orbit (round hole!) or internally just medial to the anterior clinoid process.',
    clinicalPearl:
      'Note that the ophthalmic ARTERY accompanies CN II here, whereas the ophthalmic VEINS pass through the superior orbital fissure! Trauma can cause traumatic optic neuropathy and afferent pupillary defect (Marcus Gunn pupil).',
    contents: [
      { structure: 'Optic nerve (CN II) with meningeal sheaths', type: 'CN' },
      { structure: 'Ophthalmic artery (branch of internal carotid a.)', type: 'Artery' },
    ],
    pinPosition: [0.15, 0.04, 0.42],
    pinNormal: [0.2, 0.3, 0.9],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_sof',
    name: 'Superior Orbital Fissure (SOF)',
    latinName: 'Fissura orbitalis superior',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Comma-shaped cleft between the lesser and greater wings of the sphenoid, connecting the middle cranial fossa (cavernous sinus) to the orbit.',
    identificationTip:
      'Look into the posterior wall of the orbit just lateral to the round optic canal—the large diagonal upper slit is the SOF.',
    clinicalPearl:
      'SOF Syndrome ("Lazy T" / total ophthalmoplegia + forehead/corneal numbness): compression injures CN III, IV, V1, VI and blocks superior ophthalmic vein drainage.',
    contents: [
      { structure: 'Oculomotor nerve (CN III)', type: 'CN' },
      { structure: 'Trochlear nerve (CN IV)', type: 'CN' },
      { structure: 'Ophthalmic nerve (CN V1: lacrimal, frontal, nasociliary)', type: 'CN' },
      { structure: 'Abducens nerve (CN VI)', type: 'CN' },
      { structure: 'Superior ophthalmic vein', type: 'Vein' },
    ],
    pinPosition: [0.25, 0.04, 0.43],
    pinNormal: [0.1, 0.1, 0.98],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_iof',
    name: 'Inferior Orbital Fissure (IOF)',
    latinName: 'Fissura orbitalis inferior',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_maxilla',
    highYield: true,
    summary:
      'Long cleft in the inferolateral orbital floor between the greater wing of the sphenoid and the maxilla, communicating with the pterygopalatine and infratemporal fossae.',
    identificationTip:
      'Look at the lower-outer floor at the back of the orbit—the long oblique gap running forward and laterally is the IOF.',
    clinicalPearl:
      'Pathway by which the maxillary nerve (V2) enters the orbit as the infraorbital nerve, traveling along the infraorbital groove/canal to exit the infraorbital foramen.',
    contents: [
      { structure: 'Infraorbital nerve & zygomatic nerve (from CN V2)', type: 'CN' },
      { structure: 'Infraorbital artery & vein', type: 'Artery' },
      { structure: 'Inferior ophthalmic vein (branch to pterygoid plexus)', type: 'Vein' },
    ],
    pinPosition: [0.29, -0.09, 0.46],
    pinNormal: [0.0, 0.4, 0.9],
    recommendedView: 'anterior',
  },
  {
    id: 'foramen_nasolacrimal',
    name: 'Nasolacrimal Canal / Fossa',
    latinName: 'Canalis nasolacrimalis',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_lacrimal',
    highYield: false,
    summary:
      'Vertical bony canal formed by the lacrimal bone and frontal process of maxilla descending from the medial orbit into the inferior nasal meatus.',
    identificationTip:
      'Look inside the anteromedial wall of the orbit right behind the medial orbital rim—you will see a distinct vertical trough leading downward.',
    clinicalPearl:
      'Obstruction causes epiphora (overflow of tears) and dacryocystitis.',
    contents: [
      { structure: 'Nasolacrimal duct', type: 'Other' },
    ],
    pinPosition: [0.14, -0.09, 0.70],
    pinNormal: [0.5, 0.2, 0.84],
    recommendedView: 'anterior',
  },

  // =========================================================================
  // MIDDLE CRANIAL FOSSA & SKULL BASE FORAMINA
  // =========================================================================
  {
    id: 'fossa_sella_turcica',
    name: 'Sella Turcica (Hypophyseal Fossa)',
    latinName: 'Sella turcica',
    category: 'fossa',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Turkish saddle-shaped depression on the superior body of the sphenoid housing the pituitary gland (hypophysis).',
    identificationTip:
      'With the skullcap removed, look right in the center of the middle cranial fossa: bounded anteriorly by the tuberculum sellae & anterior clinoid processes, and posteriorly by the square dorsum sellae & posterior clinoid processes.',
    clinicalPearl:
      'Pituitary macroadenomas erode the dorsum sellae on lateral X-ray and compress the overlying optic chiasm, producing classic bitemporal hemianopsia.',
    pinPosition: [0.0, 0.03, 0.22],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_rotundum',
    name: 'Foramen Rotundum',
    latinName: 'Foramen rotundum',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Round anterior opening in the greater wing of the sphenoid connecting the middle cranial fossa directly into the pterygopalatine fossa.',
    identificationTip:
      'Inside the middle cranial fossa, use the "ROS" rule from anteromedial to posterolateral on the greater wing of sphenoid: Rotundum (round, points forward under SOF), Ovale (large oval), Spinosum (tiny pinhole posterolateral).',
    clinicalPearl:
      'Standing Rule — CN V1 -> SOF, CN V2 -> Rotundum, CN V3 -> Ovale. Note: Foramen rotundum cannot be seen from the inferior base of the skull because it opens forward into the pterygopalatine fossa!',
    contents: [
      { structure: 'Maxillary nerve (CN V2)', type: 'CN' },
    ],
    pinPosition: [0.18, -0.07, 0.28],
    pinNormal: [0.0, 0.8, 0.6],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_ovale',
    name: 'Foramen Ovale',
    latinName: 'Foramen ovale',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Large oval opening in the posteromedial greater wing of the sphenoid leading into the infratemporal fossa.',
    identificationTip:
      'Easy to spot from BOTH inside (middle cranial fossa, middle of the ROS triad) and outside (inferior skull base, immediately posterior to the lateral pterygoid plate)!',
    clinicalPearl:
      'Mnemonic "OVALE": Otic ganglion (below it), V3 (mandibular nerve), Accessory meningeal artery, Lesser petrosal nerve, Emissary veins.',
    contents: [
      { structure: 'Mandibular nerve (CN V3 — sensory + motor to mastication)', type: 'CN' },
      { structure: 'Lesser petrosal nerve (CN IX parasympathetics to otic ganglion)', type: 'CN' },
      { structure: 'Accessory meningeal artery', type: 'Artery' },
      { structure: 'Emissary veins (cavernous sinus to pterygoid plexus)', type: 'Vein' },
    ],
    pinPosition: [0.21, -0.158, 0.138],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_spinosum',
    name: 'Foramen Spinosum',
    latinName: 'Foramen spinosum',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Tiny circular pinhole located immediately posterolateral to foramen ovale near the spine of the sphenoid.',
    identificationTip:
      'Find the large foramen ovale (either internally or on the inferior base), then look just posterolateral by a few millimeters for the tiny pinprick opening—often with an arterial groove radiating laterally from it inside the skull!',
    clinicalPearl:
      'Transmits the middle meningeal artery (branch of maxillary artery) into the skull; rupture of this vessel at the pterion causes classic arterial epidural hematoma.',
    contents: [
      { structure: 'Middle meningeal artery & vein', type: 'Artery' },
      { structure: 'Meningeal branch of mandibular nerve (nervus spinosus, CN V3)', type: 'CN' },
    ],
    pinPosition: [0.298, -0.172, 0.099],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_lacerum',
    name: 'Foramen Lacerum',
    latinName: 'Foramen lacerum',
    category: 'foramen',
    subgroup: 'Middle Cranial Fossa',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Irregular jagged gap between the petrous apex of the temporal bone, sphenoid body, and basilar occipital bone.',
    identificationTip:
      'Look immediately posteromedial to foramen ovale at the apex of the petrous temporal ridge; on a dry skull it looks like a ragged hole, though in life its lower part is plugged by fibrocartilage.',
    clinicalPearl:
      'Classic exam trap! The internal carotid artery does NOT pass vertically through foramen lacerum—it enters via the carotid canal and passes horizontally OVER the cartilage-filled superior roof of foramen lacerum into the cavernous sinus!',
    contents: [
      { structure: 'Filled with fibrocartilage in life (inferiorly)', type: 'Other' },
      { structure: 'Greater petrosal & deep petrosal nerves (forming nerve of pterygoid canal)', type: 'CN' },
      { structure: 'Internal carotid artery crosses SUPERIORLY above it', type: 'Artery' },
    ],
    pinPosition: [0.132, -0.14, 0.104],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_carotid_canal',
    name: 'Carotid Canal',
    latinName: 'Canalis caroticus',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'L-shaped bony tunnel running through the petrous part of the temporal bone.',
    identificationTip:
      'On the inferior skull base (Norma basalis), locate the round opening on the petrous temporal bone just ANTERIOR to the large jugular foramen and medial to the styloid process. Remember: Carotid is anterior, Jugular is posterior!',
    clinicalPearl:
      'Carries the internal carotid artery plus the sympathetic internal carotid plexus (from superior cervical ganglion). Injury causes Horner syndrome or carotid-cavernous fistula.',
    contents: [
      { structure: 'Internal carotid artery', type: 'Artery' },
      { structure: 'Internal carotid sympathetic nerve plexus', type: 'CN' },
      { structure: 'Carotid venous plexus', type: 'Vein' },
    ],
    pinPosition: [0.23, -0.228, 0.002],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },

  // =========================================================================
  // POSTERIOR CRANIAL FOSSA & EXTERNAL SKULL BASE FORAMINA
  // =========================================================================
  {
    id: 'foramen_iam',
    name: 'Internal Acoustic Meatus (IAM)',
    latinName: 'Meatus acusticus internus',
    category: 'foramen',
    subgroup: 'Posterior Cranial Fossa',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Oblique canal opening on the posterior steep slope of the petrous temporal bone in the posterior cranial fossa.',
    identificationTip:
      'Look at the steep posterior face of the triangular petrous ridge inside the posterior cranial fossa; the oval opening halfway up the ridge is the IAM.',
    clinicalPearl:
      'Vestibular schwannoma (acoustic neuroma) arises here from CN VIII Schwann cells, compressing CN VIII (unilateral sensorineural hearing loss + tinnitus + disequilibrium) and CN VII (facial paralysis).',
    contents: [
      { structure: 'Facial nerve (CN VII) & Nervus intermedius', type: 'CN' },
      { structure: 'Vestibulocochlear nerve (CN VIII)', type: 'CN' },
      { structure: 'Labyrinthine artery (from AICA)', type: 'Artery' },
    ],
    pinPosition: [0.31, -0.21, -0.11],
    pinNormal: [-0.3, 0.5, -0.8],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_jugular',
    name: 'Jugular Foramen',
    latinName: 'Foramen jugulare',
    category: 'foramen',
    subgroup: 'Posterior Cranial Fossa',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Large irregular hiatus between the petrous temporal bone and occipital bone, forming the main venous exit of the brain.',
    identificationTip:
      'Internally, follow the S-shaped sigmoid sinus groove down to where it drops out of the skull. Externally (Norma basalis), it is the deep fossa/opening immediately posterior to the carotid canal and anterolateral to the occipital condyles.',
    clinicalPearl:
      'Jugular Foramen Syndrome (Vernet syndrome): glomus jugulare tumor or skull base lesion affects CN IX (loss of gag afferent), CN X (hoarseness, uvula deviates away), and CN XI (shoulder droop/weak SCM).',
    contents: [
      { structure: 'Glossopharyngeal nerve (CN IX)', type: 'CN' },
      { structure: 'Vagus nerve (CN X)', type: 'CN' },
      { structure: 'Accessory nerve (CN XI)', type: 'CN' },
      { structure: 'Internal jugular vein (continuation of sigmoid sinus)', type: 'Vein' },
      { structure: 'Inferior petrosal sinus', type: 'Vein' },
    ],
    pinPosition: [0.248, -0.29, -0.186],
    pinNormal: [0.0, -0.85, -0.5],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_hypoglossal',
    name: 'Hypoglossal Canal',
    latinName: 'Canalis nervi hypoglossi',
    category: 'foramen',
    subgroup: 'Posterior Cranial Fossa',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Short tunnel piercing the base of each occipital condyle just anterolateral to the foramen magnum.',
    identificationTip:
      'Look internally along the lateral rim of the foramen magnum just below the jugular foramen, or externally directly superior to the anterior end of each occipital condyle.',
    clinicalPearl:
      'CN XII injury causes ipsilateral tongue weakness—when the patient protrudes the tongue, it deviates TOWARD the side of the lesion ("licks the lesion").',
    contents: [
      { structure: 'Hypoglossal nerve (CN XII)', type: 'CN' },
      { structure: 'Meningeal branch of ascending pharyngeal artery', type: 'Artery' },
    ],
    pinPosition: [0.17, -0.36, -0.24],
    pinNormal: [-0.6, 0.4, 0.6],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'foramen_magnum',
    name: 'Foramen Magnum',
    latinName: 'Foramen magnum',
    category: 'foramen',
    subgroup: 'Posterior Cranial Fossa',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Largest opening in the skull, situated in the occipital bone where the cranial cavity communicates with the vertebral canal.',
    identificationTip:
      'Unmistakable giant oval opening at the center of the posterior skull base, flanked laterally by the two smooth occipital condyles.',
    clinicalPearl:
      'Site of cerebellar tonsillar herniation ("coning") under elevated intracranial pressure, compressing the medulla oblongata (cardiorespiratory arrest).',
    contents: [
      { structure: 'Medulla oblongata / Spinal cord transition & Meninges', type: 'Other' },
      { structure: 'Vertebral arteries (L & R) + Anterior/Posterior spinal arteries', type: 'Artery' },
      { structure: 'Spinal root of Accessory nerve (CN XI — ascending into skull)', type: 'CN' },
      { structure: 'Alar ligaments & Tectorial membrane', type: 'Other' },
    ],
    pinPosition: [0.0, -0.34, -0.30],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_stylomastoid',
    name: 'Stylomastoid Foramen',
    latinName: 'Foramen stylomastoidum',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Small round foramen tucked directly between the base of the needle-like styloid process and the bulky mastoid process.',
    identificationTip:
      'On the inferior/lateral temporal bone, place one finger on the styloid process and one on the mastoid process—the tiny pit right between them is the stylomastoid foramen!',
    clinicalPearl:
      'Exit site of the motor facial nerve (CN VII) to the muscles of facial expression. Inflammation here (Bell palsy) causes unilateral paralysis of BOTH upper and lower face (forehead cannot wrinkle, eye cannot close).',
    contents: [
      { structure: 'Facial nerve (CN VII — main motor trunk)', type: 'CN' },
      { structure: 'Stylomastoid artery (from posterior auricular a.)', type: 'Artery' },
    ],
    pinPosition: [0.421, -0.31, -0.155],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_incisive',
    name: 'Incisive Fossa & Canals',
    latinName: 'Fossa incisiva',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_maxilla',
    highYield: true,
    summary:
      'Midline funnel-shaped depression on the anterior hard palate immediately posterior to the upper central incisor teeth.',
    identificationTip:
      'Inspect the roof of the mouth (Norma basalis) directly behind the two upper central front teeth along the median palatine suture.',
    clinicalPearl:
      'Marks the embryonic boundary between the primary palate (premaxilla) and secondary palate—key anatomical landmark in classifying cleft lip/palate.',
    contents: [
      { structure: 'Nasopalatine nerve (from CN V2)', type: 'CN' },
      { structure: 'Sphenopalatine vessels (terminal branches)', type: 'Artery' },
    ],
    pinPosition: [0.0, -0.41, 0.70],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_greater_palatine',
    name: 'Greater & Lesser Palatine Foramina',
    latinName: 'Foramen palatinum majus et minora',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_palatine',
    highYield: true,
    summary:
      'Paired openings on the posterolateral corner of the hard palate (horizontal plate of palatine bone), medial to the 3rd maxillary molar.',
    identificationTip:
      'Look at the back outer corners of the hard palate right in front of the pterygoid hamulus: the larger anterior hole is Greater Palatine, and 1–2 tiny holes right behind it are Lesser Palatine.',
    clinicalPearl:
      'Site of Greater Palatine nerve block (anesthetizes posterior hard palate mucosa up to the canines).',
    contents: [
      { structure: 'Greater & Lesser palatine nerves (from CN V2)', type: 'CN' },
      { structure: 'Greater & Lesser palatine vessels (from maxillary a.)', type: 'Artery' },
    ],
    pinPosition: [0.16, -0.34, 0.379],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'foramen_mandibular',
    name: 'Mandibular Foramen & Lingula',
    latinName: 'Foramen mandibulae',
    category: 'foramen',
    subgroup: 'External Base & Face',
    boneId: 'bone_mandible',
    highYield: true,
    summary:
      'Oblique opening on the MEDIAL surface of the mandibular ramus, guarded anteriorly by a sharp tongue-like bony flap called the lingula.',
    identificationTip:
      'Look on the inner (medial) side of the vertical ramus of the mandible midway between its anterior and posterior borders, about level with the occlusal plane of the teeth.',
    clinicalPearl:
      'Target of the Inferior Alveolar Nerve (IAN) dental block! The lingula also serves as the attachment for the sphenomandibular ligament (swinging pivot axis of mandible).',
    contents: [
      { structure: 'Inferior alveolar nerve (CN V3)', type: 'CN' },
      { structure: 'Inferior alveolar artery & vein', type: 'Artery' },
    ],
    pinPosition: [0.40, -0.48, 0.22],
    pinNormal: [-0.95, 0.2, 0.1],
    recommendedView: 'lateral',
  },

  // =========================================================================
  // SUTURES & CRANIOMETRIC LANDMARKS
  // =========================================================================
  {
    id: 'suture_coronal',
    name: 'Coronal Suture',
    latinName: 'Sutura coronalis',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_frontal',
    highYield: true,
    summary:
      'Dense fibrous joint running transversely across the top of the skull, uniting the frontal bone anteriorly with the two parietal bones posteriorly.',
    identificationTip:
      'Trace the jagged zigzag seam from one temple across the crown of the head (like a headband/crown) to the opposite temple.',
    clinicalPearl:
      'Premature unilateral closure (unicoronal craniosynostosis) produces anterior plagiocephaly ("harlequin eye" deformity on radiograph).',
    pinPosition: [0.34, 0.88, 0.31],
    pinNormal: [0.4, 0.85, 0.34],
    recommendedView: 'superior',
  },
  {
    id: 'suture_sagittal',
    name: 'Sagittal Suture',
    latinName: 'Sutura sagittalis',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_parietal',
    highYield: true,
    summary:
      'Midline serrated suture uniting the left and right parietal bones from Bregma anteriorly to Lambda posteriorly.',
    identificationTip:
      'Look directly down onto the top of the skull (Norma verticalis): the central front-to-back zigzag seam dividing the skull cap into left and right halves.',
    clinicalPearl:
      'Premature fusion (sagittal craniosynostosis—the most common type) restricts lateral growth, causing scaphocephaly / dolichocephaly (long, narrow boat-shaped skull).',
    pinPosition: [0.0, 1.14, -0.24],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'superior',
  },
  {
    id: 'suture_lambdoid',
    name: 'Lambdoid Suture',
    latinName: 'Sutura lambdoidea',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Inverted V-shaped (Greek lambda Λ) suture at the back of the skull uniting the parietal bones with the squamous occipital bone.',
    identificationTip:
      'Look at the back of the skull (Norma occipitalis) for the inverted-V seam descending from Lambda toward the mastoid regions. Frequently contains small Wormian (sutural) bones!',
    clinicalPearl:
      'Excessive Wormian (intrasutural) bones along the lambdoid suture are associated with osteogenesis imperfecta, cleidocranial dysostosis, and Menkes disease.',
    pinPosition: [0.32, 0.42, -0.84],
    pinNormal: [0.4, 0.3, -0.86],
    recommendedView: 'posterior',
  },
  {
    id: 'suture_squamous',
    name: 'Squamous Suture',
    latinName: 'Sutura squamosa',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Arched, beveled overlapping suture on the lateral skull uniting the squamous part of the temporal bone with the inferior border of the parietal bone.',
    identificationTip:
      'Look on the side of the skull above the ear canal: notice how the seam forms a smooth arch rather than interlocking serrations, with the temporal bone overlapping the parietal.',
    clinicalPearl:
      'Follows the superior contour of the temporal lobe of the brain.',
    pinPosition: [0.68, 0.24, -0.08],
    pinNormal: [0.98, 0.2, 0.0],
    recommendedView: 'lateral',
  },
  {
    id: 'suture_pterion',
    name: 'Pterion',
    latinName: 'Pterion',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'H-shaped sutural junction in the anterior temporal fossa where 4 bones meet: Frontal, Parietal, Greater Wing of Sphenoid, and Squamous Temporal.',
    identificationTip:
      'Look at the temple ~2 fingerbreadths superior to the midpoint of the zygomatic arch and 1 thumbbreadth posterior to the frontal process of the zygomatic bone—spot the H-shaped intersection of 4 bones.',
    clinicalPearl:
      'HIGHEST YIELD LANDMARK ON THE SKULL! Weakest area of the calvaria; directly overlies the anterior division of the Middle Meningeal Artery. Trauma here causes an epidural hematoma ("lucid interval" followed by rapid coma & uncal herniation).',
    pinPosition: [0.55, 0.14, 0.33],
    pinNormal: [0.9, 0.15, 0.4],
    recommendedView: 'lateral',
  },
  {
    id: 'suture_bregma',
    name: 'Bregma',
    latinName: 'Bregma',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_frontal',
    highYield: true,
    summary:
      'Craniometric point where the coronal suture and sagittal suture intersect at the top of the skull.',
    identificationTip:
      'Look at the top of the skull where the front-to-back sagittal seam meets the side-to-side coronal seam.',
    clinicalPearl:
      'Corresponds to the site of the infant Anterior Fontanelle (diamond-shaped soft spot), which normally closes between 12–18 months of age. Bulging = elevated ICP; sunken = dehydration.',
    pinPosition: [0.0, 1.05, 0.23],
    pinNormal: [0.0, 0.96, 0.28],
    recommendedView: 'superior',
  },
  {
    id: 'suture_lambda',
    name: 'Lambda',
    latinName: 'Lambda',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Craniometric point at the back of the skull where the sagittal suture meets the apex of the lambdoid suture.',
    identificationTip:
      'Follow the midline sagittal suture backward until it splits into the left and right arms of the lambdoid suture.',
    clinicalPearl:
      'Corresponds to the Posterior Fontanelle (triangular soft spot) in newborns, which normally closes early at 2–3 months of age.',
    pinPosition: [0.0, 0.61, -0.92],
    pinNormal: [0.0, 0.5, -0.86],
    recommendedView: 'posterior',
  },
  {
    id: 'suture_asterion',
    name: 'Asterion',
    latinName: 'Asterion',
    category: 'suture',
    subgroup: 'Sutures & Craniometry',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Star-shaped craniometric junction behind the ear where the Parietal, Occipital, and Temporal (mastoid) bones meet (lambdoid, occipitomastoid, and parietomastoid sutures).',
    identificationTip:
      'Trace the lambdoid suture downward and laterally behind the mastoid process until it branches between parietal, occipital, and temporal.',
    clinicalPearl:
      'Critical neurosurgical keyhole landmark overlying the junction of the transverse and sigmoid dural venous sinuses (used for retrosigmoid craniotomy approaches to the cerebellopontine angle).',
    pinPosition: [0.52, -0.09, -0.56],
    pinNormal: [0.75, -0.1, -0.65],
    recommendedView: 'posterior',
  },

  // =========================================================================
  // PROCESSES, RIDGES, FOSSAE & OTHER HIGH-YIELD OSTEOLOGY
  // =========================================================================
  {
    id: 'proc_glabella_nasion',
    name: 'Glabella & Nasion',
    latinName: 'Glabella et Nasion',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_frontal',
    highYield: true,
    summary:
      'Glabella is the smooth median elevation between the eyebrows; Nasion is the depressed junction just below it where the frontal and two nasal bones meet.',
    identificationTip:
      'Look at the midline just above the bridge of the nose: the smooth bump between the superciliary arches is the Glabella, and the frontonasal suture notch immediately below it is the Nasion.',
    clinicalPearl:
      'Important cephalometric and surgical landmarks. Glabella tap reflex (Myerson sign) is persistent blinking in Parkinson disease.',
    pinPosition: [0.0, 0.22, 0.89],
    pinNormal: [0.0, 0.1, 0.99],
    recommendedView: 'anterior',
  },
  {
    id: 'proc_zygomatic_arch',
    name: 'Zygomatic Arch',
    latinName: 'Arcus zygomaticus',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_zygomatic',
    highYield: true,
    summary:
      'Bony bridge spanning the side of the skull, formed anteriorly by the temporal process of the zygomatic bone and posteriorly by the zygomatic process of the temporal bone.',
    identificationTip:
      'Palpate the palpable horizontal bridge running from the cheek toward the front of the ear—note the oblique temporozygomatic suture near its midpoint.',
    clinicalPearl:
      'Origin of the Masseter muscle along its inferior border and medial surface; deep to the arch passes the Temporalis tendon descending to the coronoid process. Arch fractures can lock the coronoid process (trismus).',
    pinPosition: [0.63, -0.14, 0.29],
    pinNormal: [1.0, 0.0, 0.0],
    recommendedView: 'lateral',
  },
  {
    id: 'proc_eam',
    name: 'External Acoustic Meatus (EAM)',
    latinName: 'Meatus acusticus externus',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Circular bony ear canal opening in the tympanic part of the temporal bone leading medially toward the tympanic membrane.',
    identificationTip:
      'Look directly below the posterior root of the zygomatic arch and immediately anterior to the mastoid process.',
    clinicalPearl:
      'Innervated by CN V3 (auriculotemporal n.) anteriorly and CN X (Arnold auricular branch) posteriorly—explaining ear-cough reflex when cleaning the ear canal!',
    pinPosition: [0.60, -0.14, -0.11],
    pinNormal: [1.0, 0.0, 0.0],
    recommendedView: 'lateral',
  },
  {
    id: 'proc_mastoid',
    name: 'Mastoid Process',
    latinName: 'Processus mastoideus',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Large conical prominence of the temporal bone projecting inferiorly behind the ear, filled with honeycombed mastoid air cells.',
    identificationTip:
      'Right behind the external acoustic meatus, grab the large downward-pointing knobby lump; note the deep mastoid notch medial to it (origin of posterior belly of digastric).',
    clinicalPearl:
      'Insertion of Sternocleidomastoid (SCM), Splenius capitis, and Longissimus capitis. Absent at birth (develops as SCM pulls on bone!). Mastoiditis spreads from middle ear via aditus ad antrum; Battle sign indicates basilar skull fracture.',
    pinPosition: [0.47, -0.34, -0.26],
    pinNormal: [0.8, -0.4, -0.4],
    recommendedView: 'lateral',
  },
  {
    id: 'proc_styloid',
    name: 'Styloid Process',
    latinName: 'Processus styloideus',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Slender, needle-like bony spine projecting anteroinferiorly from the inferior surface of the temporal bone.',
    identificationTip:
      'Look medial and slightly anterior to the mastoid process (often broken off on older lab skulls, so look for its stump or sharp needle!).',
    clinicalPearl:
      'Riolan’s Bouquet (3 muscles, 2 ligaments): Styloglossus (CN XII), Stylohyoid (CN VII), Stylopharyngeus (CN IX) + Stylohyoid & Stylomandibular ligaments. Calcification of stylohyoid ligament causes Eagle syndrome (throat/ear pain on swallowing).',
    pinPosition: [0.38, -0.43, -0.01],
    pinNormal: [0.4, -0.8, 0.4],
    recommendedView: 'lateral',
  },
  {
    id: 'proc_eop_nuchal',
    name: 'External Occipital Protuberance (Inion) & Nuchal Lines',
    latinName: 'Protuberantia occipitalis externa',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Prominent midline bony bump (Inion) on the posterior occipital bone from which the Superior and Inferior Nuchal Lines arch laterally.',
    identificationTip:
      'Look at the center-back of the occipital bone: feel the sharp central knob (Inion) with the curved horizontal ridges sweeping left and right toward the mastoid processes.',
    clinicalPearl:
      'Attachment of the Ligamentum nuchae and Upper Trapezius (at EOP & medial superior nuchal line) and SCM (lateral superior nuchal line). Deep to EOP internally lies the Confluence of Sinuses!',
    pinPosition: [0.0, 0.02, -1.01],
    pinNormal: [0.0, -0.2, -0.98],
    recommendedView: 'posterior',
  },
  {
    id: 'proc_occipital_condyles',
    name: 'Occipital Condyles',
    latinName: 'Condylus occipitalis',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_occipital',
    highYield: true,
    summary:
      'Paired smooth, kidney-shaped articular facets flanking the anterolateral margins of the foramen magnum.',
    identificationTip:
      'Turn the skull upside down (Norma basalis): identify the two smooth convex rockers flanking the front half of the foramen magnum.',
    clinicalPearl:
      'Articulate with the superior articular facets of C1 (Atlas) to form the Atlanto-Occipital joints ("Yes" nodding motion).',
    pinPosition: [0.179, -0.425, -0.224],
    pinNormal: [0.15, -0.98, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'proc_pterygoid_plates',
    name: 'Pterygoid Plates (Medial & Lateral) & Hamulus',
    latinName: 'Processus pterygoideus',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Paired downward-projecting wing-like blades of the sphenoid located directly behind the maxilla and flanking the posterior nasal apertures (choanae).',
    identificationTip:
      'With the mandible removed, look behind the upper molar teeth and hard palate: each side has a thin Medial plate ending in a tiny hook (pterygoid hamulus) and a broader Lateral plate flaring out into the infratemporal fossa.',
    clinicalPearl:
      'Keystone muscle attachments! Lateral surface of lateral plate = Lateral Pterygoid; Medial surface of lateral plate = Medial Pterygoid. Tensor veli palatini hooks around the Pterygoid Hamulus. Pterygoid plate fracture is pathognomonic for Le Fort fractures!',
    pinPosition: [0.268, -0.391, 0.304],
    pinNormal: [0.4, -0.6, -0.68],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'proc_hard_palate',
    name: 'Hard Palate & Choanae',
    latinName: 'Palatum durum et Choanae',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_maxilla',
    highYield: true,
    summary:
      'Bony roof of the mouth formed anteriorly (2/3) by the palatine processes of the maxillae and posteriorly (1/3) by the horizontal plates of the palatine bones, opening posteriorly into the choanae.',
    identificationTip:
      'Look at the roof of the mouth: trace the cruciform suture pattern (median palatine + transverse palatine sutures), and look directly behind the palate for the twin oval nasal openings (choanae) separated by the vomer.',
    clinicalPearl:
      'Failure of the lateral palatine shelves to fuse in the midline causes cleft palate. Choanal atresia presents in newborns with cyclic cyanosis relieved by crying.',
    pinPosition: [0.0, -0.406, 0.56],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'proc_tmj_fossa',
    name: 'Mandibular Fossa & Articular Tubercle',
    latinName: 'Fossa mandibularis et Tuberculum articulare',
    category: 'fossa',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Concave socket on the squamous temporal bone immediately anterior to the external acoustic meatus, bordered anteriorly by the convex articular tubercle.',
    identificationTip:
      'Look just in front of the ear canal under the posterior root of the zygomatic arch: the smooth hollow socket is where the mandibular condyle sits.',
    clinicalPearl:
      'During wide yawning, the mandibular condyle glides forward OVER the articular tubercle; if it slips anterior to the tubercle and locks, anterior TMJ dislocation occurs (reduce by pushing downward and posteriorly on lower molars!).',
    pinPosition: [0.466, -0.14, 0.014],
    pinNormal: [0.3, -0.95, 0.1],
    recommendedView: 'inferior',
    requiresHideMandible: true,
    requiresHideSpine: true,
  },
  {
    id: 'proc_mandible_coronoid_condyle',
    name: 'Coronoid Process, Condylar Process & Mandibular Notch',
    latinName: 'Processus coronoideus et condylaris',
    category: 'process',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_mandible',
    highYield: true,
    summary:
      'Two superior projections of the mandibular ramus separated by the U-shaped mandibular notch: sharp triangular Coronoid anteriorly, rounded Condylar head posteriorly.',
    identificationTip:
      'Look at the top of the vertical ramus on the lateral side: the shark-fin anterior tip tucked under the zygomatic arch is the Coronoid process; the bulbous knuckle sitting in the TMJ socket is the Condylar process.',
    clinicalPearl:
      'Coronoid = Temporalis insertion; Condylar neck = Lateral Pterygoid insertion; Masseteric nerve & vessels pass over the Mandibular Notch to supply the masseter.',
    pinPosition: [0.44, -0.24, 0.45],
    pinNormal: [0.95, 0.2, 0.2],
    recommendedView: 'lateral',
  },
  {
    id: 'fossa_petrous_ridge',
    name: 'Petrous Part of Temporal Bone & Clivus',
    latinName: 'Pars petrosa et Clivus',
    category: 'fossa',
    subgroup: 'Posterior Cranial Fossa',
    boneId: 'bone_temporal',
    highYield: true,
    summary:
      'Dense, rock-like pyramidal ridge angling anteromedially to separate the middle and posterior cranial fossae, flanking the central sloping Clivus.',
    identificationTip:
      'Inside the opened skull, look at the two prominent diagonal mountain ridges pointing toward the sella turcica (petrous ridges) and the central bony ramp sloping down from the dorsum sellae to the foramen magnum (clivus).',
    clinicalPearl:
      'Petrous apex contains the inner ear structures (cochlea, semicircular canals) and is grooved superiorly by the superior petrosal sinus. The pons and basilar artery rest directly upon the Clivus.',
    pinPosition: [0.34, -0.15, -0.08],
    pinNormal: [0.0, 0.9, 0.4],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'fossa_temporal_infratemporal',
    name: 'Temporal, Infratemporal & Pterygopalatine Fossae',
    latinName: 'Fossa temporalis, infratemporalis et pterygopalatina',
    category: 'fossa',
    subgroup: 'Processes & Ridges',
    boneId: 'bone_sphenoid',
    highYield: true,
    summary:
      'Three interconnected lateral cranial spaces: Temporal fossa (above zygomatic arch), Infratemporal fossa (deep to ramus/below arch), and Pterygopalatine fossa (deepest teardrop space medial to infratemporal fossa).',
    identificationTip:
      'Trace from top to deep: Temporal fossa sits above the zygomatic arch (bounded by temporal lines); pass deep under the zygomatic arch to enter the Infratemporal fossa; peek through the vertical pterygomaxillary fissure into the tiny Pterygopalatine fossa.',
    clinicalPearl:
      'Pterygopalatine fossa ("neurovascular distribution hub" of the face) houses CN V2, Pterygopalatine ganglion, and 3rd part of Maxillary artery—communicating with 7 different spaces via 7 openings!',
    pinPosition: [0.56, 0.06, 0.22],
    pinNormal: [0.95, 0.1, 0.3],
    recommendedView: 'lateral',
  },
];
