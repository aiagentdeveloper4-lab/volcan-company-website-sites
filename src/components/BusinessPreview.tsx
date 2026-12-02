import {company} from '@/content/company';
import {Icon} from './Icon';

// A branded interface preview, not a fabricated screenshot or live financial data.
export function BusinessPreview() {
  return <div className="business-preview" role="img" aria-label="Volcan Business Software interface preview with the original Volcan logo">
    <div className="business-preview-title"><span>VOLCAN DIGITAL SOLUTIONS</span><small>BUSINESS SOFTWARE · INTERFACE PREVIEW</small><i/></div>
    <div className="business-preview-body">
      <aside className="business-preview-sidebar"><div className="business-preview-logo"><img src={company.logo} alt="Original Volcan Digital Solutions logo" width="100" height="100"/><strong>VOLCAN</strong></div>
        {['Dashboard','Purchase & Investors','Material Expenses','House Sales','Investors','Wallets','Reports','Settings'].map((label,index)=><div className={index===0?'preview-nav active':'preview-nav'} key={label}><Icon name={['layers','pos','code','web','phone','layers','code','plus'][index]}/><span>{label}</span></div>)}
        <span className="business-preview-signature">VOLCAN<br/>DIGITAL SOLUTIONS</span>
      </aside>
      <div className="business-preview-main"><div className="business-preview-heading"><div><strong>Dashboard</strong><p>A clearer view of your business.</p></div><span>OVERVIEW</span></div>
        <div className="business-preview-metrics">{['Total purchase','Total expense','Total sales','Receivable','Investor capital','Wallet balance'].map(label=><div key={label}><span>{label}</span><strong>PKR —</strong><i/></div>)}</div>
        <div className="business-preview-summary"><span>YOUR BUSINESS, IN ONE PLACE</span><strong>Records. Operations. Clarity.</strong><Icon name="arrow"/></div>
        <div className="business-preview-table"><strong>Portfolio overview</strong><div><span>Project</span><span>Status</span><span>Purchase</span><span>Expenses</span></div><div><span>Your project</span><span>—</span><span>—</span><span>—</span></div></div>
      </div>
    </div>
    <div className="business-preview-footer"><span><i/> VOLCAN BUSINESS SOFTWARE</span><span>BRANDED INTERFACE PREVIEW</span></div>
  </div>;
}
