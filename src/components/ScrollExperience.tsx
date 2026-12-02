'use client';
import {useEffect, useRef, useState} from 'react';
import {navigation} from '@/content/company';
import {startScrollExperience} from '@/lib/scroll-motion';
import {Icon} from './Icon';

export function ScrollExperience({active, onSectionChange}: {active: string; onSectionChange: (id: string) => void}) {
  const [menuOpen,setMenuOpen]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  useEffect(() => startScrollExperience({sectionIds: navigation.map(([id]) => id), onSectionChange}), [onSectionChange]);
  useEffect(()=>setMenuOpen(false),[active]);
  const index=Math.max(0,navigation.findIndex(([id])=>id===active));
  return <>
    <div className="scroll-progress" aria-hidden="true"><span id="scroll-progress-fill"/></div>
    <nav className="section-dock" aria-label="Jump to a page section" data-scroll-experience="editorial" data-visible={active!=='home'} onKeyDown={event=>{if(event.key==='Escape'&&menuOpen){event.preventDefault();setMenuOpen(false);menuButton.current?.focus();}}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setMenuOpen(false);}}>
      <span className="dock-current" aria-hidden="true"><i/>{navigation[index][1]}<small>{String(index+1).padStart(2,'0')} / 07</small></span>
      <button ref={menuButton} className="dock-menu-button" aria-label={`Choose a section. Current section: ${navigation[index][1]}`} aria-expanded={menuOpen} aria-controls="dock-menu" onClick={()=>setMenuOpen(!menuOpen)}><span>{navigation[index][1]}</span><small>{String(index+1).padStart(2,'0')} / 07</small><Icon name="down"/></button>
      <div id="dock-menu" className="dock-menu" hidden={!menuOpen}>{navigation.map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined} onClick={()=>setMenuOpen(false)}>{label}<Icon name="arrow"/></a>)}</div>
      <span className="dock-divider" aria-hidden="true"/>
      <div className="dock-links">
      {navigation.map(([id,label],index) => <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? 'location' : undefined}>
        <span className="dock-tooltip" aria-hidden="true">{label}</span><span aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>
      </a>)}
      </div>
      {index<navigation.length-1&&<a className="dock-next" href={`#${navigation[index+1][0]}`} aria-label={`Next section: ${navigation[index+1][1]}`}><Icon name="arrow"/></a>}
      <a id="scroll-top" className="dock-top" href="#home" aria-label="Back to the top"><Icon name="arrow"/></a>
    </nav>
  </>;
}
