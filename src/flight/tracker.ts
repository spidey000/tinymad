import type {Observation,Snapshot,Phase} from './types';
export function phase(o:Observation):Phase{if(o.ground===true)return o.speedKt===null?'unknown':o.speedKt<3?'ground-stationary':'ground-moving';if(o.ground!==false||o.verticalRateFpm===null)return 'unknown';return o.verticalRateFpm>300?'climb':o.verticalRateFpm< -300?'descent':'level'}
export class Tracker{
 private tracks=new Map<string,{previous?:Observation;current:Observation}>();
 ingest(s:Snapshot){for(const o of s.aircraft){const old=this.tracks.get(o.id);if(!old||o.observedAt>old.current.observedAt)this.tracks.set(o.id,{previous:old?.current,current:o})}this.prune(s.receivedAt)}
 prune(now:number){for(const [id,t] of this.tracks)if(now-t.current.observedAt>120000)this.tracks.delete(id)}
 sample(now:number){this.prune(now);return [...this.tracks.values()].map(({previous,current})=>{const ageMs=Math.max(0,now-current.observedAt);const f=previous?Math.max(0,Math.min(1,(now-previous.observedAt)/(current.observedAt-previous.observedAt))):1;return {observation:current,position:previous?{lat:previous.lat+(current.lat-previous.lat)*f,lon:previous.lon+(current.lon-previous.lon)*f}:{lat:current.lat,lon:current.lon},phase:phase(current),ageMs,stale:ageMs>15000,provenance:'inferred' as const}})}
}
