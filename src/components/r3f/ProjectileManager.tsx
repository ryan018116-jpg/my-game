import React, { useRef, useEffect } from 'react';
import { useProjectileStore } from '../../stores/projectileStore';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { Vector3 } from 'three';

const Projectile = ({ id, position, direction }: { id: string, position: [number, number, number], direction: [number, number, number] }) => {
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const removeProjectile = useProjectileStore(state => state.removeProjectile);
  
  useEffect(() => {
    if (rigidBodyRef.current) {
      const dir = new Vector3(...direction);
      rigidBodyRef.current.setLinvel(dir.multiplyScalar(40), true);
      // Add some gravity
      rigidBodyRef.current.setGravityScale(0.5, true);
    }
    
    // Auto remove after 2 seconds
    const timeout = setTimeout(() => removeProjectile(id), 2000);
    return () => clearTimeout(timeout);
  }, [id, direction, removeProjectile]);

  const handleCollision = () => {
     removeProjectile(id);
  };

  return (
    <RigidBody 
      ref={rigidBodyRef} 
      position={position} 
      colliders="ball" 
      sensor={false}
      onCollisionEnter={handleCollision}
      userData={{ type: 'projectile' }}
    >
      <mesh>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffaa00" emissiveIntensity={2} />
      </mesh>
    </RigidBody>
  );
};

const ProjectileManager = () => {
  const projectiles = useProjectileStore(state => state.projectiles);
  return (
    <>
      {projectiles.map(p => (
        <Projectile key={p.id} {...p} />
      ))}
    </>
  );
};

export default ProjectileManager;
