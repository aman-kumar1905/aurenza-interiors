import modernResidence from '../assets/images/projects/modern-residence.jpg'
import earthForm from '../assets/images/projects/earth-form.jpg'
import earthFormDetail from '../assets/images/projects/earth-form-detail.jpg'
import quietVilla from '../assets/images/projects/quiet-villa.jpg'
import urbanExecutive from '../assets/images/projects/urban-executive.jpg'
import urbanExecutiveDetail from '../assets/images/projects/urban-executive-detail.jpg'
import introArchitecture from '../assets/images/intro/intro-architecture.jpg'
import philosophyMain from '../assets/images/philosophy/philosophy-main.jpg'
import processMain from '../assets/images/process-story/process-main.jpg'
import stoneImg from '../assets/images/materials/stone.jpg'
import woodImg from '../assets/images/materials/wood.jpg'
import metalImg from '../assets/images/materials/metal.jpg'

// Demo/concept projects — not claimed real client work. Replace with real
// project photography and names when available.
export const projects = [
  {
    id: 'modern-residence',
    title: 'The Modern Residence',
    category: 'Contemporary Residential',
    location: 'South Delhi, India',
    area: '3,200 sq.ft',
    scope: 'Full Turnkey Architecture & Bespoke Joinery',
    timeline: '18 Weeks',
    brief:
      'A sunlit four-bedroom urban residence reimagined around continuous sightlines and warm architectural restraint. Floor-to-ceiling glazing frames custom white-oak millwork, honed travertine thresholds, and concealed circadian lighting.',
    deliverables: [
      'Spatial restructuring & civil MEP layouts',
      'Bespoke white-oak wardrobes & fluted wall paneling',
      'Italian travertine flooring & monolithic kitchen island',
      'Lutron-ready architectural lighting & soft furnishings',
    ],
    palette: [
      { name: 'Honed Travertine', hex: '#D8CFC2' },
      { name: 'Smoked White Oak', hex: '#8A6E53' },
      { name: 'Brushed Champagne Brass', hex: '#C9A876' },
      { name: 'Obsidian Bronze', hex: '#2A2623' },
    ],
    image: modernResidence,
    secondaryImage: null,
    gallery: [
      { src: modernResidence, alt: 'The Modern Residence main living pavilion' },
      { src: introArchitecture, alt: 'Minimalist architectural staircase detail' },
      { src: philosophyMain, alt: 'Warm oak and natural stone joinery' },
    ],
    layout: 'wide',
  },
  {
    id: 'earth-form',
    title: 'Earth & Form',
    category: 'Luxury Apartment',
    location: 'Bandra West, Mumbai',
    area: '2,450 sq.ft',
    scope: 'Complete Interior Design & Custom Millwork',
    timeline: '14 Weeks',
    brief:
      'Designed as a calm coastal sanctuary above the city, pairing lime-plastered walls with raw teak and hand-woven linen textures. Every threshold softens urban pace through tactile natural finishes and diffused warm illumination.',
    deliverables: [
      'Hand-troweled mineral lime-plaster wall finishes',
      'Custom Burma teak dining & media credenza',
      'Modular German-hardware kitchen in matte lacquer',
      'Curated linen drapery & sculptural pendant lighting',
    ],
    palette: [
      { name: 'Mineral Limewash', hex: '#EDE4D6' },
      { name: 'Aged Burma Teak', hex: '#6B5B4D' },
      { name: 'Raw Linen Weave', hex: '#C8BCA9' },
      { name: 'Aged Bronze', hex: '#4B4138' },
    ],
    image: earthForm,
    secondaryImage: earthFormDetail,
    gallery: [
      { src: earthForm, alt: 'Earth & Form warm open-plan apartment living room' },
      { src: earthFormDetail, alt: 'Earth & Form tactile timber and stone vignette' },
      { src: woodImg, alt: 'Custom timber grain and finish sample' },
    ],
    layout: 'split',
  },
  {
    id: 'quiet-villa',
    title: 'The Quiet Villa',
    category: 'Contemporary Villa',
    location: 'Dubai Hills, UAE',
    area: '4,800 sq.ft',
    scope: 'Architectural Remodel & Turnkey Execution',
    timeline: '22 Weeks',
    brief:
      'A double-height desert villa calibrated for indoor-outdoor living and quiet acoustic stillness. Monolithic stone slabs, recessed brass reveals, and cantilevered timber stairs anchor the central courtyard.',
    deliverables: [
      'Double-height foyer & cantilevered staircase remodel',
      'Bookmatched Pietra Grey marble wet & dry kitchens',
      'Custom walk-in dressing suite with smoked glass',
      'Automated shading, climate integration & terrace lounge',
    ],
    palette: [
      { name: 'Warm Alabaster', hex: '#F7F3EC' },
      { name: 'Pietra Grey Stone', hex: '#5A5652' },
      { name: 'Champagne Gold', hex: '#C9A876' },
      { name: 'Charcoal Ash', hex: '#1E1C1A' },
    ],
    image: quietVilla,
    secondaryImage: null,
    gallery: [
      { src: quietVilla, alt: 'The Quiet Villa double-height residence interior' },
      { src: stoneImg, alt: 'Bookmatched architectural stone surface' },
      { src: processMain, alt: 'Material palette and architectural mood board' },
    ],
    layout: 'tall',
  },
  {
    id: 'urban-executive',
    title: 'Urban Executive',
    category: 'Commercial Interior',
    location: 'Mayfair, London',
    area: '3,600 sq.ft',
    scope: 'Workspace Architecture & Acoustic Fit-Out',
    timeline: '12 Weeks',
    brief:
      'An executive private-equity headquarters blending gallery-grade calm with discreet acoustic performance. Smoked walnut partitions, blackened steel glazing, and leather-inset boardroom joinery support focused client hospitality.',
    deliverables: [
      'Acoustic double-glazed executive suite partitions',
      'Bespoke boardroom table with concealed AV routing',
      'Reception stone monolith & hospitality coffee bar',
      'Commercial HVAC, access control & task lighting',
    ],
    palette: [
      { name: 'Blackened Steel', hex: '#23211F' },
      { name: 'American Walnut', hex: '#5C4636' },
      { name: 'Saddle Taupe', hex: '#A69682' },
      { name: 'Brushed Brass', hex: '#C9A876' },
    ],
    image: urbanExecutive,
    secondaryImage: urbanExecutiveDetail,
    gallery: [
      { src: urbanExecutive, alt: 'Urban Executive boardroom and lounge interior' },
      { src: urbanExecutiveDetail, alt: 'Urban Executive architectural joinery detail' },
      { src: metalImg, alt: 'Blackened steel and brushed brass architectural finish' },
    ],
    layout: 'split',
  },
]
