export const timelineItems = [
  {
    year: '2020',
    title: 'A Vision Takes Shape',
    desc: 'Founded in Seattle with a single sedan and an uncompromising belief: the ride should be as memorable as the destination.',
  },
  {
    year: '2021',
    title: 'First Fleet Expansion',
    desc: "Grew to five luxury vehicles. Established exclusive partnerships with Seattle's top-tier hotels and corporate accounts.",
  },
  {
    year: '2022',
    title: 'Executive Division Launches',
    desc: 'Introduced dedicated executive corporate service. Fortune 500 clients join our roster. Fleet expands to include premium SUVs.',
  },
  {
    year: '2024',
    title: 'Recognized Excellence',
    desc: "Awarded 'Best Luxury Transportation' by Seattle Business Weekly. Sprinter Shuttles added to accommodate group travel.",
  },
  {
    year: '2026',
    title: 'Today & Beyond',
    desc: 'A curated fleet of 15+ vehicles, a team of exceptional chauffeurs, and thousands of rides delivered with the same original standard.',
  },
];

export interface AboutValue {
  icon: 'target' | 'key' | 'heart' | 'diamond' | 'clock' | 'shield';
  title: string;
  desc: string;
}

export const aboutValues: AboutValue[] = [
  {
    icon: 'target',
    title: 'Precision',
    desc: 'Every detail is engineered with deliberate care. Nothing left to chance.',
  },
  {
    icon: 'key',
    title: 'Discretion',
    desc: 'Privacy is a promise. Conversations, destinations, and identities are handled with strict confidentiality.',
  },
  {
    icon: 'heart',
    title: 'Hospitality',
    desc: 'Luxury is a feeling, not a finish. We create experiences that begin before the ride and linger after.',
  },
  {
    icon: 'diamond',
    title: 'Excellence',
    desc: 'Good enough is never enough. We continuously audit quality and service standards.',
  },
  {
    icon: 'clock',
    title: 'Punctuality',
    desc: 'Time is treated as premium currency. Never late, never excuses.',
  },
  {
    icon: 'shield',
    title: 'Safety',
    desc: 'Defensive driving, inspections, background checks, and insurance are embedded into operations.',
  },
];

export const teamMembers = [
  {
    name: 'Marcus Thornton',
    role: 'Founder & CEO',
    bio: '20+ years in hospitality and luxury logistics. Former concierge director at Fairmont Olympic.',
  },
  {
    name: 'Isabella Rivera',
    role: 'Head of Chauffeurs',
    bio: 'Professional driver certification from Wheelbase Academy. Trained in defensive driving and protocol.',
  },
  {
    name: 'David Chen',
    role: 'Fleet Manager',
    bio: 'ASE Master Certified. Oversees vehicle procurement, maintenance, and detailing standards.',
  },
  {
    name: 'Sophie Lindqvist',
    role: 'Client Experience Lead',
    bio: 'Hospitality veteran from The Four Seasons. Ensures every booking becomes a seamless experience.',
  },
];

export const awards = [
  { title: 'Best Luxury Transportation', org: 'Seattle Business Weekly', year: '2024' },
  { title: 'Top-Rated Chauffeur Service', org: "TripAdvisor Travelers' Choice", year: '2024' },
  { title: '5-Star Excellence Award', org: 'Google Reviews', year: '2023-2026' },
  { title: 'Platinum Member', org: 'National Limousine Association', year: 'Since 2022' },
];

export const coverageAreas = [
  'Seattle',
  'Bellevue',
  'Redmond',
  'Kirkland',
  'SeaTac Airport',
  'Tacoma',
  'Everett',
  'Mercer Island',
];
