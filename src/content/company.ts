import {serviceArtwork} from './service-experiences';
export type Project = {
  id: string; name: string; category: string; summary: string; detail: string;
  visual?: 'business'; image?: string; secondImage?: string; imageLabel?: string; imageCredit?: string; demo?: string; status: string; tags: string[];
};
export const company = {
  name: 'VOLCAN DIGITAL SOLUTIONS',
  logo: '/assets/brand/volcan-logo.png',
  headline: 'Building Digital Solutions for Modern Businesses',
  description: 'Professional websites, custom software, mobile applications, ERP systems, AI-powered tools and digital experiences designed to help businesses grow.',
  about: 'Volcan Digital Solutions provides innovative websites, custom software, mobile applications, ERP systems, AI-powered tools and digital experiences to help businesses operate efficiently and grow.',
  parent: 'A project by Volcan Engineering (Pvt.) Ltd., established in 2022.',
  phone: '+923703853630', phoneDisplay: '0370 3853630', whatsapp: '923703853630',
  // Phone is visible on the supplied company marketing posters. Do not guess missing channels.
  email: null as string | null,
  socials: [] as { name: string; url: string }[],
  office: {
    city: 'Bahawalpur, Punjab, Pakistan',
    description: 'Office No. F07–08, Fatima Commercial Center, Rehman Garden, Bahawalpur.',
    mapLabel: 'Volcan Engineering · Bahawalpur office',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Volcan%20Engineering%20Pvt%20ltd%2C%20Bahawalpur&query_place_id=ChIJY8pgtnKROzkR3oTeQ61lrDo' as string | null,
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Volcan%20Engineering%20Pvt%20ltd%2C%20Bahawalpur&destination_place_id=ChIJY8pgtnKROzkR3oTeQ61lrDo' as string | null,
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.341408493493!2d71.69065551110685!3d29.360291175172012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b9172b660ca63:0x3aac65ad43de84de!2sVolcan+Engineering+Pvt+ltd!5e0!3m2!1sen!2s!4v1772362564107!5m2!1sen!2s' as string | null,
    locationSource: 'https://volcanengineering.com/contact',
    // City overview only. Do not identify its city marker as the office pin.
    areaMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bahawalpur%2C%20Punjab%2C%20Pakistan',
    areaEmbedUrl: 'https://www.google.com/maps?q=Bahawalpur%2C%20Punjab%2C%20Pakistan&z=13&output=embed',
    video: '/assets/office/office-video.mp4',
    photos: Array.from({length:6},(_,i)=>`/assets/office/volcan-office-${String(i+1).padStart(2,'0')}-v2.jpg`),
    photoBackups: Array.from({length:6},(_,i)=>`/assets/office/office-${String(i+1).padStart(2,'0')}.webp`),
    captions: ['Office entrance','Creative workspace','Office seating area','Desk detail','Office desk','Office lounge'],
    gallery: [
      {src:'/assets/office/volcan-office-02-v2.jpg',fallbackSrc:'/assets/office/office-02.webp',label:'Workspace',alt:'Volcan office workspace and desks, captured in the original company footage'},
      {src:'/assets/office/volcan-office-05-v2.jpg',fallbackSrc:'/assets/office/office-05.webp',label:'Office desk',alt:'The actual Volcan office desk with its red feature wall'},
      {src:'/assets/office/volcan-office-06-v2.jpg',fallbackSrc:'/assets/office/office-06.webp',label:'Lounge',alt:'Seating inside the actual Volcan office'},
    ],
  },
};
export const navigation = [ ['home','Home'],['about','About'],['services','Services'],['portfolio','Portfolio'],['invitations','Digital Invitations'],['office','Our Office'],['contact','Contact'] ];
export const services = [
  {id:'websites',name:'Website Development',icon:'web',summary:'Your business. A better first impression.',description:'Corporate websites, portfolio websites, landing pages and custom web applications. Designed to feel effortless on every screen and built around the way your business works.',artwork:serviceArtwork.websites,tags:['Corporate websites','Web applications','Responsive design']},
  {id:'software',name:'Custom Software Development',icon:'code',summary:'Software that fits the way you work.',description:'Tailored software solutions for business operations and management. Turn disconnected processes into a clear, practical digital workflow.',artwork:serviceArtwork.software,tags:['Business workflows','Custom dashboards','Desktop & web']},
  {id:'pos',name:'POS Systems',icon:'pos',summary:'From the first search to the final receipt.',description:'Restaurant POS, pharmacy POS, retail billing and custom POS solutions. Bring product search, billing and stock management into one focused workspace.',artwork:serviceArtwork.pos,tags:['Restaurant POS','Pharmacy POS','Retail billing']},
  {id:'erp',name:'ERP & Business Management',icon:'layers',summary:'A clearer view of your whole business.',description:'Sales, inventory, customers, reporting and operational management. Centralize business information in software designed for your team.',artwork:serviceArtwork.erp,tags:['Inventory','Reporting','Operations']},
  {id:'mobile',name:'Mobile App Development',icon:'phone',summary:'Useful experiences. Wherever people are.',description:'Android, iOS and cross-platform mobile applications. We help shape your idea into an accessible, focused mobile experience.',artwork:serviceArtwork.mobile,tags:['Android','iOS','Cross-platform']},
  {id:'ai',name:'AI Tools, Assistants & Agents',icon:'spark',summary:'Make everyday work a little smarter.',description:'AI chatbots, intelligent automation, business assistants and AI-powered workflows. Practical tools that support people and simplify repetitive work.',artwork:serviceArtwork.ai,tags:['Assistants','Agents','Automation']},
  {id:'games',name:'Game Development',icon:'game',summary:'Ideas people can step into.',description:'Custom games and interactive digital experiences, with attention to intuitive controls, visual clarity and engaging interaction.',artwork:serviceArtwork.games,tags:['Custom games','Interactive experiences','Prototyping']},
  {id:'invitations',name:'Digital Invitations & QR Websites',icon:'qr',summary:'A small scan. A memorable experience.',description:'Birthday wishes, wedding invitations, event celebrations and personalized QR-powered websites. Beautiful, mobile-friendly pages that make a moment feel personal.',artwork:serviceArtwork.invitations,tags:['Birthday wishes','Wedding invitations','QR experiences']},
  {id:'marketing',name:'Promotional Videos & Marketing',icon:'film',summary:'Give your ideas a story worth sharing.',description:'Professional promotional content and digital marketing solutions, crafted to communicate your business clearly and consistently.',artwork:serviceArtwork.marketing,tags:['Promotional videos','Brand storytelling','Digital content']},
] as const;
export const categories=['All Projects','ERP & Business Software','POS Systems','Websites','Digital Invitations','Mobile Apps','AI & Automation','Games'];
export const projects: Project[] = [
 {id:'elite',name:'Elite Bite Restaurant POS',category:'POS Systems',summary:'A restaurant workspace, from orders to billing.',detail:'A working restaurant POS implementation with order management, billing and a business dashboard. The public demo opens at its sign-in screen; no demo credentials are published.',image:'/assets/projects/elite-bite.webp',secondImage:'/assets/projects/elite-bite-billing.webp',imageLabel:'Genuine project presentation with app screenshots',demo:'https://elite-bite-pos.vercel.app',status:'Working web application',tags:['Restaurant','Billing','POS']},
 {id:'pharmacy',name:'Pharmacy & Clinic POS',category:'POS Systems',summary:'Medicine inventory, search and everyday billing.',detail:'A working desktop application for pharmacy and clinic workflows. Existing implementation and verification screenshots show medicine inventory, billing and dashboard screens. A hosted public demo has not been supplied.',image:'/assets/projects/pharmacy.webp',secondImage:'/assets/projects/pharmacy-billing.webp',imageLabel:'Genuine verification screenshot',status:'Working desktop application',tags:['Pharmacy','Inventory','Desktop']},
 {id:'greetings',name:'QR Wishes & Greeting Experiences',category:'Digital Invitations',summary:'A scan that opens something personal.',detail:'Personalized digital greeting websites that open instantly through QR code scanning. The existing birthday maker supports wishes, letters, photos, background audio and saved public pages. Its creator studio is linked below; saving a new page requires creator sign-in.',image:'/assets/projects/birthday.webp',imageLabel:'Genuine birthday website screenshot',demo:'https://a-little-birthday-magic-nov26.umarfarooq87435.chatgpt.site/studio',status:'Working QR birthday website',tags:['QR Scan → Greeting Website → Personalized Message','Mobile-friendly']},
 {id:'growth',name:'AR Growth Network',category:'Websites',summary:'A focused membership and community platform.',detail:'A working web platform with an accessible public homepage and catalog. This portfolio uses a genuine existing project screenshot. Member-specific functions require the platform’s own sign-in.',image:'/assets/projects/growth-network.webp',imageLabel:'Genuine project verification screenshot',demo:'https://growth-network-six.vercel.app',status:'Live website',tags:['Membership platform','Website','Responsive']},
 {id:'khata',name:'Volcan Business Software',category:'ERP & Business Software',summary:'A practical workspace for business records.',detail:'An existing business management application presented with a Volcan-branded interface preview. The underlying local builds and project media provide evidence of the working implementation. Preview amounts are placeholders. A public web demo has not been supplied.',visual:'business',imageLabel:'Volcan-branded business software interface preview',status:'Existing software implementation',tags:['Business records','Management','Dashboard']},
 {id:'solar',name:'Volcan Solar ERP',category:'ERP & Business Software',summary:'One centralized platform for solar business operations.',detail:'A business management and ERP solution designed for solar companies to organize and manage their operations through a centralized digital platform. The cover is an AI-generated solar-energy illustration, not an application screenshot or a company installation photograph.',image:'/assets/projects/solar-energy.webp',imageLabel:'Solar panels at sunrise — illustrative cover for Volcan Solar ERP',imageCredit:'AI solar illustration',demo:'https://crm-volcandigitalsolution.lovable.app/',status:'Live demo',tags:['ERP','Business management','Web platform']},
 {id:'jarvis',name:'Jarvis V2 Voice Assistant',category:'AI & Automation',summary:'A Windows assistant built around voice and useful actions.',detail:'An existing Python and PySide6 desktop assistant with voice input, local actions and AI orchestration. This is a working local software project, not a hosted web demo. The cover uses the original Jarvis project artwork.',image:'/assets/projects/jarvis-artwork.webp',imageLabel:'Original Jarvis V2 artwork with a glowing cyan J inside a metallic circular ring',imageCredit:'Original project artwork',status:'Existing desktop implementation',tags:['Voice assistant','Python','AI orchestration']},
];
// Not rendered as completed portfolio projects. Add evidence before changing status.
export const draftProjects = [
 {name:'QR Wedding & Ceremony Invitations',status:'draft',evidenceNeeded:'Working customer example or finished implementation'},
 {name:'Digital Celebration Experiences',status:'draft',evidenceNeeded:'Verified anniversary/event/corporate examples'},
 {name:'LMS platform',status:'draft',evidenceNeeded:'Working implementation and screenshots'},
 {name:'Mobile applications',status:'draft',evidenceNeeded:'Verified app builds and genuine screens'},
 {name:'Games',status:'draft',evidenceNeeded:'Playable project and genuine gameplay'},
];
export function inquiryLink(service='a project'){return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Volcan Digital Solutions, I would like to discuss ${service}.`)}`;}
