import {projects} from './company';
import {developmentFeatures,serviceArtwork,type ServiceArtwork} from './service-experiences';

export type ExperienceOption={label:string;title:string;description:string;tags:readonly string[];artwork?:ServiceArtwork;visual?:'business';caption?:string;fit?:'contain';dark?:boolean;demo?:string};
export type SoftwareExperience={id:string;icon:string;eyebrow:string;title:string;headline:string;description:string;artwork:ServiceArtwork;service:string;cta:string;journey:readonly string[];options:readonly ExperienceOption[]};

function project(id:string){const item=projects.find(item=>item.id===id);if(!item)throw new Error(`Missing configured project: ${id}`);return item;}
function projectArtwork(id:string):ServiceArtwork{const item=project(id);if(!item.image)throw new Error(`Missing project image: ${id}`);return {src:item.image,backup:`${item.image}?retry=1`,alt:item.imageLabel||item.name};}

export const softwareExperiences:readonly SoftwareExperience[]=[
  {
    id:'website-development',icon:'web',eyebrow:'WEBSITES & WEB APPLICATIONS',title:'Website Development',headline:'Your business, online.',
    description:'Choose the kind of website your business needs. We bring structure, content and responsive design together around a clear visitor journey.',
    artwork:serviceArtwork.websites,service:'Website Development',cta:'Start Your Website',journey:['Your business','Website design','Online presence'],
    options:[
      {label:'Corporate',title:'A clear home for your business.',description:'Introduce your company, explain your services and help visitors take the next step with a professional, mobile-friendly website.',tags:['Company profile','Service pages','Contact journey']},
      {label:'Portfolio',title:'Give your work room to speak.',description:'Organize projects into an easy-to-explore portfolio, with considered imagery, clear descriptions and useful inquiry links.',tags:['Project galleries','Categories','Project details']},
      {label:'Landing page',title:'One page. A focused purpose.',description:'Bring a campaign, product or service into one focused page, with the right information and a clear action for visitors.',tags:['Focused content','Responsive layouts','Inquiry actions']},
      {label:'Web application',title:'A website people can use.',description:'Explore an existing web application example, AR Growth Network, or discuss a custom platform shaped around your own users and workflows.',tags:['Existing project example','Web platform','Custom workflows'],artwork:projectArtwork('growth'),caption:'Existing AR Growth Network project screenshot',fit:'contain',demo:project('growth').demo},
    ],
  },
  {
    id:'custom-software',icon:'code',eyebrow:'CUSTOM SOFTWARE DEVELOPMENT',title:'Custom Software',headline:'Built around your work.',
    description:'Start with the way your business operates. Explore business records, desktop tools or a custom workflow, then shape the software around your needs.',
    artwork:serviceArtwork.software,service:'Custom Software Development',cta:'Discuss Your Software',journey:['Your process','Tailored software','Better workflow'],
    options:[
      {label:'Business records',title:'A practical business workspace.',description:'Explore the Volcan-branded interface preview for existing business software. Preview amounts are placeholders; this is not a public web demo.',tags:['Business records','Management workspace','Interface preview'],visual:'business',caption:'Volcan-branded interface preview'},
      {label:'Desktop tools',title:'Useful tools for everyday tasks.',description:'Jarvis V2 is an existing Windows assistant with voice input, local actions and AI orchestration. Its original project artwork is shown here.',tags:['Existing Windows software','Voice input','Local actions'],artwork:projectArtwork('jarvis'),caption:'Original Jarvis project artwork',fit:'contain',dark:true},
      {label:'Custom workflows',title:'Fit the software to your process.',description:'Plan a workflow around your team, records and repeatable tasks. The final screens and functions are defined around your project requirements.',tags:['Workflow planning','Custom interfaces','Business tools']},
    ],
  },
  {
    id:'pos-systems',icon:'pos',eyebrow:'POINT OF SALE SOLUTIONS',title:'POS Systems',headline:'From order to receipt.',
    description:'Choose your business type to explore a relevant billing experience. Keep product search, daily orders and stock information in a focused workspace.',
    artwork:serviceArtwork.pos,service:'POS Systems',cta:'Discuss Your POS',journey:['Find an item','Build a bill','Receipt'],
    options:[
      {label:'Restaurant',title:'A workspace for restaurant service.',description:'Explore Elite Bite, an existing restaurant POS with order management, billing and a business dashboard. Its public demo opens at the sign-in screen.',tags:['Elite Bite','Orders & billing','Existing application'],artwork:projectArtwork('elite'),caption:'Genuine Elite Bite project presentation',fit:'contain',demo:project('elite').demo},
      {label:'Pharmacy',title:'Medicine search and daily billing.',description:'The existing pharmacy desktop application brings medicine inventory, search and billing together. Its genuine verification screen is shown here.',tags:['Medicine inventory','Price lookup','Desktop billing'],artwork:projectArtwork('pharmacy'),caption:'Genuine pharmacy application screenshot',fit:'contain'},
      {label:'Retail',title:'A checkout shaped around your store.',description:'Discuss a retail flow for product lookup, stock records and everyday billing. This visual illustrates the service; it is not a completed retail client project.',tags:['Product lookup','Stock records','Billing workflow']},
    ],
  },
  {
    id:'erp-software',icon:'layers',eyebrow:'ERP & BUSINESS MANAGEMENT',title:'ERP & Business Management',headline:'Bring the pieces together.',
    description:'Explore a centralized view of business operations, from solar company workflows to business records and inventory examples.',
    artwork:serviceArtwork.erp,service:'ERP & Business Management',cta:'Plan Your Business System',journey:['Business records','Connected operations','Clear overview'],
    options:[
      {label:'Solar ERP',title:'A platform for solar operations.',description:'Volcan Solar ERP is an existing business management platform for solar companies. Open its live demo to explore the application; the cover shown here is a solar-energy illustration.',tags:['Existing Solar ERP','Centralized platform','Business management'],artwork:projectArtwork('solar'),caption:'Solar-energy illustration; live application linked below',fit:'contain',demo:project('solar').demo},
      {label:'Business records',title:'Keep everyday records in view.',description:'Explore the Volcan-branded preview of existing business software, with a clear structure for records and management. Displayed amounts are placeholders.',tags:['Existing software example','Business records','Interface preview'],visual:'business',caption:'Volcan-branded interface preview'},
      {label:'Inventory',title:'A clearer view of your stock.',description:'Discuss stock, product search and inventory requirements for your business. The screen shown is a genuine inventory example from the existing pharmacy application.',tags:['Stock workflows','Product information','Existing inventory example'],artwork:projectArtwork('pharmacy'),caption:'Inventory example from the existing pharmacy application',fit:'contain'},
    ],
  },
  {...developmentFeatures[0],journey:['Your idea','Mobile experience','Everyday use']},
  {
    id:'ai-solutions',icon:'spark',eyebrow:'AI TOOLS, ASSISTANTS & AGENTS',title:'AI & Automation',headline:'Useful intelligence.',
    description:'Explore a practical assistant, a conversational experience or an automated workflow, built around a task that matters to your business.',
    artwork:serviceArtwork.ai,service:'AI Tools, Assistants & Agents',cta:'Discuss Your AI Idea',journey:['Your task','Assistant workflow','Useful action'],
    options:[
      {label:'Assistants',title:'An existing assistant to explore.',description:'Jarvis V2 is a Windows desktop project combining voice input, local actions and AI orchestration. Its original project artwork is shown, rather than an application screenshot.',tags:['Existing Jarvis project','Voice assistant','Windows tools'],artwork:projectArtwork('jarvis'),caption:'Original Jarvis project artwork',fit:'contain',dark:true},
      {label:'Chatbots',title:'Make the next answer easier to find.',description:'Plan a conversation that helps visitors find relevant information and reach your team. Scope, knowledge sources and integrations depend on your project.',tags:['Conversation design','Business information','User guidance']},
      {label:'Automation',title:'Connect the steps that repeat.',description:'Map a repeated task into a clear workflow, with useful checkpoints and the right place for a person to review the result.',tags:['Workflow planning','Repeatable tasks','Review points']},
    ],
  },
  {...developmentFeatures[1],journey:['Your concept','Playable experience','Player feedback']},
  {
    id:'digital-marketing',icon:'film',eyebrow:'PROMOTIONAL CONTENT & MARKETING',title:'Promotional Content',headline:'Give your idea a story.',
    description:'Choose the kind of content you need, then shape the message, visual direction and next step around your audience.',
    artwork:serviceArtwork.marketing,service:'Promotional Videos & Marketing',cta:'Plan Your Content',journey:['Your message','Creative content','Your audience'],
    options:[
      {label:'Promotional video',title:'Introduce your business clearly.',description:'Plan a focused promotional story with clear messaging, considered visuals and a useful next step for the people watching.',tags:['Story planning','Visual direction','Brand message']},
      {label:'Social content',title:'Create a consistent visual voice.',description:'Develop a direction for social content that keeps your message recognizable across formats and sizes.',tags:['Content direction','Campaign visuals','Consistent style']},
      {label:'Product launch',title:'Put the right idea in focus.',description:'Shape a launch story around what the product does, who it helps and how people can learn more.',tags:['Launch messaging','Product story','Inquiry journey']},
    ],
  },
];

export function experienceInquiry(feature:SoftwareExperience,option:ExperienceOption){return `${feature.service} — ${option.label}`;}

export const serviceExperienceTargets:Record<string,string>={websites:'website-development',software:'custom-software',pos:'pos-systems',erp:'erp-software',mobile:'app-development',ai:'ai-solutions',games:'game-development',invitations:'invitations',marketing:'digital-marketing'};
