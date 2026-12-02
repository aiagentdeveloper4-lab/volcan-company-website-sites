import type { Metadata } from 'next';
import { siteOrigin } from '@/content/site';
import { company } from '@/content/company';
import './globals.css';
import './modern.css';
import './scroll-studio.css';
import './service-showcase.css';
const siteUrl=siteOrigin;
export const metadata:Metadata={
 title:'Volcan Digital Solutions | Websites, Software & Digital Experiences',
 description:'Professional websites, custom software, POS and ERP systems, mobile applications, AI tools and QR invitations. Volcan Digital Solutions, Bahawalpur, Pakistan.',
 ...(siteUrl?{metadataBase:new URL(siteUrl),alternates:{canonical:'/'}}:{}),
 openGraph:{title:'Volcan Digital Solutions',description:'Building Digital Solutions for Modern Businesses',type:'website',locale:'en_PK',...(siteUrl?{images:[{url:'/assets/brand/volcan-logo.png',alt:'Original Volcan Digital Solutions logo'}]}:{})},
 robots:{index:true,follow:true},icons:{icon:'/assets/brand/volcan-logo.png'},
 ...(process.env.GOOGLE_SITE_VERIFICATION?{verification:{google:process.env.GOOGLE_SITE_VERIFICATION}}:{}),
};
const structuredData={
 '@context':'https://schema.org','@graph':[
  {'@type':'Organization','@id':`${siteUrl}/#organization`,name:'Volcan Digital Solutions',url:siteUrl,logo:`${siteUrl}${company.logo}`,telephone:company.phone,description:company.about,address:{'@type':'PostalAddress',addressLocality:'Bahawalpur',addressRegion:'Punjab',addressCountry:'PK'},parentOrganization:{'@type':'Organization',name:'Volcan Engineering (Pvt.) Ltd.'}},
  {'@type':'WebSite','@id':`${siteUrl}/#website`,url:siteUrl,name:'Volcan Digital Solutions',publisher:{'@id':`${siteUrl}/#organization`},inLanguage:'en'},
 ]
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\\u003c')}}/></body></html>;}
