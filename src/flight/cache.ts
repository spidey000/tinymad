import type {Provider,Snapshot} from './types';
export class CachedProvider implements Provider{
 private value?:Snapshot;private pending?:Promise<Snapshot>;private next=0;private failures=0;
 constructor(private source:Provider,private interval=5000,private clock=Date.now){if(interval<1000)throw Error('Minimum interval 1000 ms')}
 fetch():Promise<Snapshot>{if(this.pending)return this.pending;if(this.clock()<this.next)return this.value?Promise.resolve(this.value):Promise.reject(Error('Provider cooling down'));
 this.next=this.clock()+this.interval;
 this.pending=Promise.resolve().then(()=>this.source.fetch()).then(v=>{this.value=v;this.failures=0;return v}).catch(e=>{this.failures++;this.next=this.clock()+Math.min(120000,this.interval*2**Math.min(this.failures,8));if(this.value)return this.value;throw e}).finally(()=>{this.pending=undefined});return this.pending}
}
