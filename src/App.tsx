import { useState } from 'react'
import { scenarios, reviewScenario, type Scenario } from './reviewer'
import './reviewer.css'
const labels: Record<Scenario,string> = {
  fictional_complete:'Complete fictional sample',
  fictional_stale:'Stale sample',
  missing:'Missing evidence',
  conflicting:'Conflicting evidence',
}
type Panel='overview'|'data'|'risk'|'devices'|'privacy';
const panels: {key:Panel;label:string}[]=[
  {key:'overview',label:'Overview'},{key:'data',label:'Data quality'},{key:'risk',label:'Prediction status'},{key:'devices',label:'Devices & alerts'},{key:'privacy',label:'Privacy'},
]
export default function App(){
  const [panel,setPanel]=useState<Panel>('overview')
  const [scenario,setScenario]=useState<Scenario>('fictional_complete')
  const [large,setLarge]=useState(false)
  const [contrast,setContrast]=useState(false)
  const result=reviewScenario(scenario)
  return <div className={['shell',large?'large':'',contrast?'contrast':''].join(' ')}>
    <header className="brand"><div className="mark" aria-hidden="true">HP</div><div><strong>HealthPredictor AI</strong><p>Design system reviewer</p></div></header>
    <main>
      <section className="boundary" role="note"><strong>Hypothetical display only · No clinical predictions.</strong><p>This is not a medical device or healthcare service. No real health data, identity, treatment, diagnosis or health recommendations. All scenario values are invented, arbitrary display units.</p></section>
      <nav aria-label="Reviewer panels">{panels.map(p=><button key={p.key} type="button" aria-current={panel===p.key?'page':undefined} onClick={()=>setPanel(p.key)}>{p.label}</button>)}</nav>
      <div className="access"><label><input type="checkbox" checked={large} onChange={e=>setLarge(e.target.checked)}/> Larger text</label><label><input type="checkbox" checked={contrast} onChange={e=>setContrast(e.target.checked)}/> High contrast</label></div>
      <section className="card">
        <h1>{panels.find(p=>p.key===panel)?.label}</h1>
        <label className="select-label" htmlFor="scenario">Evidence scenario</label>
        <select id="scenario" value={scenario} onChange={e=>setScenario(e.target.value as Scenario)}>{scenarios.map(s=><option key={s} value={s}>{labels[s]}</option>)}</select>
        <div aria-live="polite" className="status"><strong>{result.status==='sample_only'?'Fictional display available':'Display withheld'}</strong><p>{result.reason}</p></div>
        {panel==='overview'&&<><dl className="facts"><div><dt>Prediction status</dt><dd>Not available</dd></div><div><dt>Actual observation time</dt><dd>Unknown</dd></div><div><dt>Live devices</dt><dd>None connected</dd></div><div><dt>Clinical validation</dt><dd>Not established</dd></div></dl><button type="button" onClick={()=>setPanel('data')}>Explore evidence quality</button></>}
        {panel==='data'&&<><h2>Illustrative signal display</h2>{result.values?<><p>Arbitrary units, not a biometric measurement or normality threshold.</p><div aria-hidden="true" className="bars">{result.values.map((v,i)=><div key={i} style={{height:v*5}}/>)}</div><table><caption>Fictional display values</caption><thead><tr><th scope="col">Sample index</th><th scope="col">Arbitrary units</th></tr></thead><tbody>{result.values.map((v,i)=><tr key={i}><th scope="row">{i+1}</th><td>{v}</td></tr>)}</tbody></table></>:<p>No sample values displayed.</p>}<button type="button" onClick={()=>setPanel('risk')}>Review prediction availability</button></>}
        {panel==='risk'&&<><h2>No risk score or diagnosis</h2><p>No validated model, actual measurement, clinical calibration or patient context is available. The UI abstains in every scenario. It does not predict disease or offer interventions.</p></>}
        {panel==='devices'&&<><h2>No device or alert integration</h2><p>Bluetooth, device pairing, location, health sensors, notifications, and emergency monitoring are not connected. No alerts or messages will be sent.</p></>}
        {panel==='privacy'&&<><h2>Local reviewer only</h2><p>No sign-up, passwords, patient profile, symptoms, medical history or uploads. Only these nonpersonal scenario and display preferences remain in the current view; reload resets them. No consent or compliance certification is claimed.</p></>}
      </section>
      <button type="button" className="reset" onClick={()=>{setPanel('overview');setScenario('fictional_complete');setLarge(false);setContrast(false)}}>Reset reviewer</button>
    </main>
  </div>
}
