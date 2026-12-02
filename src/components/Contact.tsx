'use client';
import { useState, type FormEvent } from 'react';
import { company, inquiryLink, services } from '@/content/company';
import { Icon } from './Icon';
export function Contact({deliveryConfigured}:{deliveryConfigured:boolean}){
 const [state,setState]=useState<'idle'|'sending'|'success'|'error'>('idle'),[message,setMessage]=useState('');
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;setState('sending');setMessage('');
  try{const payload=Object.fromEntries(new FormData(form));const response=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok||result.ok!==true)throw new Error(result.error||'Your inquiry could not be delivered. Please contact us on WhatsApp.');setState('success');setMessage('Your inquiry has been delivered. Thank you for sharing your project with us.');form.reset();}catch(error){setState('error');setMessage(error instanceof Error?error.message:'Could not connect. Your details remain in the form. Please try WhatsApp.');}
 }
 function sendWhatsApp(form:HTMLFormElement|null){if(!form||!form.reportValidity())return;const data=new FormData(form);const brief=`Hello Volcan Digital Solutions,\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')||'Not provided'}\nService: ${data.get('service')}\n\n${data.get('description')}`;window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(brief)}`,'_blank','noopener,noreferrer');}
 return <section className="section contact-section" id="contact" aria-labelledby="contact-title"><div className="container contact-grid">
  <div className="contact-copy reveal"><p className="eyebrow">06 / YOUR NEXT CHAPTER</p><h2 id="contact-title">Let&apos;s Build<br/>Something <span>Great Together</span></h2><p>Tell us what you have in mind. A new idea, a better workflow, or a fresh digital presence. We&apos;re ready to listen.</p><a className="contact-phone" href={`tel:${company.phone}`}><span><Icon name="call"/></span><div><small>CALL OUR TEAM</small><strong>{company.phoneDisplay}</strong></div><Icon name="arrow"/></a><a className="text-link" href={inquiryLink()} target="_blank" rel="noopener noreferrer">Start a conversation on WhatsApp <Icon name="external"/></a>{company.email&&<a className="text-link" href={`mailto:${company.email}`}>{company.email} <Icon name="mail"/></a>}<div className="contact-location"><Icon name="pin"/><span>{company.office.city}<small>{company.office.description}</small></span></div></div>
  <form className="inquiry-form reveal" onSubmit={submit} aria-busy={state==='sending'}>
   <div className="form-heading"><span className="small-label">A GOOD PROJECT STARTS WITH A CONVERSATION</span><Icon name="spark"/></div>
   <div className="form-row"><label htmlFor="full-name">Full Name <span>*</span><input id="full-name" name="name" autoComplete="name" placeholder="Your full name" minLength={2} maxLength={100} required/></label><label htmlFor="email">Email Address <span>*</span><input id="email" type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required/></label></div>
   <div className="form-row"><label htmlFor="phone">Phone / WhatsApp <small>Optional</small><input id="phone" type="tel" name="phone" autoComplete="tel" placeholder="Your contact number" maxLength={30} pattern={String.raw`[+0-9\(\) .\-]{7,30}`}/></label><label htmlFor="required-service">Required Service <span>*</span><select id="required-service" name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(s=><option key={s.id}>{s.name}</option>)}<option>Not sure yet</option></select></label></div>
   <label htmlFor="project-description">Project Description <span>*</span><textarea id="project-description" name="description" placeholder="What would you like to build? Tell us a little about your goals." rows={5} minLength={20} maxLength={5000} required/></label>
   <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
   {!deliveryConfigured&&<p className="delivery-note">Online form delivery is not connected yet. You can send the completed brief directly on WhatsApp.</p>}
   {message&&<p className={`form-status ${state}`} role={state==='error'?'alert':'status'}>{message}</p>}
   <button type="submit" className="button" disabled={state==='sending'}>{state==='sending'?'Sending your inquiry…':'Submit Inquiry'}<Icon name="arrow"/></button>
   <button type="button" className="whatsapp-brief" onClick={event=>sendWhatsApp(event.currentTarget.form)}>Send this brief on WhatsApp <Icon name="external"/></button><p className="form-footnote">Your information is used to respond to your project inquiry.</p>
  </form>
 </div></section>;
}
