'use client';
import {useState, type ImgHTMLAttributes} from 'react';

type OfficePhotoProps=Omit<ImgHTMLAttributes<HTMLImageElement>,'src'|'alt'|'onError'> & {src:string;fallbackSrc:string;alt:string;retryControl?:boolean;unavailableMessage?:string};

export function OfficePhoto({src,fallbackSrc,alt,retryControl=true,unavailableMessage='This office photo could not load.',...props}:OfficePhotoProps){
  const [attempt,setAttempt]=useState(0),[retry,setRetry]=useState(0);
  const primary=retry?`${src}${src.includes('?')?'&':'?'}retry=${retry}`:src;
  if(attempt>1&&!retryControl)return <span className="office-photo-unavailable" role="status">Photo unavailable</span>;
  if(attempt>1)return <div className={`office-photo-unavailable ${props.className||''}`} role="status"><p>{unavailableMessage}</p>{retryControl&&<button type="button" onClick={()=>{setRetry(value=>value+1);setAttempt(0);}}>Retry photo</button>}</div>;
  return <img {...props} src={attempt===0?primary:fallbackSrc} alt={alt} onError={()=>setAttempt(value=>value+1)}/>;
}
