import type {ServiceArtwork} from '@/content/service-experiences';
import {OfficePhoto} from './OfficePhoto';

export function ServiceImage({artwork,className=''}:{artwork:ServiceArtwork;className?:string}){
  return <OfficePhoto key={artwork.src} src={artwork.src} fallbackSrc={artwork.backup} alt={artwork.alt} className={className} width="1536" height="1024" loading="lazy" decoding="async" unavailableMessage="This image could not load."/>;
}
