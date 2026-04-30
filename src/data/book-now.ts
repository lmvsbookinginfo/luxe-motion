import { APP } from '~/config/app';

export interface TrustItem {
  icon: 'clock' | 'creditOff' | 'refresh' | 'shield';
  title: string;
  desc: string;
}

export const trustItems: TrustItem[] = [
  {
    icon: 'clock',
    title: '24/7 Response',
    desc: APP.messaging.responseTimeDescription,
  },
  {
    icon: 'creditOff',
    title: 'No Deposit Required',
    desc: 'Reserve now, pay after confirmation. No card charged upfront.',
  },
  {
    icon: 'refresh',
    title: 'Flexible Changes',
    desc: 'Modify or cancel up to 12 hours before pickup with no penalty.',
  },
  {
    icon: 'shield',
    title: 'Licensed & Insured',
    desc: 'Commercial carrier insurance plus TCP-certified chauffeurs.',
  },
];
