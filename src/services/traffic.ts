export interface Aircraft {id:string; callsign:string; x:number; z:number; heading:number; height:number}
export interface TrafficProvider {sample(timeSeconds:number): Aircraft[]}
// Deterministic synthetic traffic, never represented as live ADS-B.
export const demoProvider:TrafficProvider={sample(t){return Array.from({length:7},(_,i)=>{const a=t*0.025+i*Math.PI*2/7;return {id:String(i),callsign:`DEMO${i+1}`,x:Math.sin(a)*2600,z:Math.cos(a)*2600,heading:a+Math.PI/2,height:80+i*35}})}};
