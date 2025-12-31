# Project Context

## Overview
A simple Third-Person Shooter (TPS) game styled like Fortnite.
Features a 3D character that can move, jump, and shoot projectiles in a procedurally generated environment.

## Tech Stack
- **Framework**: React, Vite, TypeScript
- **3D Engine**: React Three Fiber, Three.js
- **Physics**: Rapier (via @react-three/rapier)
- **Environment**: vibe-starter-3d-environment (Terrain, Stage)
- **Game Logic**: Zustand (State Management)
- **Server**: @agent8/gameserver

## User Context
The user requested a simple Fortnite-like TPS with camera following the character, moving, and shooting in a 3D world.

## Critical Memory
- **Map Generation**: Uses `Terrain` and `Stage` from `vibe-starter-3d-environment`.
- **Shooting**: Uses `useProjectileStore` to sync projectiles. Raycasting is done from camera direction.
- **Inputs**: Left Mouse = Shoot, Right Mouse = Aim (Placeholder), WASD = Move, Space = Jump.
