import { create } from 'zustand';
import { Vector3 } from 'three';

export type ProjectileData = {
  id: string;
  position: [number, number, number];
  direction: [number, number, number];
  timestamp: number;
};

interface ProjectileStore {
  projectiles: ProjectileData[];
  addProjectile: (pos: Vector3, dir: Vector3) => void;
  removeProjectile: (id: string) => void;
}

export const useProjectileStore = create<ProjectileStore>((set) => ({
  projectiles: [],
  addProjectile: (pos, dir) => set((state) => ({
    projectiles: [
      ...state.projectiles, 
      { 
        id: Math.random().toString(36).substr(2, 9), 
        position: [pos.x, pos.y, pos.z], 
        direction: [dir.x, dir.y, dir.z],
        timestamp: Date.now()
      }
    ]
  })),
  removeProjectile: (id) => set((state) => ({
    projectiles: state.projectiles.filter(p => p.id !== id)
  })),
}));
