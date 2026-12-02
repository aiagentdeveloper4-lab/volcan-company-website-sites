'use client';
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {categories, projects, inquiryLink, type Project} from '@/content/company';
import {BusinessPreview} from './BusinessPreview';
import {Icon} from './Icon';

function ProjectVisual({project}:{project:Project}) {
  if(project.visual==='business')return <BusinessPreview/>;
  if(!project.image)return <div className="project-cover"><span className="cover-type">{project.name}</span></div>;
  return <><img src={project.image} alt={project.imageLabel||project.name}
    width={project.id==='jarvis'?1254:project.id==='solar'?1536:1280}
    height={project.id==='jarvis'?1254:project.id==='solar'?1024:800}
    loading="lazy" className={project.id==='greetings'?'project-portrait':project.id==='jarvis'?'project-jarvis':project.id==='solar'?'project-solar':''}/>
    {project.imageCredit&&<span className="project-image-credit">{project.imageCredit}</span>}</>;
}

export function PortfolioShowcase() {
  const [filter,setFilter]=useState('All Projects');
  const [selected,setSelected]=useState<Project|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement|null>(null);
  const filtered=filter==='All Projects'?projects:projects.filter(project=>project.category===filter);
  useEffect(()=>{
    if(selected&&!dialog.current?.open)dialog.current?.showModal();
    else if(!selected&&dialog.current?.open)dialog.current.close();
  },[selected]);
  function open(project:Project,button:HTMLButtonElement){trigger.current=button;setSelected(project);}
  function close(){setSelected(null);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}));}
  return <section className="section portfolio-section casework-section" id="portfolio" aria-labelledby="portfolio-title">
    <div className="container casework-layout">
      <aside className="casework-sidebar">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2 id="portfolio-title">Made to work.<br/><span>Built to last.</span></h2>
        <p>Working software.<br/>Thoughtful digital experiences.</p>
        <div className="portfolio-filters" aria-label="Filter portfolio projects">{categories.map(category=><button key={category} onClick={()=>setFilter(category)} aria-pressed={filter===category}>{category}</button>)}</div>
        <div className="casework-count"><span>{String(filtered.length).padStart(2,'0')} PROJECTS</span><Icon name="down"/></div>
      </aside>
      <div className="casework-gallery">
        <p className="sr-only" role="status">{filtered.length} projects shown for {filter}.</p>
        <div className="project-grid" key={filter}>{filtered.map((project,index)=><article key={project.id} className="project-card casework-card" data-scroll-reveal="case" style={{'--stack-index':Math.min(index,3)} as CSSProperties}>
          <div className="casework-card-top"><span>{String(index+1).padStart(2,'0')} / {String(filtered.length).padStart(2,'0')}</span><span>{project.category}</span><span className="casework-dot" aria-hidden="true"/></div>
          <button className="project-image" onClick={event=>open(project,event.currentTarget)} aria-label={`View ${project.name}`}><ProjectVisual project={project}/><span className="project-open"><Icon name="external"/></span></button>
          <div className="project-info"><div className="casework-description"><h3>{project.name}</h3><p>{project.summary}</p></div><div className="project-actions"><button className="text-link" onClick={event=>open(project,event.currentTarget)}>View project <Icon name="arrow"/></button>{project.demo&&<a className="text-link subdued" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="external"/></a>}</div></div>
        </article>)}</div>
        {filtered.length===0&&<div className="empty-projects"><Icon name="layers"/><h3>A space for what comes next.</h3><p>We&apos;ll add work here when a verified project is ready to share.</p><a href="#contact" className="text-link">Discuss your project <Icon name="arrow"/></a></div>}
      </div>
    </div>
    <dialog className="project-dialog" ref={dialog} onCancel={event=>{event.preventDefault();close();}} onClose={()=>{if(selected)close();}} onClick={event=>{if(event.target!==event.currentTarget)return;const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close();}} aria-labelledby="project-dialog-title">
      {selected&&<><div className="project-dialog-head"><span className="small-label">{selected.status}</span><button onClick={close} aria-label="Close project"><Icon name="close"/></button></div><div className="dialog-project-image"><ProjectVisual project={selected}/></div><div className="dialog-copy"><p className="eyebrow">{selected.category}</p><h2 id="project-dialog-title">{selected.name}</h2><p>{selected.detail}</p><div className="tags">{selected.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{selected.secondImage&&<img className="second-project-image" src={selected.secondImage} alt={`${selected.name}: additional genuine project screenshot`} width="1280" height="800" loading="lazy"/>}<div className="dialog-actions">{selected.demo&&<a className="button" href={selected.demo} target="_blank" rel="noopener noreferrer">View Live Demo <Icon name="external"/></a>}<a className="button outline" href={inquiryLink(`a project similar to ${selected.name}`)} target="_blank" rel="noopener noreferrer">Build something like this <Icon name="arrow"/></a></div></div></>}
    </dialog>
  </section>;
}
