'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface NodeData {
  id: number
  position: THREE.Vector3
  size: number
  color: string
  speed: number
  offset: number
}

interface ConnectionData {
  from: THREE.Vector3
  to: THREE.Vector3
  opacity: number
}

function Node({ node }: { node: NodeData }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.position.y =
      node.position.y + Math.sin(state.clock.elapsedTime * node.speed + node.offset) * 0.12
  })

  return (
    <mesh ref={meshRef} position={node.position}>
      <sphereGeometry args={[node.size, 16, 16]} />
      <meshStandardMaterial
        color={node.color}
        emissive={node.color}
        emissiveIntensity={3}
        transparent
        opacity={0.95}
      />
    </mesh>
  )
}

function Pulse({ connection, startT }: { connection: ConnectionData; startT: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const tRef = useRef(startT)
  const dir = useMemo(
    () => new THREE.Vector3().subVectors(connection.to, connection.from),
    [connection]
  )

  useFrame(() => {
    if (!meshRef.current) return
    tRef.current = (tRef.current + 0.007) % 1
    const t = tRef.current
    meshRef.current.position.lerpVectors(connection.from, connection.to, t)
    const scale = Math.sin(t * Math.PI) * 1.5 + 0.5
    meshRef.current.scale.setScalar(scale)
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.022, 8, 8]} />
      <meshStandardMaterial
        color="#60a5fa"
        emissive="#60a5fa"
        emissiveIntensity={5}
        transparent
        opacity={0.9}
      />
    </mesh>
  )
}

function ConnectionLines({ connections }: { connections: ConnectionData[] }) {
  const lineSegments = useMemo(() => {
    const points: THREE.Vector3[] = []
    connections.forEach((c) => {
      points.push(c.from, c.to)
    })
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    return geometry
  }, [connections])

  return (
    <lineSegments geometry={lineSegments}>
      <lineBasicMaterial color="#1d4ed8" opacity={0.18} transparent linewidth={1} />
    </lineSegments>
  )
}

function NetworkScene() {
  const { mouse, camera } = useThree()
  const groupRef = useRef<THREE.Group>(null)

  const nodes = useMemo<NodeData[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6
        ),
        size: Math.random() * 0.055 + 0.035,
        color: Math.random() > 0.6 ? '#10b981' : Math.random() > 0.5 ? '#3b82f6' : '#60a5fa',
        speed: Math.random() * 0.5 + 0.3,
        offset: Math.random() * Math.PI * 2,
      })),
    []
  )

  const connections = useMemo<ConnectionData[]>(() => {
    const conns: ConnectionData[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position)
        if (dist < 4.2) {
          conns.push({
            from: nodes[i].position.clone(),
            to: nodes[j].position.clone(),
            opacity: Math.max(0.05, 0.25 - dist * 0.04),
          })
        }
      }
    }
    return conns
  }, [nodes])

  const pulseConnections = useMemo(
    () => connections.filter((_, i) => i % 2 === 0).slice(0, 18),
    [connections]
  )

  const particles = useMemo(() => {
    const count = 1800
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.025
    camera.position.x += (mouse.x * 1.8 - camera.position.x) * 0.018
    camera.position.y += (mouse.y * 1.2 - camera.position.y) * 0.018
    camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.05} />
      <pointLight position={[8, 6, 4]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[-8, -4, -4]} intensity={0.4} color="#10b981" />
      <pointLight position={[0, 8, -6]} intensity={0.3} color="#1d4ed8" />

      <Points positions={particles} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#1e3a5f"
          size={0.012}
          sizeAttenuation
          depthWrite={false}
          opacity={0.5}
        />
      </Points>

      <group ref={groupRef}>
        <ConnectionLines connections={connections} />

        {pulseConnections.map((conn, i) => (
          <Pulse key={i} connection={conn} startT={(i / pulseConnections.length)} />
        ))}

        {nodes.map((node) => (
          <Node key={node.id} node={node} />
        ))}
      </group>
    </>
  )
}

export default function NetworkCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <NetworkScene />
    </Canvas>
  )
}
