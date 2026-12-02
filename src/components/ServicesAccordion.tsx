'use client';
import {useState,type KeyboardEvent} from 'react';
import {services,inquiryLink} from '@/content/company';
import {serviceExperienceTargets} from '@/content/software-experiences';
import {ServiceImage} from './ServiceImage';
import {Icon} from './Icon';

export function ServicesAccordion(){
  const [selected,setSelected]=useState(0);
  const current=services[selected];
  function keys(event:KeyboardEvent<HTMLButtonElement>,index:number){
    if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
    event.preventDefault();
    const next=event.key==='Home'?0:event.key==='End'?services.length-1:(index+(event.key==='ArrowDown'?1:-1)+services.length)%services.length;
    setSelected(next);document.getElementById(`service-button-${next}`)?.focus();
  }
  return <section className="section services-section" id="services" aria-labelledby="services-title"><div className="container">
    <div className="section-head reveal"><div><p className="eyebrow">02 / WHAT WE DO</p><h2 id="services-title">Good ideas deserve<br/><span>great execution.</span></h2></div><p>From a first website to a complete business system.<br/>Explore the ways we can help.</p></div>
    <div className="service-feature-links"><a href="#software-experiences"><Icon name="layers"/><span>Explore All Software Types</span><Icon name="arrow"/></a><a href="#app-development"><Icon name="phone"/><span>App Development</span><Icon name="arrow"/></a><a href="#game-development"><Icon name="game"/><span>Game Development</span><Icon name="arrow"/></a></div>
    <div className="services-layout"><div className="service-list" data-scroll-reveal="left">{services.map((service,index)=><div key={service.id} data-scroll-reveal="row" data-scroll-delay={index%3} className={`service-item ${selected===index?'selected':''}`}><h3><button id={`service-button-${index}`} data-service aria-expanded={selected===index} aria-controls={`service-panel-${index}`} onClick={()=>setSelected(index)} onKeyDown={event=>keys(event,index)}><span className="service-number">{String(index+1).padStart(2,'0')}</span><span>{service.name}</span><Icon name={selected===index?'arrow':'plus'}/></button></h3><div className="service-panel" id={`service-panel-${index}`} role="region" aria-labelledby={`service-button-${index}`} hidden={selected!==index}><p>{service.description}</p><ServiceImage artwork={service.artwork} className="service-mobile-image"/><div className="service-panel-actions"><a className="text-link" href={`#${serviceExperienceTargets[service.id]}`}>Explore options<Icon name="arrow"/></a><a className="text-link" href={inquiryLink(service.name)} target="_blank" rel="noopener noreferrer">Discuss your project<Icon name="external"/></a></div></div></div>)}</div>
    <figure className="service-visual" data-scroll-reveal="visual" key={current.id}><div className="service-image service-concept"><ServiceImage artwork={current.artwork}/><span className="service-image-icon"><Icon name={current.icon}/></span></div><figcaption><span className="small-label">SERVICE CONCEPT ILLUSTRATION</span><h3>{current.summary}</h3><div className="tags">{current.tags.map(tag=><span key={tag}>{tag}</span>)}</div></figcaption></figure></div>
  </div></section>;
}
