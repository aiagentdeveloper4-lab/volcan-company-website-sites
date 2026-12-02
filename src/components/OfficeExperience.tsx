'use client';
import { useEffect, useRef, useState } from 'react';
import { company, inquiryLink } from '@/content/company';
import { Icon } from './Icon';
import { OfficePhoto } from './OfficePhoto';

export function OfficeExperience(){
 const section=useRef<HTMLElement>(null),video=useRef<HTMLVideoElement>(null),played=useRef(false);
 const [visible,setVisible]=useState(false),[phase,setPhase]=useState(0),[photo,setPhoto]=useState(0),[fallback,setFallback]=useState(false),[reduced,setReduced]=useState(false);
 useEffect(()=>{const query=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(query.matches);change();query.addEventListener('change',change);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});if(section.current)observer.observe(section.current);return()=>{observer.disconnect();query.removeEventListener('change',change);};},[]);
 useEffect(()=>{
  if(!visible){video.current?.pause();return;}
  setPhase(played.current?3:1);if(reduced){setPhase(3);video.current?.pause();return;}
  const photos=setTimeout(()=>setPhase(played.current?3:2),450),film=setTimeout(()=>setPhase(3),4500);
  const cycle=setInterval(()=>setPhoto(i=>(i+1)%company.office.photos.length),1500);
  return()=>{clearTimeout(photos);clearTimeout(film);clearInterval(cycle);};
 },[visible,reduced]);
 useEffect(()=>{const element=video.current;if(!element)return;if(visible&&phase>=3&&!reduced&&!document.hidden){element.muted=true;void element.play().then(()=>{played.current=true;setFallback(false);}).catch(()=>setFallback(true));}else element.pause();},[visible,phase,reduced]);
 useEffect(()=>{const handle=()=>{const element=video.current;if(!element)return;if(document.hidden)element.pause();else if(visible&&phase>=3&&!reduced)void element.play().catch(()=>setFallback(true));};document.addEventListener('visibilitychange',handle);return()=>document.removeEventListener('visibilitychange',handle);},[visible,phase,reduced]);
 const maps=company.office.mapsUrl;
 const mapEmbed=company.office.embedUrl||company.office.areaEmbedUrl;
 const mapTitle=company.office.embedUrl?`${company.office.mapLabel} map`:'Bahawalpur area map — exact office pin not confirmed';
 return <section className={`section office-section phase-${phase}`} id="office" ref={section} aria-labelledby="office-title">
  <div className="container"><div className="section-head reveal"><div><p className="eyebrow">05 / BEHIND THE SCREENS</p><h2 id="office-title">Visit Our <span>Office</span></h2></div><p>Discover where ideas become<br className="desktop-break"/> digital solutions.</p></div>
   <div className="office-composition">
    <div className="office-location">
     <div className="map-reveal">
      <iframe src={mapEmbed} title={mapTitle} aria-describedby="office-map-note" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
     </div>
     <p className="office-map-note" id="office-map-note"><Icon name="pin"/>{company.office.embedUrl?company.office.mapLabel:'Bahawalpur area map. Please confirm the exact office pin before visiting.'}</p>
     <div className="office-address"><span className="location-label"><span className="red-dot"/> COME SAY HELLO</span><p>{company.office.description}</p><small>{maps?'Bahawalpur office of Volcan Engineering (Pvt.) Ltd.':'Approximate location description, not a verified street address.'}</small><div className="map-actions">{maps?<><a className="button small" href={company.office.directionsUrl||maps} target="_blank" rel="noopener noreferrer">Get Directions <Icon name="arrow"/></a><a className="text-link" href={maps} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="external"/></a></>:<><a className="button small" href={inquiryLink('an office visit and the exact location pin for directions')} target="_blank" rel="noopener noreferrer">Confirm Office Directions <Icon name="arrow"/></a><a className="text-link" href={company.office.areaMapsUrl} target="_blank" rel="noopener noreferrer">Open area in Google Maps <Icon name="external"/></a></>}</div></div>
    </div>
    <div className="office-film">
     <div className="office-film-frame">
      {/* Both layers come from the original company office footage. No stock interiors. */}
      <OfficePhoto className="office-sequence" key={photo} src={company.office.photos[photo]} fallbackSrc={company.office.photoBackups[photo]} alt={company.office.captions[photo]} width="675" height="1200" loading="lazy"/>
      <video ref={video} className={phase>=3&&!reduced&&!fallback?'film-visible':''} src={visible?company.office.video:undefined} poster={company.office.photos[4]} muted playsInline loop preload="none" controls={false} disablePictureInPicture aria-label="Silent footage of the actual Volcan office" onError={()=>setFallback(true)}/>
      <div className="film-caption"><span className="live-indicator"/><span>INSIDE VOLCAN<br/><strong>Our space. Our everyday.</strong></span><Icon name="film"/></div>
     </div>
     {fallback&&<p className="media-fallback" role="status">The video could not start automatically. These photographs show our actual office.</p>}
     <div className="office-thumbnails" aria-label="Office photographs">{company.office.photos.map((src,i)=><button key={src} aria-label={`Show ${company.office.captions[i].toLowerCase()}`} aria-pressed={photo===i} onClick={()=>setPhoto(i)}><OfficePhoto src={src} fallbackSrc={company.office.photoBackups[i]} alt="" retryControl={false} width="120" height="120" loading="lazy"/></button>)}</div>
    </div>
   </div>
  </div>
 </section>;
}
