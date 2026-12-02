'use client';
import {useState} from 'react';
import {company, projects} from '@/content/company';
import {Icon} from './Icon';
import {BusinessPreview} from './BusinessPreview';
import {OfficePhoto} from './OfficePhoto';

const previews = [
  {id:'khata',label:'Business software',icon:'layers',image:company.logo},
  {id:'elite',label:'Restaurant POS',icon:'pos',image:'/assets/projects/elite-bite.webp'},
  {id:'greetings',label:'QR experiences',icon:'qr',image:'/assets/projects/birthday.webp'},
];

export function Hero() {
  const [selected,setSelected]=useState(0);
  const preview=previews[selected], project=projects.find(item=>item.id===preview.id)!;
  return <section className="modern-hero container" data-scroll-scene="hero" id="home" aria-labelledby="hero-title">
    <div className="modern-hero-copy">
      <p className="eyebrow"><span className="red-dot"/> YOUR NEXT DIGITAL CHAPTER</p>
      <h1 id="hero-title"><span className="hero-line"><span>Building Digital</span></span><span className="hero-line"><span>Solutions for</span></span><span className="hero-line hero-line-red"><span>Modern Businesses.</span></span></h1>
      <p className="modern-hero-description">{company.description}</p>
      <div className="modern-hero-actions"><a className="button" href="#portfolio">Explore Our Portfolio <Icon name="arrow"/></a><a className="hero-secondary" href="#contact">Start Your Project <span><Icon name="arrow"/></span></a></div>
      <div className="hero-specialties"><span>Strategy</span><i/><span>Design</span><i/><span>Development</span></div>
    </div>
    <div className="hero-workspace" aria-label="Explore examples of our work">
      <span className="workspace-grid" aria-hidden="true"/>
      <span className="workspace-square" aria-hidden="true"/>
      <div className="hero-work" data-scroll-float="0.045">
        <div className="work-window-bar"><span className="window-dots" aria-hidden="true"><i/><i/><i/></span><span>VOLCAN / SELECTED WORK</span><Icon name="external"/></div>
        <div className={`hero-work-image ${preview.id==='greetings'?'portrait-work':''}`} key={preview.id}><>{project.visual==='business'?<BusinessPreview/>:<img src={preview.image} alt={project.imageLabel || project.name} width="1280" height="800" fetchPriority={selected===0?'high':'auto'}/>}</></div>
        <div className="hero-work-caption"><div><span className="small-label">{project.category}</span><h2>{project.name}</h2></div><a href="#portfolio" aria-label={`Explore ${project.name} in our portfolio`}><Icon name="arrow"/></a></div>
      </div>
      <div className="work-switcher" aria-label="Choose a project preview">{previews.map((item,index)=><button key={item.id} aria-pressed={selected===index} onClick={()=>setSelected(index)}><Icon name={item.icon}/><span>{item.label}</span></button>)}</div>
      <p className="work-preview-note" role="status"><span className="red-dot"/> REAL SOFTWARE. REAL POSSIBILITIES.</p>
    </div>
    <a className="modern-scroll-cue" href="#about"><span>MORE TO EXPLORE</span><Icon name="down"/></a>
  </section>;
}

export function CapabilityBand() {
  return <div className="capability-band" aria-label="Our capabilities"><div className="container capability-grid">{[
    ['web','Websites','#website-development'],['code','Custom software','#custom-software'],['pos','POS & ERP','#pos-systems'],['phone','Mobile apps','#app-development'],['spark','AI & automation','#ai-solutions'],['game','Games','#game-development'],['qr','QR invites','#invitations'],
  ].map(([icon,name,href])=><a href={href} key={name}><Icon name={icon}/><span>{name}</span><Icon name="arrow"/></a>)}</div></div>;
}

export function StudioOverview() {
  const [selectedPhoto,setSelectedPhoto]=useState(0);
  const photos=company.office.gallery;
  const currentPhoto=photos[selectedPhoto];
  return <div className="container studio-overview">
    <div className="studio-gallery"><figure className="studio-image reveal" data-scroll-reveal="visual"><OfficePhoto key={currentPhoto.src} src={currentPhoto.src} fallbackSrc={currentPhoto.fallbackSrc} alt={currentPhoto.alt} width="675" height="1200" loading="eager" decoding="async"/><figcaption><span>OUR SPACE, OUR EVERYDAY</span><strong>Ideas start here.<br/>Bahawalpur, Pakistan.</strong></figcaption></figure><div className="studio-photo-picker" aria-label="Choose an office photograph">{photos.map((photo,index)=><button key={photo.src} type="button" aria-label={`Show ${photo.label.toLowerCase()}`} aria-pressed={selectedPhoto===index} onClick={()=>setSelectedPhoto(index)}><OfficePhoto src={photo.src} fallbackSrc={photo.fallbackSrc} alt="" retryControl={false} width="135" height="100" loading="lazy"/><span>{photo.label}</span></button>)}</div></div>
    <div className="studio-values reveal" data-scroll-reveal="right"><p className="eyebrow">A CLEARER WAY TO BUILD</p>{[
      ['01','Design with intention.','Useful interfaces, thoughtful details and a clear path for the people using them.'],
      ['02','Built for your business.','Software shaped around your operations, your team and your next step.'],
      ['03','From idea to experience.','Websites, business systems and interactive moments, brought together with care.'],
    ].map(([number,title,description])=><div key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><Icon name="arrow"/></div>)}</div>
  </div>;
}
