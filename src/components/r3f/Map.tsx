import React, { useRef, useState, useMemo, useCallback } from 'react';
import { Terrain, Stage, TerrainData, SplattingTexture, DEFAULT_TEXTURE_PATHS, SHAPE_TYPES } from 'vibe-starter-3d-environment';
import { useGameStore } from '../../stores/gameStore';

const Map = () => {
  const { setMapPhysicsReady } = useGameStore();
  const terrainDataRef = useRef<TerrainData | null>(null);
  const [isReadyTerrainData, setIsReadyTerrainData] = useState(false);

  // Memoize settings to prevent re-renders
  const textureSplattingSettings = useMemo(() => ({
    textures: [
      {
        materialProps: {
          map: DEFAULT_TEXTURE_PATHS.TERRAIN.GRASS,
          normalMap: DEFAULT_TEXTURE_PATHS.TERRAIN.GRASS_NORMAL,
          aoMap: DEFAULT_TEXTURE_PATHS.TERRAIN.GRASS_AO,
          aoMapIntensity: 0.8,
          roughness: 0.8,
          metalness: 0.1,
        },
        repeat: 4,
        heightRange: [0.0, 1.0] as [number, number],
        slopeRange: [0, Math.PI] as [number, number],
      } as SplattingTexture,
    ],
    mode: 'both' as const,
    blendingStrength: 1.0,
  }), []);

  const handleTerrainDataReady = useCallback((data: TerrainData) => {
    terrainDataRef.current = data;
    setIsReadyTerrainData(true);
    // Notify game that physics is ready
    setMapPhysicsReady(true);
  }, [setMapPhysicsReady]);

  return (
    <>
      <Terrain
        width={256}
        depth={256}
        maxHeight={0} // Flat terrain for starter
        seed="fortnite-clone"
        splatting={textureSplattingSettings}
        onTerrainDataReady={handleTerrainDataReady}
      />
      
      {isReadyTerrainData && (
        <Stage
          seed="fortnite-clone"
          size={256}
          wallHeight={3}
          terrainData={terrainDataRef.current!}
          followTerrain={true}
          wallShape={SHAPE_TYPES.CUBE}
          // Create a somewhat dense maze/arena
          gridDensity={0.6} 
          cellSize={15}
          textures={{
             wall: {
               diffuse: DEFAULT_TEXTURE_PATHS.WALL.WALL_BLOCKS,
               normal: DEFAULT_TEXTURE_PATHS.WALL.WALL_BLOCKS_NORMAL,
               aoMap: DEFAULT_TEXTURE_PATHS.WALL.WALL_BLOCKS_AO,
             }
          }}
        />
      )}
    </>
  );
};

export default Map;
