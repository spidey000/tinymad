import type {Position} from './types';
const R=6371008.8,rad=Math.PI/180;
export function distanceM(a:Position,b:Position){const d=(b.lat-a.lat)*rad,l=(b.lon-a.lon)*rad;const h=Math.sin(d/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(l/2)**2;return 2*R*Math.asin(Math.sqrt(Math.min(1,h)))}
export function bearingDeg(a:Position,b:Position){const l=(b.lon-a.lon)*rad,p=a.lat*rad,q=b.lat*rad;return (Math.atan2(Math.sin(l)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(l))/rad+360)%360}
export function project(origin:Position,p:Position){const d=distanceM(origin,p),b=bearingDeg(origin,p)*rad;return {east:d*Math.sin(b),north:d*Math.cos(b)}}
export function angularDifference(a:number,b:number){return Math.abs(((a-b+540)%360+360)%360-180)}
