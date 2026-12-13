import { AnatomyItem } from '../types/anatomy';

export const BONES_DATA: AnatomyItem[] = [
  // =========================================================================
  // NEUROCRANIUM (8 Bones: Frontal, Parietal x2, Occipital, Temporal x2, Sphenoid, Ethmoid)
  // =========================================================================
  {
    id: 'bone_frontal',
    name: 'Frontal Bone',
    latinName: 'Os frontale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_frontal',
    highYield: true,
    colorHex: '#D9A760',
    summary:
      'Unpaired bone forming the forehead, the roofs of both orbits, and the floor of the anterior cranial fossa.',
    identificationTip:
      'On a real skull, trace the smooth convex forehead down to the sharp supraorbital margins (look for the supraorbital notch/foramen medially), the raised superciliary arches, and the zygomatic processes curving laterally to meet the zygomatic bone.',
    clinicalPearl:
      'Contains the frontal paranasal sinuses just superior to the glabella. Trauma here can fracture the orbital roof or posterior sinus wall, risking CSF rhinorrhea.',
    articulations: [
      'Parietal bones (coronal suture)',
      'Sphenoid (greater & lesser wings)',
      'Ethmoid (cribriform plate & orbital plate)',
      'Nasal bones (frontonasal suture)',
      'Maxillae (frontal processes)',
      'Lacrimal bones',
      'Zygomatic bones (frontozygomatic suture)',
    ],
    partsAndFeatures: [
      'Squamous part (glabella, superciliary arches, frontal eminences)',
      'Orbital parts (form roof of orbit & floor of anterior cranial fossa)',
      'Nasal part (nasal spine)',
      'Supraorbital margin with supraorbital notch/foramen',
      'Zygomatic process of frontal bone',
      'Frontal crest & foramen cecum (internally)',
    ],
    pinPosition: [0.01, 0.70, 0.74],
    pinNormal: [0, 0.35, 0.94],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_parietal',
    name: 'Parietal Bones (Paired L/R)',
    latinName: 'Os parietale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_parietal',
    highYield: true,
    colorHex: '#6EA89E',
    summary:
      'Paired quadrilateral bones forming the majority of the cranial vault (calvaria) roof and lateral walls.',
    identificationTip:
      'Look for the smooth, broad dome bounded anteriorly by the coronal suture, medially by the midline sagittal suture, posteriorly by the lambdoid suture, and inferiorly by the beveled squamous suture. Notice the faint superior and inferior temporal lines.',
    clinicalPearl:
      'The inner surface bears deep branching arterial grooves for the middle meningeal artery. Anteroinferior fractures at the pterion lacerate this vessel, causing an arterial epidural hematoma (biconvex/lens-shaped on CT).',
    articulations: [
      'Opposite parietal (sagittal suture)',
      'Frontal bone (coronal suture)',
      'Occipital bone (lambdoid suture)',
      'Temporal bone (squamous & parietomastoid sutures)',
      'Sphenoid greater wing (sphenoparietal suture at pterion)',
    ],
    partsAndFeatures: [
      'Parietal eminence (tuber)',
      'Superior & inferior temporal lines (temporalis fascia/muscle origin)',
      'Parietal foramen (emissary vein near sagittal suture posteriorly)',
      'Groove for superior sagittal sinus (internal)',
      'Grooves for middle meningeal vessels (internal)',
      'Granular foveolae (arachnoid granulations)',
    ],
    pinPosition: [0.65, 0.68, -0.34],
    pinNormal: [0.68, 0.73, 0.0],
    recommendedView: 'lateral',
  },
  {
    id: 'bone_occipital',
    name: 'Occipital Bone',
    latinName: 'Os occipitale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_occipital',
    highYield: true,
    colorHex: '#7B94B8',
    summary:
      'Unpaired trapezoidal bone forming the posterior wall and posterior base of the skull, enclosing the foramen magnum.',
    identificationTip:
      'Identify the large oval foramen magnum inferiorly flanked by two kidney-shaped occipital condyles. Posteriorly, feel the prominent midline bump (external occipital protuberance / inion) with curving superior and inferior nuchal lines.',
    clinicalPearl:
      'Internally, the cruciform eminence marks the confluence of sinuses (torcular Herophili) and divides the occipital pole fossae above from the cerebellar fossae below. The clivus slopes forward to meet the sphenoid.',
    articulations: [
      'Parietal bones (lambdoid suture)',
      'Temporal bones (occipitomastoid suture)',
      'Sphenoid body (spheno-occipital synchondrosis / clivus)',
      'Atlas / C1 vertebra (atlanto-occipital joint via occipital condyles)',
    ],
    partsAndFeatures: [
      'Squamous part (external & internal occipital protuberances, nuchal lines)',
      'Basilar part (clivus, pharyngeal tubercle)',
      'Lateral / Condylar parts (occipital condyles, hypoglossal canals, jugular tubercles)',
      'Foramen magnum',
      'Grooves for transverse & sigmoid sinuses',
    ],
    pinPosition: [0.0, 0.14, -1.00],
    pinNormal: [0, -0.1, -0.99],
    recommendedView: 'posterior',
  },
  {
    id: 'bone_temporal',
    name: 'Temporal Bones (Paired L/R)',
    latinName: 'Os temporale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_temporal',
    highYield: true,
    colorHex: '#B882A3',
    summary:
      'Complex paired bones forming the inferolateral cranial wall and skull base, housing the middle and inner ear.',
    identificationTip:
      'On the lateral side, spot the external acoustic meatus (ear canal), the blunt mastoid process behind it, the needle-like styloid process anteromedial to the mastoid, and the zygomatic process projecting forward to form the zygomatic arch. Internally, look for the dense triangular petrous ridge.',
    clinicalPearl:
      'Petrous temporal bone fractures are divided into longitudinal (conductive hearing loss, TM rupture, CN VII ~20%) and transverse (sensorineural hearing loss, vertigo, CN VII ~50%, hemotympanum). Battle sign = mastoid ecchymosis.',
    articulations: [
      'Parietal bone (squamous & parietomastoid sutures)',
      'Occipital bone (occipitomastoid suture)',
      'Sphenoid (greater wing)',
      'Zygomatic bone (temporozygomatic suture on arch)',
      'Mandible (temporomandibular joint at mandibular fossa)',
    ],
    partsAndFeatures: [
      'Squamous part (zygomatic process, mandibular fossa, articular tubercle)',
      'Tympanic part (external acoustic meatus ring)',
      'Mastoid part (mastoid process, mastoid notch, mastoid air cells)',
      'Styloid process & stylomastoid foramen',
      'Petrous part (internal acoustic meatus, carotid canal, arcuate eminence, tegmen tympani)',
    ],
    pinPosition: [0.64, -0.02, -0.10],
    pinNormal: [0.98, 0.05, -0.15],
    recommendedView: 'lateral',
  },
  {
    id: 'bone_sphenoid',
    name: 'Sphenoid Bone',
    latinName: 'Os sphenoidale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_sphenoid',
    highYield: true,
    colorHex: '#C76D6D',
    summary:
      'Bat-shaped unpaired "keystone" bone of the cranial base that articulates with all other neurocranial bones and anchors the middle cranial fossa.',
    identificationTip:
      'Externally, find its greater wing at the temple (pterion) and inferiorly look for the paired medial and lateral pterygoid plates behind the maxilla. Internally (with skullcap off), look for the saddle-shaped sella turcica in the midline flanked by the lesser and greater wings.',
    clinicalPearl:
      'The sphenoid body houses the sphenoid sinus directly beneath the pituitary gland (sella turcica)—allowing transsphenoidal pituitary surgery through the nasal cavity. Cavernous sinuses flank the sphenoid body bilaterally.',
    articulations: [
      'Frontal, Parietal, Temporal, Occipital (all neurocranial bones)',
      'Ethmoid (anteriorly)',
      'Vomer, Palatine, Zygomatic, Maxilla (facial bones)',
    ],
    partsAndFeatures: [
      'Body (sella turcica: tuberculum sellae, hypophyseal fossa, dorsum sellae, sphenoid sinus)',
      'Lesser wings (optic canal, anterior clinoid processes, superior edge of SOF)',
      'Greater wings (foramina rotundum, ovale, spinosum; orbital & temporal surfaces)',
      'Pterygoid processes (medial plate + pterygoid hamulus, lateral plate, pterygoid fossa)',
    ],
    pinPosition: [0.01, 0.03, 0.22],
    pinNormal: [0.0, 1.0, 0.0],
    recommendedView: 'internal',
    requiresCutaway: true,
  },
  {
    id: 'bone_ethmoid',
    name: 'Ethmoid Bone',
    latinName: 'Os ethmoidale',
    category: 'bone',
    subgroup: 'Neurocranium',
    boneId: 'bone_ethmoid',
    highYield: true,
    colorHex: '#699B6E',
    summary:
      'Delicate, spongy unpaired bone located between the orbits, forming the roof of the nasal cavity, superior nasal septum, and medial orbital walls.',
    identificationTip:
      'Internally in the anterior cranial fossa, look in the midline for the shark-fin-like crista galli rising from the perforated cribriform plate. Anteriorly inside the orbit, its paper-thin orbital plate (lamina papyracea) forms most of the medial orbital wall; inside the nose, its perpendicular plate forms the upper septum.',
    clinicalPearl:
      'Fracture of the cribriform plate tears olfactory nerve (CN I) rootlets (anosmia) and arachnoid mater, producing CSF rhinorrhea (clear fluid dripping from nose, positive for beta-2 transferrin).',
    articulations: [
      'Frontal bone',
      'Sphenoid bone',
      'Nasal bones & Maxillae',
      'Lacrimal & Palatine bones',
      'Vomer & Inferior nasal conchae',
    ],
    partsAndFeatures: [
      'Crista galli (falx cerebri attachment)',
      'Cribriform plate (olfactory foramina for CN I)',
      'Perpendicular plate (superior bony nasal septum)',
      'Ethmoidal labyrinths (air cells, orbital plate / lamina papyracea)',
      'Superior & middle nasal conchae (turbinates)',
    ],
    pinPosition: [0.0, 0.08, 0.58],
    pinNormal: [0.0, 1.0, 0.2],
    recommendedView: 'internal',
    requiresCutaway: true,
  },

  // =========================================================================
  // VISCEROCRANIUM / FACIAL SKELETON (14 Bones)
  // =========================================================================
  {
    id: 'bone_maxilla',
    name: 'Maxillae (Paired L/R)',
    latinName: 'Maxilla',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_maxilla',
    highYield: true,
    colorHex: '#D1935A',
    summary:
      'Paired central bones of the midface forming the upper jaw, anterior 2/3 of the hard palate, lateral nasal walls, and floors of the orbits.',
    identificationTip:
      'Identify the upper dental arch, the pear-shaped piriform nasal aperture framed medially, the infraorbital foramen just below the orbital rim, and the anterior 2/3 of the bony roof of the mouth (palatine processes) meeting at the intermaxillary suture.',
    clinicalPearl:
      'Le Fort fractures (I: horizontal above teeth; II: pyramidal through nasal bridge & infraorbital rim; III: craniofacial disjunction). Infraorbital nerve (V2) numbness is classic in orbital floor blowout or Le Fort II fractures.',
    articulations: [
      'Opposite maxilla (intermaxillary & median palatine sutures)',
      'Frontal, Nasal, Lacrimal, Ethmoid, Zygomatic, Palatine, Vomer, Inferior nasal concha, Sphenoid',
    ],
    partsAndFeatures: [
      'Body (maxillary sinus, infraorbital foramen, canine fossa)',
      'Frontal process (medial orbital margin)',
      'Zygomatic process (articulates with zygomatic bone)',
      'Alveolar process (upper tooth sockets)',
      'Palatine process (anterior 2/3 hard palate, incisive fossa)',
      'Anterior nasal spine',
    ],
    pinPosition: [0.20, -0.28, 0.79],
    pinNormal: [0.35, -0.1, 0.93],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_mandible',
    name: 'Mandible',
    latinName: 'Mandibula',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_mandible',
    highYield: true,
    colorHex: '#C7B89E',
    summary:
      'Largest, strongest, and only freely movable bone of the skull (excluding ear ossicles), forming the lower jaw and articulating at the TMJ.',
    identificationTip:
      'Spot the U-shaped horizontal body (with mental protuberance and bilateral mental foramina below the 2nd premolars), the angle (gonion), and the vertical ramus ending superiorly in the sharp anterior coronoid process and rounded posterior condylar process.',
    clinicalPearl:
      'Because the mandible is a U-shaped ring, blunt trauma frequently causes bilateral ("contrecoup") fractures—for example, a parasymphyseal fracture on one side paired with a contralateral subcondylar fracture. Look for step-off malocclusion and mental nerve (V3) paresthesia.',
    articulations: [
      'Temporal bones bilaterally (Temporomandibular joint / TMJ)',
    ],
    partsAndFeatures: [
      'Body (mental protuberance, mental tubercles, mental foramen, oblique line, mylohyoid line, alveolar part)',
      'Angle of mandible (masseter laterally, medial pterygoid medially)',
      'Ramus (mandibular foramen & lingula on medial surface)',
      'Coronoid process (temporalis insertion)',
      'Condylar process (head & neck; lateral pterygoid insertion)',
      'Mandibular notch',
    ],
    pinPosition: [0.0, -0.84, 0.82],
    pinNormal: [0.0, -0.2, 0.98],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_zygomatic',
    name: 'Zygomatic Bones (Paired L/R)',
    latinName: 'Os zygomaticum',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_zygomatic',
    highYield: true,
    colorHex: '#7FA9C9',
    summary:
      'Paired cheek ("malar") bones forming the prominence of the cheeks, inferolateral orbital rims, and anterior half of the zygomatic arches.',
    identificationTip:
      'Follow the inferolateral corner of the orbit outward: the 3-legged star-like bone sends a frontal process up to the frontal bone, a temporal process back to form the zygomatic arch, and a maxillary process medially. Look for the tiny zygomaticofacial foramen on its lateral face.',
    clinicalPearl:
      'A "tripod" (zygomaticomaxillary complex / ZMC) fracture separates all 4 sutures (frontozygomatic, zygomaticotemporal, zygomaticomaxillary, sphenozygomatic), flattening the cheek and risking trismus if it impinges on the temporalis/coronoid process.',
    articulations: [
      'Frontal bone (frontozygomatic suture)',
      'Temporal bone (temporozygomatic suture)',
      'Maxilla (zygomaticomaxillary suture)',
      'Sphenoid greater wing (sphenozygomatic suture)',
    ],
    partsAndFeatures: [
      'Lateral surface with zygomaticofacial foramen',
      'Frontal process (lateral orbital rim)',
      'Temporal process (anterior half of zygomatic arch)',
      'Orbital surface (zygomatico-orbital foramen)',
    ],
    pinPosition: [0.50, -0.13, 0.62],
    pinNormal: [0.78, 0.0, 0.62],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_nasal',
    name: 'Nasal Bones (Paired L/R)',
    latinName: 'Os nasale',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_nasal',
    highYield: true,
    colorHex: '#8FB98D',
    summary:
      'Paired small oblong bones meeting at the midline internasal suture to form the bony bridge of the nose.',
    identificationTip:
      'Look right between the medial margins of the orbits below the glabella. Together they form the superior roof of the piriform aperture; the point where they meet the frontal bone is the Nasion.',
    clinicalPearl:
      'Most frequently fractured facial bones due to their prominent anterior projection. Check for septal hematoma to avoid saddle-nose deformity and avascular necrosis of septal cartilage.',
    articulations: [
      'Frontal bone (frontonasal suture at Nasion)',
      'Opposite nasal bone (internasal suture)',
      'Maxilla (nasomaxillary suture)',
      'Ethmoid (perpendicular plate posteriorly)',
    ],
    partsAndFeatures: [
      'Bridge of nose',
      'External nasal foramen (transmits external nasal vein)',
      'Superior margin of piriform aperture',
    ],
    pinPosition: [0.03, -0.02, 0.92],
    pinNormal: [0.15, 0.25, 0.96],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_lacrimal',
    name: 'Lacrimal Bones (Paired L/R)',
    latinName: 'Os lacrimale',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_lacrimal',
    highYield: true,
    colorHex: '#D1B36B',
    summary:
      'Smallest and most fragile paired bones of the face, located in the anterior medial wall of each orbit.',
    identificationTip:
      'Look inside the medial orbital wall directly posterior to the frontal process of the maxilla. Identify the vertical groove (lacrimal fossa) bounded posteriorly by the sharp posterior lacrimal crest—that groove cradles the lacrimal sac.',
    clinicalPearl:
      'Together with the maxilla, the lacrimal bone forms the fossa for the lacrimal sac, which drains tears via the nasolacrimal duct into the inferior nasal meatus.',
    articulations: [
      'Frontal bone',
      'Maxilla (frontal process)',
      'Ethmoid (orbital plate)',
      'Inferior nasal concha',
    ],
    partsAndFeatures: [
      'Lacrimal groove / fossa for lacrimal sac',
      'Posterior lacrimal crest',
      'Lacrimal hamulus',
    ],
    pinPosition: [0.14, -0.07, 0.70],
    pinNormal: [0.6, 0.1, 0.78],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_palatine',
    name: 'Palatine Bones (Paired L/R)',
    latinName: 'Os palatinum',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_palatine',
    highYield: true,
    colorHex: '#A688C4',
    summary:
      'L-shaped paired bones forming the posterior 1/3 of the hard palate, part of the lateral nasal wall, and a tiny triangular portion of the orbital floor.',
    identificationTip:
      'Flip the skull to view the roof of the mouth (Norma basalis). Posterior to the transverse palatine suture sits the horizontal plate of the palatine bone, ending in the midline posterior nasal spine and pierced posterolaterally by the greater and lesser palatine foramina.',
    clinicalPearl:
      'The vertical (perpendicular) plate forms the medial wall of the pterygopalatine fossa and contains the sphenopalatine foramen (transmitting the sphenopalatine artery—primary source of severe posterior epistaxis).',
    articulations: [
      'Opposite palatine bone',
      'Maxilla (transverse palatine suture)',
      'Sphenoid (pterygoid processes)',
      'Ethmoid, Vomer, Inferior nasal concha',
    ],
    partsAndFeatures: [
      'Horizontal plate (posterior 1/3 hard palate, posterior nasal spine)',
      'Perpendicular plate (sphenopalatine notch/foramen)',
      'Greater & lesser palatine foramina',
      'Orbital, sphenoidal, and pyramidal processes',
    ],
    pinPosition: [0.11, -0.34, 0.38],
    pinNormal: [0.0, -1.0, 0.0],
    recommendedView: 'inferior',
    requiresHideMandible: true,
  },
  {
    id: 'bone_inf_nasal_concha',
    name: 'Inferior Nasal Conchae (Paired L/R)',
    latinName: 'Concha nasalis inferior',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_inf_nasal_concha',
    highYield: true,
    colorHex: '#6DB3A8',
    summary:
      'Paired independent scroll-like facial bones attached along the lateral wall of the nasal cavity, inferior to the ethmoid conchae.',
    identificationTip:
      'Look directly through the anterior piriform nasal aperture on a real skull: the lowest curved bony shelf projecting medially from each lateral nasal wall is the inferior nasal concha (unlike the superior and middle conchae, which are parts of the ethmoid bone!).',
    clinicalPearl:
      'Creates the inferior nasal meatus beneath it—the exact drainage site of the nasolacrimal duct (why crying makes your nose run!).',
    articulations: [
      'Maxilla',
      'Lacrimal bone',
      'Ethmoid bone',
      'Palatine bone',
    ],
    partsAndFeatures: [
      'Curved medial surface (turbinate)',
      'Maxillary, lacrimal, and ethmoidal processes',
      'Overlies the inferior nasal meatus',
    ],
    pinPosition: [0.09, -0.29, 0.65],
    pinNormal: [-0.4, 0.1, 0.9],
    recommendedView: 'anterior',
  },
  {
    id: 'bone_vomer',
    name: 'Vomer',
    latinName: 'Vomer',
    category: 'bone',
    subgroup: 'Viscerocranium',
    boneId: 'bone_vomer',
    highYield: true,
    colorHex: '#D17D98',
    summary:
      'Unpaired plowshare-shaped bone forming the posteroinferior portion of the bony nasal septum.',
    identificationTip:
      'Easiest to identify from the inferior/posterior view (Norma basalis): look between the two posterior nasal openings (choanae) where the sharp vertical edge of the vomer divides left from right, flaring superiorly into two alae against the sphenoid body.',
    clinicalPearl:
      'Articulates superiorly with the perpendicular plate of the ethmoid and anteriorly with the septal cartilage. Deviation of the vomer/septum can obstruct nasal airflow and complicate nasotracheal intubation.',
    articulations: [
      'Ethmoid (perpendicular plate)',
      'Sphenoid body (via alae of vomer)',
      'Maxillae & Palatine bones (nasal crest)',
      'Septal nasal cartilage (in life)',
    ],
    partsAndFeatures: [
      'Alae (wings) articulating with sphenoid rostrum',
      'Posterior free border dividing the choanae',
      'Groove for nasopalatine nerve & vessels',
    ],
    pinPosition: [0.0, -0.24, 0.32],
    pinNormal: [0.0, -0.3, -0.95],
    recommendedView: 'inferior',
    requiresHideMandible: true,
  },

  // =========================================================================
  // ACCESSORY & CERVICAL REFERENCE (Hyoid + Atlas/Axis/Cervical Spine)
  // =========================================================================
  {
    id: 'bone_hyoid',
    name: 'Hyoid Bone',
    latinName: 'Os hyoideum',
    category: 'bone',
    subgroup: 'Accessory & Cervical',
    boneId: 'bone_hyoid',
    highYield: true,
    colorHex: '#E0C070',
    summary:
      'U-shaped bone suspended in the anterior neck at the C3 vertebral level; the only bone in the body that does not articulate with any other bone.',
    identificationTip:
      'Floating just inferior and posterior to the mandibular body, look for its central anterior body and two pairs of horns: long sweeping greater horns (cornua majora) projecting posterosuperiorly and tiny cone-shaped lesser horns.',
    clinicalPearl:
      'Suspended by the stylohyoid ligaments and suprahyoid/infrahyoid muscles. Fracture of the hyoid bone is a classic forensic indicator of manual strangulation or hanging.',
    articulations: [
      'No bony articulations (attached via stylohyoid ligament to styloid process of temporal bone and thyrohyoid membrane to thyroid cartilage)',
    ],
    partsAndFeatures: [
      'Body (anterior attachment for geniohyoid, mylohyoid, sternohyoid, omohyoid)',
      'Greater horns / Cornua majora (hyoglossus, middle pharyngeal constrictor, thyrohyoid)',
      'Lesser horns / Cornua minora (stylohyoid ligament attachment)',
    ],
    pinPosition: [0.0, -0.94, 0.39],
    pinNormal: [0.0, 0.0, 1.0],
    recommendedView: 'neck',
  },
  {
    id: 'bone_cervical_atlas',
    name: 'Cervical Spine (C1 Atlas – C7) Reference',
    latinName: 'Vertebrae cervicales',
    category: 'bone',
    subgroup: 'Accessory & Cervical',
    boneId: 'bone_cervical_atlas',
    highYield: true,
    colorHex: '#94A3B8',
    summary:
      'Cervical vertebrae supporting the skull at the atlanto-occipital joint (C1/Occiput = "Yes" nod) and atlanto-axial joint (C1/C2 = "No" rotation), anchoring deep & lateral neck muscles.',
    identificationTip:
      'C1 (Atlas) has no vertebral body or spinous process—just an anterior/posterior arch and large lateral masses cradling the occipital condyles. C2 (Axis) has the upward odontoid process (dens). Look for transverse foramina carrying the vertebral arteries.',
    clinicalPearl:
      'Jefferson fracture = burst fracture of C1 arches from axial loading. Hangman fracture = C2 pars interarticularis fracture. Transverse processes of C1–C7 provide origins for the scalene and levator scapulae muscles.',
    articulations: [
      'Occipital condyles (Atlanto-occipital joint)',
      'C1–C2 Atlanto-axial joint (median & lateral)',
    ],
    partsAndFeatures: [
      'C1 Atlas (lateral masses, posterior arch, transverse processes)',
      'C2 Axis (dens / odontoid process, bifid spinous process)',
      'Transverse foramina (C1–C6 transmit vertebral artery)',
      'C7 Vertebra prominens',
    ],
    pinPosition: [0.0, -0.64, -0.45],
    pinNormal: [0.0, 0.0, -1.0],
    recommendedView: 'neck',
  },
];
