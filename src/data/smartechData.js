export const BUSINESS_INFO = {
  name: 'SMARTECH AUTOMATION',
  category: 'Home automation company in Nagpur, Maharashtra',
  description:
    'Home automation company providing integrated security and intuitive smart home control solutions.',
  rating: '4.9',
  reviewCount: 89,
  address: '101, Wardha Rd, Sonegaon, Nagpur, Maharashtra 440025',
  phoneDisplay: '091090 00635',
  phoneHref: 'tel:+919109000635',
  hoursSummary: 'Open · Closes 8 PM',
  hoursDetail: 'Mon – Sat · 10:30 AM – 8:00 PM',
  existingSiteUrl: 'https://sites.google.com/view/smartechautomati0n/home',
  streetViewUrl:
    'https://www.google.com/local/place/fid/0x3bd4bf5c66ac3ef5:0x195d96100ca3a828/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3DM6R7DbKXwVqsp3E-LZZYew%26cb_client%3Dsearch.gws-prod.grass%26yaw%3D287.7202%26pitch%3D0%26thumbfov%3D100%26w%3D0%26h%3D0&ik=CAISFk02UjdEYktYd1Zxc3AzRS1MWlpZZXc%3D&vp=DTDcj0M',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=SMARTECH+AUTOMATION+101+Wardha+Rd+Sonegaon+Nagpur+Maharashtra+440025',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=101%20Wardha%20Rd%20Sonegaon%20Nagpur%20Maharashtra%20440025&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const SMART_SCENES = [
  {
    id: 'morning',
    name: 'Morning Wake',
    time: '07:00 AM',
    lighting: 65,
    curtains: 90,
    temperature: 24,
    security: 'Disarmed',
    summary: 'Sheers glide open, warm daylight balance, perimeter disarmed.',
  },
  {
    id: 'focus',
    name: 'Work Focus',
    time: '11:30 AM',
    lighting: 85,
    curtains: 45,
    temperature: 22,
    security: 'Home Stay',
    summary: 'Glare-filtered blinds, crisp study lighting, efficient cooling.',
  },
  {
    id: 'evening',
    name: 'Evening Welcome',
    time: '07:15 PM',
    lighting: 50,
    curtains: 10,
    temperature: 23,
    security: 'Home Stay',
    summary: 'Warm architectural cove glow, privacy drapes drawn, entry sensors active.',
  },
  {
    id: 'night',
    name: 'Night Secure',
    time: '11:00 PM',
    lighting: 12,
    curtains: 0,
    temperature: 21,
    security: 'Away Armed',
    summary: 'Low pathway nightlights, all access points locked, CCTV analytics armed.',
  },
];

export const SOLUTION_PILLARS = [
  {
    id: 'lighting',
    title: 'Intuitive Smart Home Control',
    desc: 'Replace cluttered switchboards with responsive glass touch panels, circadian lighting scenes, and unified voice or mobile app orchestration.',
    highlights: [
      'Capacitive touch panels & retrofit smart modules',
      'Scheduled mood lighting & dimming scenes',
      'App & voice assistant control from anywhere',
    ],
  },
  {
    id: 'security',
    title: 'Integrated Security & Surveillance',
    desc: 'Round-the-clock protection combining high-definition night-vision CCTV, smart video doorbells, and biometric access locks.',
    highlights: [
      'HD & IP CCTV camera systems with mobile alerts',
      'Biometric, PIN & RFID smart door locks',
      'Video door phones, motion sensors & perimeter security',
    ],
  },
  {
    id: 'climate',
    title: 'Motorized Curtains & Climate',
    desc: 'Whisper-quiet motorized drapes and intelligent AC zoning built to cut heat gain and keep Nagpur homes effortlessly comfortable.',
    highlights: [
      'Motorized sheer & blackout curtain tracks',
      'Automated AC scheduling & temperature scenes',
      'Sun-tracking blinds for west-facing facades',
    ],
  },
  {
    id: 'infra',
    title: 'Networking, Intercom & Solar',
    desc: 'Dependable infrastructure that keeps every smart device responsive, supported by clean intercoms and renewable solar power.',
    highlights: [
      'Whole-home mesh Wi-Fi & structured cabling',
      'PBX & multi-floor apartment intercom setups',
      'Solar power integration & energy monitoring',
    ],
  },
];

export const SECURITY_LAYERS = [
  {
    step: '01',
    title: 'Perimeter & Gate Awareness',
    desc: 'Weatherproof HD/IP cameras monitor driveways, gates, and setbacks with instant mobile motion alerts.',
  },
  {
    step: '02',
    title: 'Keyless Entry & Visitor Screening',
    desc: 'Verify guests via video intercom and unlock main doors remotely or via fingerprint and passcode.',
  },
  {
    step: '03',
    title: 'Automated Deterrence Scenes',
    desc: 'Trigger porch lights and indoor occupancy scenes automatically when movement is detected after dusk.',
  },
  {
    step: '04',
    title: 'Local Recording + Mobile Access',
    desc: 'Reliable DVR/NVR storage backed by encrypted remote viewing on iOS and Android whenever you travel.',
  },
];

export const NAGPUR_AREAS = [
  'Sonegaon',
  'Wardha Road',
  'Somalwada',
  'Civil Lines',
  'Dharampeth',
  'Ramdaspeth',
  'Pratap Nagar',
  'Bajaj Nagar',
  'MIHAN',
];

export const REVIEWS_LIST = [
  {
    quote:
      'Very neat installation and genuine guidance. They helped us automate our living room lights, motorized curtains, and main door lock without messy wiring.',
    author: 'Rajesh Deshmukh',
    area: 'Sonegaon, Nagpur',
    system: 'Home Lighting & Smart Lock',
  },
  {
    quote:
      'Reliable CCTV and video door phone setup for our bungalow near Wardha Road. The team explains every feature patiently and responds promptly if you call.',
    author: 'Anjali Kulkarni',
    area: 'Pratap Nagar, Nagpur',
    system: 'Integrated Security & CCTV',
  },
  {
    quote:
      'Visited their Wardha Road office first to try the touch panels in person. Smooth transition from planning to final handover — everything works seamlessly on the app.',
    author: 'Vikram Agrawal',
    area: 'Dharampeth, Nagpur',
    system: 'Full Home Automation',
  },
];
