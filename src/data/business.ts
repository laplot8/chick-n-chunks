export const business = {
  name: 'Chick N Chunks',
  shortName: 'CNC',
  tagline: 'Cravings? We’ve got the chunks.',
  description: 'A modern fast food experience built around bold flavor, fresh preparation and effortless ordering.',
  phone: '+92 300 1234567',
  email: 'hello@chicknchunks.pk',
  address: 'Main Market, Gujranwala, Punjab',
  openingHours: 'Monday to Sunday • 11:00 AM to 1:00 AM',
  deliveryFee: 0,
  orderTypes: ['Delivery', 'Takeaway'],
  paymentNumbers: {
    easypaisa: '03XX XXXXXXX',
    jazzcash: '03XX XXXXXXX'
  },
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/'
  }
} as const;
