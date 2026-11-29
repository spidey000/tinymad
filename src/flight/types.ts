export type Position={lat:number;lon:number};
export type Observation=Position & {id:string;callsign:string|null;registration:string|null;aircraftType:string|null;altitudeFt:number|null;geometricAltitudeFt:number|null;ground:boolean|null;speedKt:number|null;trackDeg:number|null;verticalRateFpm:number|null;observedAt:number};
export type Snapshot={receivedAt:number;aircraft:Observation[]};
export type Phase='ground-stationary'|'ground-moving'|'climb'|'descent'|'level'|'unknown';
export interface Provider {fetch():Promise<Snapshot>}
