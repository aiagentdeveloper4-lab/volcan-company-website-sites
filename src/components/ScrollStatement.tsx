import type {CSSProperties} from 'react';
import {Icon} from './Icon';

export function ScrollStatement() {
  return <section className="scroll-statement" data-scroll-scene="statement" aria-labelledby="statement-title">
    <div className="container statement-stage">
      <div className="statement-intro">
        <p className="eyebrow"><span className="red-dot"/> THE WAY WE THINK</p>
        <span className="statement-symbol" aria-hidden="true"><Icon name="arrow"/></span>
        <p>From the first idea<br/>to the way it feels to use.</p>
      </div>
      <div className="statement-content">
        <h2 id="statement-title">{['Good ideas.','Thoughtful design.','Software that works.'].map((line,index)=><span className="statement-line" key={line} style={{'--line-start':index*.19} as CSSProperties}>{line}<span aria-hidden="true">{line}</span></span>)}</h2>
        <div className="statement-foot"><span>DESIGNED WITH PURPOSE. BUILT BY VOLCAN.</span><span className="statement-track" aria-hidden="true"><i/></span></div>
      </div>
    </div>
  </section>;
}
