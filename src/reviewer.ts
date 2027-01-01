export const scenarios = ['fictional_complete','fictional_stale','missing','conflicting'] as const;
export type Scenario = typeof scenarios[number];
export type Result = {
  scenario:Scenario;
  status:'sample_only'|'withheld';
  observedAt:null;
  liveDeviceConnected:false;
  clinicallyValidated:false;
  prediction:null;
  clinicalRecommendations:readonly [];
  values:readonly number[]|null;
  reason:string;
};
const sample=Object.freeze([12,15,13,16,14]);
export function reviewScenario(input:unknown):Result {
  const scenario=scenarios.includes(input as Scenario)?input as Scenario:'missing';
  const base={scenario,observedAt:null,liveDeviceConnected:false,clinicallyValidated:false,prediction:null,clinicalRecommendations:[]} as const;
  if(scenario==='fictional_complete')return {...base,status:'sample_only',values:sample,reason:'Complete fictional display sample. No real observation or clinical model.'};
  const reason=scenario==='fictional_stale'?'Illustrative stale source; actual observation time unavailable.':scenario==='conflicting'?'Illustrative sources disagree; no values can be selected.':'No usable source evidence.';
  return {...base,status:'withheld',values:null,reason};
}
