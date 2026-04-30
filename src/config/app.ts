export const APP = {
  companyName: 'Luxe Motion VIP',
  support: {
    phoneDisplay: '+1 (206) 898-0147',
    phoneRaw: '206898-0147',
    phoneHref: 'tel:2068980147',
    bookingEmail: import.meta.env.LUXE_MOTION_VIP_EMAIL,
    bookingEmailHref: `mailto:${import.meta.env.LUXE_MOTION_VIP_EMAIL}`,
    infoEmail: import.meta.env.LUXE_MOTION_VIP_EMAIL,
    infoEmailHref: `mailto:${import.meta.env.LUXE_MOTION_VIP_EMAIL}`,
    addressShort: 'Seattle, WA',
    region: 'Greater Puget Sound Region',
    serviceArea: 'Greater Seattle & Puget Sound',
    availability: '24/7 Availability',
  },
  messaging: {
    responseTimeShort: '15 minutes',
    responseTimeLabel: 'Response within 15 minutes',
    responseTimeDescription: 'Human-confirmed in 15 minutes day, night, and holidays.',
    airportPickupNote: 'Note: An additional $25 fee applies when pickup is requested inside the airport.',
    confidentiality: 'Your information is confidential. We never share your details with third parties.',
  },
} as const;
