import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, OrbitControls } from '@react-three/drei'
import { Group, MathUtils, Mesh, Color, OrthographicCamera, Vector3, type Vector3Tuple } from 'three'
import { useTheme } from './theme'
import type { Project } from '../data/projects'

const colors = ['#d8ff64','#a7c3ff','#ffae75','#b0dfcc','#ff8b77','#c1b0fb','#edd487']
const orbit: Vector3Tuple[] = [[-2.8,.18,.12],[2.8,.12,-.3],[-1.3,-.4,2.25],[1.4,.45,2.15],[-1.45,.1,-2.35],[1.5,-.12,-2.4],[.1,1.2,0]]
type Props = {
  fallback: ReactNode; visible: boolean; progress: RefObject<number>; active: number; select: (id: number) => void; hover: (id: number | null) => void; projects?: Project[]; wireframe: boolean
}

function ObjectPart({ index, color, wire, variant }: { index: number; color: string; wire: boolean; variant?: Project['art'] }) {
  const kind = variant ?? ['meeting','trade','rate','docs','stream','resume'][index]
  if (kind === 'docs' || kind === 'resume') return <>{[-.21,.14].map((z,i) => <group key={z} position={[i*.25,i*.13,z]} rotation={[0,i*.18,i*.11]}><mesh><boxGeometry args={[.67,.9,.07]}/><meshStandardMaterial color={color} metalness={.35} wireframe={wire}/></mesh>{[.23,.07,-.12].map(y => <mesh key={y} position={[0,y,.05]}><boxGeometry args={[.43,.025,.025]}/><meshBasicMaterial color={y===.07?'#ff8d6b':'#1d2e22'}/></mesh>)}</group>)}</>
  if (kind === 'meeting' || kind === 'stream') return <>{[-.42,-.21,0,.21,.42].map((x,i) => <mesh key={x} position={[x,0,i%2*.19]}><boxGeometry args={[.125,[.32,.62,1,.53,.34][i],.23]}/><meshStandardMaterial color={color} roughness={.25} metalness={.6} wireframe={wire}/></mesh>)}<Line points={[[-.54,-.54,0],[0,-.35,.2],[.54,-.54,0]]} color={color} /></>
  if (kind === 'rate') return <><mesh rotation={[0,Math.PI/2,0]}><torusGeometry args={[.43,.11,6,8]}/><meshStandardMaterial color={color} metalness={.55} wireframe={wire}/></mesh><mesh><boxGeometry args={[1.25,.075,.075]}/><meshBasicMaterial color={color}/></mesh></>
  if (kind === 'mri') return <mesh><icosahedronGeometry args={[.55,1]}/><meshStandardMaterial color={color} wireframe={wire} metalness={.5}/></mesh>
  return <>{[-.32,0,.32].map((x,i) => <mesh position={[x,i*.13,0]} key={x}><boxGeometry args={[.26,.59,.6]}/><meshStandardMaterial color={color} metalness={.52} roughness={.26} wireframe={wire}/></mesh>)}</>
}

function World({ progress, active, select, hover, projects, wireframe, onReady }: Omit<Props,'fallback'|'visible'> & { onReady: () => void }) {
  const group = useRef<Group>(null)
  const modules = useRef<(Group | null)[]>([])
  const data = useRef<(Mesh | null)[]>([])
  const core = useRef<Group>(null)
  const dark = useTheme().theme === 'dark'
  const count = projects?.length ?? 6
  const positions = useMemo(() => orbit.slice(0,count).map(point => new Vector3(...point)),[count])
  const temp = useMemo(() => new Vector3(),[])
  const color = dark ? '#dce6b7' : '#b5c28a'
  useEffect(() => {
    let frame = requestAnimationFrame(() => {frame = requestAnimationFrame(onReady)})
    return () => cancelAnimationFrame(frame)
  },[onReady])
  useFrame(({clock,pointer,camera,size},delta) => {
    if (camera instanceof OrthographicCamera) {
      const targetZoom = Math.min(size.height / 6.3, size.width / 8.4)
      const nextZoom = MathUtils.damp(camera.zoom,targetZoom,5,delta)
      if (Math.abs(nextZoom-camera.zoom) > .025) {
        camera.zoom = nextZoom
        camera.updateProjectionMatrix()
      }
    }
    const time = clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y,pointer.x*.12,4,delta)
      group.current.rotation.x = MathUtils.damp(group.current.rotation.x,-pointer.y*.075,4,delta)
    }
    if (core.current) {
      core.current.rotation.y = time*.12
      core.current.children.forEach((part,i) => {
        const base = [-.56,-.31,-.05,.32,.57,.68][i]
        const separation = projects ? 0 : progress.current*(i-2)*.2
        part.position.y = MathUtils.damp(part.position.y,base+separation,5,delta)
      })
    }
    positions.forEach((position,i) => {
      const item = modules.current[i]
      const spread = projects ? 1 : .88+progress.current*.36
      if (item) {
        temp.copy(position).multiplyScalar(spread)
        temp.y += Math.sin(time*1.2+i)*.07 + (active===i ? .32 : 0)
        item.position.lerp(temp,1-Math.exp(-6*delta))
        item.rotation.y = MathUtils.damp(item.rotation.y,active===i ? Math.sin(time*.85)*.5 : i*.42,5,delta)
        item.scale.setScalar(MathUtils.damp(item.scale.x, active===i ? 1.23 : active!==-1 && projects ? .86 : 1,6,delta))
      }
      data.current[i]?.position.copy(position).multiplyScalar(((time*.43+i*.19)%1)*spread)
    })
  })
  const ring = useMemo(() => Array.from({length:81},(_,i):Vector3Tuple => [Math.cos(i*Math.PI/40)*3.35,-.64,Math.sin(i*Math.PI/40)*3.35]),[])
  return <>
    <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={.11} minPolarAngle={.36} maxPolarAngle={1.48} rotateSpeed={.65}/>
    <group ref={group}>
      <Line points={ring} color={color} transparent opacity={.42} dashed dashSize={.11} gapSize={.13}/>
      <gridHelper args={[8,16,color,color]} position={[0,-.79,0]} material-transparent material-opacity={.15}/>
      <group ref={core} scale={projects ? .43 : 1}>
        {[[-.56,1.63],[-.31,1.48],[-.05,1.24],[.32,1.03],[.57,.74]].map(([height,width],i) => <mesh key={height} position={[0,height,0]} rotation={[0,i*.14,0]}>
          <boxGeometry args={[width,i===2?.41:.13,width]}/><meshStandardMaterial color={i===2?'#d8ff64':color} metalness={i%2?.76:.25} roughness={.34} wireframe={wireframe}/>
        </mesh>)}
        <mesh position={[0,.68,0]} rotation={[0,.32,0]}><boxGeometry args={[.93,.73,.93]}/><meshBasicMaterial color={color} wireframe transparent opacity={.38}/></mesh>
      </group>
      {positions.map((position,i) => {
        const tint = colors[i]
        const end = position.clone().multiplyScalar(projects ? 1 : 1.09)
        return <group key={projects?.[i]?.slug ?? i}>
          <Line points={[[0,-.58,0],[end.x*.6,-.58,end.z*.6],[end.x,-.58,end.z]]} color={tint} transparent opacity={active===i ? .8 : .33}/>
          <mesh ref={node => {data.current[i]=node}}><sphereGeometry args={[.045,6,6]}/><meshBasicMaterial color={tint}/></mesh>
          <group ref={node => {modules.current[i]=node}} position={position} onPointerOver={event => {event.stopPropagation();hover(i)}} onPointerOut={() => hover(null)} onClick={event => {event.stopPropagation();if(event.delta<6)select(i)}}>
            <mesh position={[0,-.53,0]}><cylinderGeometry args={[.62,.68,.1,6]}/><meshStandardMaterial color={dark?'#263638':'#425448'} metalness={.6} wireframe={wireframe}/></mesh>
            <ObjectPart index={i} color={tint} wire={wireframe} variant={projects?.[i]?.art}/>
          </group>
        </group>
      })}
    </group>
  </>
}

export default function Scene({ fallback, visible, ...props }: Props) {
  const [status,setStatus] = useState<'loading'|'ready'|'lost'>('loading')
  const ready = useCallback(() => setStatus('ready'),[])
  if (status==='lost') return fallback
  return <div className="webgl" aria-hidden="true">
    {status==='loading' && fallback}
    <Canvas orthographic camera={{position:[8,6.7,10],zoom:60}} dpr={[1,1.35]} frameloop={visible?'always':'never'} fallback={fallback} style={{visibility:status==='ready'?'visible':'hidden'}} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} onCreated={({gl,camera}) => {
      camera.lookAt(0,0,0)
      gl.domElement.addEventListener('webglcontextlost',() => setStatus('lost'),{once:true})
    }}>
      <ambientLight intensity={1.8}/><directionalLight color={new Color('#eeffd0')} intensity={2.4} position={[3,7,5]}/><directionalLight color="#aabdfd" intensity={1.6} position={[-4,2,-3]}/>
      <World {...props} onReady={ready}/>
    </Canvas>
  </div>
}
