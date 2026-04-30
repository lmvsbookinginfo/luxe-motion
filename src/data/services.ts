export interface Service {
  icon: string;
  title: string;
  desc: string;
}

export const services: Service[] = [
  {
    icon: '✈',
    title: 'Airport Transfers',
    desc: 'Seamless SeaTac pickups and drop-offs. Flight tracking, meet-and-greet, and guaranteed on-time arrival.',
  },
  {
    icon: '🏢',
    title: 'Corporate Executive',
    desc: 'Polished transportation for business professionals with discreet and reliable executive service.',
  },
  {
    icon: '♥',
    title: 'Weddings & Events',
    desc: 'Red-carpet arrivals, elegant vehicles, and chauffeurs who understand the importance of every moment.',
  },
  {
    icon: '🧭',
    title: 'City Tours & Night Out',
    desc: "Explore Seattle's best destinations while we handle the route and timing.",
  },
];
