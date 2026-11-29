import type {Observation,Provider,Snapshot} from './types';
const num=(v:unknown):number|null=>typeof v==='number'&&Number.isFinite(v)?v:null;
const str=(v:unknown):string|null=>typeof v==='string'&&v.trim()?v.trim():null;
export function normalize(raw:unknown,receivedAt:number):Snapshot{
 if(!raw||typeof raw!=='object')throw Error('Invalid ADS-B response');
 const body=raw as Record<string,unknown>;const rows=body.ac??body.aircraft;if(!Array.isArray(rows))throw Error('Missing aircraft array');
 const map=new Map<string,Observation>();
 for(const row of rows){if(!row||typeof row!=='object')continue;const a=row as Record<string,unknown>,id=str(a.hex)?.toLowerCase(),lat=num(a.lat),lon=num(a.lon),age=num(a.seen_pos);
 if(!id||!/^~?[0-9a-f]{6}$/.test(id)||lat===null||lon===null||Math.abs(lat)>90||Math.abs(lon)>180||age===null||age<0||age>120)continue;
 const altitudeFt=num(a.alt_baro),ground=a.alt_baro==='ground'?true:altitudeFt!==null?false:null;
 const speed=num(a.gs),track=num(a.track);
 const o:Observation={id,lat,lon,callsign:str(a.flight),registration:str(a.r),aircraftType:str(a.t),altitudeFt,geometricAltitudeFt:num(a.alt_geom),ground,speedKt:speed!==null&&speed>=0?speed:null,trackDeg:track!==null&&track>=0&&track<=360?track%360:null,verticalRateFpm:num(a.baro_rate)??num(a.geom_rate),observedAt:receivedAt-age*1000};
 if(!map.has(id)||map.get(id)!.observedAt<o.observedAt)map.set(id,o);
 }return {receivedAt,aircraft:[...map.values()]};
}
export class AdsbFiProvider implements Provider{
 constructor(private readonly request:typeof fetch=fetch,private readonly clock:()=>number=Date.now){}
 async fetch(){const r=await this.request('https://opendata.adsb.fi/api/v3/lat/40.472222/lon/-3.560833/dist/25',{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('ADS-B HTTP '+r.status);return normalize(await r.json(),this.clock())}
}
