/** @param {unknown} raw @param {string[]} allowedServices */
export function validateInquiry(raw,allowedServices){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return {error:'Please provide a valid project inquiry.'};
 const data=/** @type {Record<string,unknown>} */(raw);
 const value=(/** @type {string} */key)=>typeof data[key]==='string'?data[key].trim():'';
 if(value('website'))return {error:'This inquiry could not be accepted.'};
 const name=value('name'),email=value('email'),phone=value('phone'),service=value('service'),description=value('description');
 if(name.length<2||name.length>100)return {error:'Please enter your full name (2–100 characters).'};
 if(email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email))return {error:'Please enter a valid email address.'};
 if(phone&&!/^[+0-9() .\-]{7,30}$/.test(phone))return {error:'Please enter a valid phone / WhatsApp number.'};
 if(!allowedServices.includes(service)&&service!=='Not sure yet')return {error:'Please choose one of the available services.'};
 if(description.length<20||description.length>5000)return {error:'Please describe your project in 20–5,000 characters.'};
 return {data:{name,email,phone,service,description}};
}
/** @param {{name:string,email:string,phone:string,service:string,description:string}} data @param {{url?:string,token?:string,fetcher?:typeof fetch}} options */
export async function deliverInquiry(data,{url,token,fetcher=fetch}){
 if(!url)return {status:503,error:'Online inquiry delivery is not connected yet. Please send your project brief on WhatsApp.'};
 try{const destination=new URL(url);if(destination.protocol!=='https:')return {status:503,error:'Inquiry delivery is not configured correctly. Please contact us on WhatsApp.'};
  const response=await fetcher(destination,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify({source:'Volcan Digital Solutions website',submittedAt:new Date().toISOString(),...data}),signal:AbortSignal.timeout(8000),redirect:'error'});
  if(!response.ok)return {status:502,error:'The delivery service could not accept your inquiry. Your details are still here; please try WhatsApp.'};
  return {status:200,ok:true};
 }catch{return {status:502,error:'Your inquiry could not be delivered. Please try again or send your brief on WhatsApp.'};}
}
