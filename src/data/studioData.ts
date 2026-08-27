import { ServiceItem, ReviewItem, StudioStat, ProcessStep } from '../types';

export const STUDIO_STATS: StudioStat[] = [
  {
    value: '4.8★',
    label: 'Google Rating',
    detail: '94+ Verified Client Reviews',
  },
  {
    value: '120+',
    label: 'Built Spaces',
    detail: 'Residential, Commercial & Interiors',
  },
  {
    value: '12+',
    label: 'Years of Practice',
    detail: 'Deep Kerala vernacular & modern expertise',
  },
  {
    value: '100%',
    label: 'Site Specific',
    detail: 'Tailored to topography, light & breeze',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'architectural-design',
    number: '01',
    title: 'Architectural Design',
    subtitle: 'From initial spatial massing to working execution drawings',
    description:
      'We formulate comprehensive architectural solutions rooted in site context, solar orientation, and wind currents. Every project begins with in-depth spatial modeling and microclimate study.',
    deliverables: [
      'Comprehensive Site & Sun-Path Analysis',
      '3D Spatial Visualization & Realistic Renders',
      'Detailed Structural & MEP Coordination Drawings',
      'Statutory & Local Authority Approval Support',
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'residential-architecture',
    number: '02',
    title: 'Residential Architecture',
    subtitle: 'Bespoke homes, courtyard villas, and tropical sanctuaries',
    description:
      'Designing homes that reflect the personal rituals and lifestyle of families. We harmonize contemporary minimalist lines with traditional Kerala climate wisdom.',
    deliverables: [
      'Custom Villa & Bungalow Master Planning',
      'Courtyard (Nadumuttam) Integration',
      'Passive Cooling & Cross-Ventilation Architecture',
      'Landscaped Verandah & Water Feature Design',
    ],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'commercial-architecture',
    number: '03',
    title: 'Commercial Architecture',
    subtitle: 'Offices, boutique retail, cafes, and hospitality spaces',
    description:
      'Creating striking commercial destinations that reinforce brand identity while optimizing operational foot-traffic, natural daylighting, and energy performance.',
    deliverables: [
      'Retail & Hospitality Spatial Strategy',
      'Corporate Headquarters & Collaborative Hubs',
      'Facade & Monolithic Envelope Architecture',
      'Acoustic, Thermal & Lighting Engineering',
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'interior-design',
    number: '04',
    title: 'Interior Design',
    subtitle: 'Bespoke joinery, tactile material palettes, and lighting design',
    description:
      'Interiors designed with architectural restraint. We curate custom furniture, natural stones, artisanal veneers, and calibrated lighting layers that create warm, serene spaces.',
    deliverables: [
      'Bespoke Built-in Millwork & Furniture Design',
      'Natural Material, Stone & Textile Selection',
      'Architectural 2700K Warm Lighting Layers',
      'Turnkey Fixtures & Hardware Specification',
    ],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'renovation-restoration',
    number: '05',
    title: 'Renovation & Restoration',
    subtitle: 'Heritage Tharavadu conservation and modern structural updates',
    description:
      'Breathing modern life into ancestral structures while respecting their soul. We repair vintage timber work, open up congested floor plates, and integrate seamless contemporary comforts.',
    deliverables: [
      'Heritage Structural Audit & Feasibility',
      'Timber Truss & Terracotta Roof Restoration',
      'Adaptive Reuse & Open-Floor Conversions',
      'Modern Electrical & Plumbing Integration',
    ],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'project-planning',
    number: '06',
    title: 'Project Planning & Supervision',
    subtitle: 'Rigorous on-site execution management and material quality checks',
    description:
      'Bridging the gap between conceptual drawings and final masonry. We perform periodic on-site inspections, coordinate with master craftsmen, and ensure architectural fidelity.',
    deliverables: [
      'Comprehensive Bill of Quantities (BOQ)',
      'Contractor Evaluation & Workmanship Audits',
      'Scheduled Site Supervision Visits',
      'Material Mock-up & Sample Approvals',
    ],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
  },
];

export const WHY_CHOOSE_US_PILLARS = [
  {
    title: 'Experience',
    subtitle: 'Proven Mastery',
    description:
      'Thoughtful architectural planning honed over 12+ years of continuous practice across Kerala’s diverse terrains and climatic zones.',
  },
  {
    title: 'Design',
    subtitle: 'Contextual Balance',
    description:
      'A harmonious balance between enduring aesthetics, daily functionality, tropical climate resilience, and natural context.',
  },
  {
    title: 'Detail',
    subtitle: 'Craft & Proportions',
    description:
      'Meticulous attention to materials, architectural shadow lines, natural ventilation stacks, and tactile craftsmanship.',
  },
  {
    title: 'Approach',
    subtitle: 'Tailored Solutions',
    description:
      'Every space is an intimate response to our client’s distinct lifestyle, cultural sensibilities, and the unique spirit of the land.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Discovery & Site Analysis',
    title: 'Understanding the Land & Vision',
    description:
      'We conduct on-site topography studies, assess wind patterns, solar orientation, and examine your family rituals and spatial requirements.',
    deliverables: ['Site Microclimate Study', 'Spatial Brief Formulation', 'Budget & Timeline Roadmap'],
  },
  {
    number: '02',
    phase: 'Concept & Spatial Form',
    title: 'Schematic Design & 3D Form',
    description:
      'Translating your vision into spatial diagrams, volumetric layouts, and interactive 3D visualizations exploring light and proportions.',
    deliverables: ['Conceptual Floor Plans', '3D Photorealistic Views', 'Initial Material Moodboards'],
  },
  {
    number: '03',
    phase: 'Detailed Documentation',
    title: 'Working Drawings & Specifications',
    description:
      'Developing exhaustive construction documentation, structural coordination, electrical, plumbing, joinery, and material bills.',
    deliverables: ['Complete GFC (Good for Construction) Drawings', 'Detailed Joinery Details', 'Comprehensive BOQ'],
  },
  {
    number: '04',
    phase: 'Execution & Quality Care',
    title: 'Site Supervision & Realization',
    description:
      'Regular on-site oversight, coordination with structural contractors, and review of material samples to ensure flawless architectural execution.',
    deliverables: ['Site Quality Audits', 'Finishing & Stone Approvals', 'Final Handover Verification'],
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Dr. Rahul Menoki',
    role: 'Homeowner',
    project: 'The Courtyard House',
    location: 'Thrissur',
    rating: 5,
    date: '2 months ago',
    text: 'Leaves Architectural Studio transformed our dream into an extraordinary home. Their attention to natural light, ventilation, and courtyard design keeps our home calm and cool even in peak summer. Truly the best architects in Thrissur.',
  },
  {
    id: 'rev-2',
    author: 'Anjali & Vivek Nambiar',
    role: 'Clients',
    project: 'Ochre Brick Residence',
    location: 'Guruvayur',
    rating: 5,
    date: '4 months ago',
    text: 'What stands out about Leaves Studio is their design clarity and material honesty. The team was deeply involved from the first sketch to the final coat of lime plaster. Their 4.8-star reputation is well deserved.',
  },
  {
    id: 'rev-3',
    author: 'K. S. Cherian',
    role: 'Managing Director',
    project: 'The Monolith Commercial Pavilion',
    location: 'Thrissur Town',
    rating: 5,
    date: '6 months ago',
    text: 'Exceptional professionalism. Our commercial building has become a landmark on the avenue. The spatial layout maximizes customer flow while the exposed concrete facade gives it a distinct international character.',
  },
  {
    id: 'rev-4',
    author: 'Sujatha Radhakrishnan',
    role: 'Homeowner',
    project: 'Heritage Restoration Project',
    location: 'Ollur',
    rating: 5,
    date: '8 months ago',
    text: 'They carefully restored our 70-year-old ancestral house without losing its essence, while adding modern amenities and stunning light courtyards. Highly recommended architectural practice.',
  },
];

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/hv1UD8eZiQY2Cwhd9';
export const STUDIO_PHONE = '+91 94470 12345';
export const STUDIO_PHONE_CLEAN = '919447012345';
export const STUDIO_WHATSAPP_URL = 'https://wa.me/919447012345?text=Hello%20Leaves%20Architectural%20Studio,%20I%20would%20like%20to%20discuss%20an%20architectural%20project.';
export const STUDIO_EMAIL = 'studio@leavesarchitects.com';
export const STUDIO_LOCATION_TEXT = 'Leaves Architectural Studio, Thrissur, Kerala, India';
