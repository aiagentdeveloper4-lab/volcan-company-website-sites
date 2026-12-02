'use client';
import {useState} from 'react';
import {softwareExperiences,experienceInquiry,type SoftwareExperience} from '@/content/software-experiences';
import {inquiryLink} from '@/content/company';
import {ServiceImage} from './ServiceImage';
import {Icon} from './Icon';
import {BusinessPreview} from './BusinessPreview';

function DevelopmentFeature({feature}:{feature:SoftwareExperience}){
  const [selected,setSelected]=useState(0);
  const option=feature.options[selected];
  const artwork=option.artwork||feature.artwork;
  return <section className="development-feature container" id={feature.id} aria-labelledby={`${feature.id}-title`}>
    <div className="development-copy" data-scroll-reveal="left">
      <p className="eyebrow"><Icon name={feature.icon}/>{feature.eyebrow}</p>
      <h2 id={`${feature.id}-title`}>{feature.title}<br/><span>{feature.headline}</span></h2>
      <p className="development-description">{feature.description}</p>
      <div className="software-journey" aria-label={`${feature.title} journey`}>{feature.journey.map((step,index)=><span key={step}><span>{step}</span>{index<feature.journey.length-1&&<Icon name="arrow"/>}</span>)}</div>
      <div className="development-options" role="group" aria-label={`Explore ${feature.title.toLowerCase()} options`}>{feature.options.map((item,index)=><button key={item.label} type="button" aria-pressed={selected===index} aria-controls={`${feature.id}-detail`} onClick={()=>setSelected(index)}>{item.label}</button>)}</div>
      <div className="development-detail" id={`${feature.id}-detail`} aria-live="polite" aria-atomic="true"><h3>{option.title}</h3><p>{option.description}</p><div className="development-tags">{option.tags.map(tag=><span key={tag}><Icon name="check"/>{tag}</span>)}</div></div>
      <div className="development-actions"><a className="button" href={inquiryLink(experienceInquiry(feature,option))} target="_blank" rel="noopener noreferrer">{feature.cta}<Icon name="arrow"/></a>{option.demo?<a className="text-link" href={option.demo} target="_blank" rel="noopener noreferrer">View Existing Project<Icon name="external"/></a>:<a className="text-link" href="#contact">Send a project brief<Icon name="arrow"/></a>}</div>
    </div>
    <figure className={`development-visual ${option.fit==='contain'||option.visual?'experience-screen':''} ${option.dark?'experience-dark':''}`} data-scroll-reveal="visual"><div className="experience-preview" key={option.label}>{option.visual==='business'?<BusinessPreview/>:<ServiceImage artwork={artwork}/>}</div><figcaption><span className="red-dot"/>{option.caption||'SERVICE CONCEPT ILLUSTRATION'}</figcaption><span className="development-visual-mark" aria-hidden="true"><Icon name={feature.icon}/></span></figure>
  </section>;
}

export function DevelopmentShowcase(){return <div className="development-showcase" id="software-experiences"><nav className="container software-directory" aria-label="Choose a software experience"><span>EXPLORE OUR SOLUTIONS</span><div>{softwareExperiences.map(feature=><a key={feature.id} href={`#${feature.id}`}><Icon name={feature.icon}/>{feature.title}</a>)}</div></nav>{softwareExperiences.map(feature=><DevelopmentFeature key={feature.id} feature={feature}/>)}</div>;}
