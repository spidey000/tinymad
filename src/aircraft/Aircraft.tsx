import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import type {Group} from 'three';
import type {TrafficProvider} from '../services/traffic';
export function Aircraft({index,provider}:{index:number;provider:TrafficProvider}){const ref=useRef<Group>(null);useFrame(({clock})=>{const a=provider.sample(clock.elapsedTime)[index];if(a&&ref.current){ref.current.position.set(a.x,a.height,a.z);ref.current.rotation.y=a.heading}});return <group ref={ref}><mesh castShadow><boxGeometry args={[12,12,64]}/><meshStandardMaterial color='white'/></mesh><mesh><boxGeometry args={[62,5,15]}/><meshStandardMaterial color='#e5e7eb'/></mesh><mesh position={[0,9,24]}><boxGeometry args={[5,15,13]}/><meshStandardMaterial color='#b91c1c'/></mesh></group>}
