import { services } from '@/content/company';
import { validateInquiry, deliverInquiry } from '@/lib/inquiry.mjs';
export const runtime='nodejs';
const attempts=new Map<string,{count:number,until:number}>();
function json(value:unknown,status:number){return Response.json(value,{status,headers:{'Cache-Control':'no-store'}});}
export async function POST(request:Request){
 try{
  const origin=request.headers.get('origin');
  if(!origin||new URL(origin).host!==request.headers.get('host'))return json({error:'Please submit your inquiry from this website.'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Please submit the inquiry using the website form.'},415);
  const identity=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'local';const now=Date.now();
  for(const [key,value] of attempts)if(value.until<now)attempts.delete(key);
  const previous=attempts.get(identity);if(previous&&previous.until>now&&previous.count>=6)return json({error:'Please wait a few minutes before trying again, or contact us on WhatsApp.'},429);
  if(attempts.size<1000)attempts.set(identity,{count:previous&&previous.until>now?previous.count+1:1,until:previous&&previous.until>now?previous.until:now+600000});
  if(Number(request.headers.get('content-length')||0)>20000)return json({error:'This inquiry is too large.'},413);
  if(!request.body)return json({error:'Please fill in the inquiry form.'},400);
  const reader=request.body.getReader();let size=0;const chunks:Uint8Array[]=[];
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>20000){await reader.cancel();return json({error:'This inquiry is too large.'},413);}chunks.push(value);}}finally{reader.releaseLock();}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  let raw:unknown;try{raw=JSON.parse(new TextDecoder().decode(bytes));}catch{return json({error:'Your inquiry could not be read. Please try again.'},400);}
  const validated=validateInquiry(raw,services.map(s=>s.name));if(validated.error||!validated.data)return json({error:validated.error},400);
  const result=await deliverInquiry(validated.data,{url:process.env.INQUIRY_WEBHOOK_URL,token:process.env.INQUIRY_WEBHOOK_TOKEN});
  return 'ok' in result&&result.ok?json({ok:true},200):json({error:result.error},result.status);
 }catch{return json({error:'The inquiry could not be processed. Please try WhatsApp.'},400);}
}
