export type ServiceArtwork={src:string;backup:string;alt:string};
const artwork=(file:string,alt:string):ServiceArtwork=>({src:`/assets/services/${file}.jpg`,backup:`/assets/services/${file}.webp`,alt});

export const serviceArtwork={
  websites:artwork('website-development','Concept illustration of responsive website layouts on a desktop screen and laptop'),
  software:artwork('business-software','Concept illustration of custom business software with organized dashboard and workflow panels'),
  pos:artwork('pos-systems','Concept illustration of a point-of-sale terminal, receipt printer and payment device'),
  erp:artwork('business-software','Concept illustration of an ERP workspace and connected business information'),
  mobile:artwork('app-development','Concept illustration of three smartphones with coordinated red and white app interfaces'),
  ai:artwork('ai-automation','Concept illustration of an intelligent automation hub connecting workflow tasks'),
  games:artwork('game-development','Concept illustration of a game controller beside an original architectural game world'),
  invitations:artwork('digital-invitations','Concept illustration of a mobile invitation, cream stationery and a red envelope'),
  marketing:artwork('marketing-content','Concept illustration of a cinema camera, clapperboard and motion-design display'),
} as const;

export const developmentFeatures=[
  {
    id:'app-development',icon:'phone',eyebrow:'MOBILE APP DEVELOPMENT',title:'App Development',headline:'Made for people.',
    description:'Turn your idea into a useful mobile experience. From business tools to customer-facing applications, we shape the interface around the people using it.',
    artwork:serviceArtwork.mobile,service:'Mobile App Development',cta:'Discuss Your App',
    options:[
      {label:'Android',title:'A practical Android experience.',description:'Clear navigation, useful features and a responsive interface designed around your business and the people carrying it in their pocket.',tags:['Business apps','Customer experiences','Mobile UI']},
      {label:'iOS',title:'Thoughtful experiences for iPhone.',description:'A focused app journey with considered layouts, intuitive interactions and attention to the details that make everyday use feel natural.',tags:['iPhone experiences','Interface design','User journeys']},
      {label:'Cross-platform',title:'One idea. A consistent experience.',description:'Plan a shared mobile experience across platforms, with a consistent visual language and features shaped around your project requirements.',tags:['Android & iOS','Consistent design','Shared workflows']},
    ],
  },
  {
    id:'game-development',icon:'game',eyebrow:'GAMES & INTERACTIVE EXPERIENCES',title:'Game Development',headline:'Ideas you can play.',
    description:'Bring a game idea or interactive concept into focus. We explore the gameplay, visual direction and controls that make an experience engaging.',
    artwork:serviceArtwork.games,service:'Game Development',cta:'Discuss Your Game',
    options:[
      {label:'2D games',title:'Simple controls. Strong ideas.',description:'Shape a clear gameplay loop, readable art direction and approachable interactions for a focused 2D game concept.',tags:['Gameplay concepts','2D experiences','Interface design']},
      {label:'3D experiences',title:'Build a world worth exploring.',description:'Develop a visual direction for an interactive world, with considered environments, camera movement and useful player feedback.',tags:['World concepts','3D interaction','Visual direction']},
      {label:'Interactive',title:'Make an idea something people do.',description:'Explore educational activities, branded interactions and playable prototypes built around a clear purpose and an engaging user journey.',tags:['Playable prototypes','Learning experiences','Custom interaction']},
    ],
  },
] as const;
