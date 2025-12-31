# Project Structure

## Directories
- `src/components/r3f/`: 3D components (Player, Map, ProjectileManager, GameSceneCanvas)
- `src/components/ui/`: UI components (InputController, Crosshair, GameSceneUI)
- `src/components/scene/`: Scene layout (GameScene)
- `src/stores/`: State management (gameStore, playerActionStore, projectileStore)
- `src/constants/`: Game constants

## Key Components
- **GameSceneCanvas.tsx**: Main 3D scene entry. Integrates Player, Map, and Projectiles.
- **Player.tsx**: Handles character logic, input processing, and shooting trigger.
- **Map.tsx**: Generates terrain and maze/arena using `vibe-starter-3d-environment`.
- **ProjectileManager.tsx**: Renders and updates physics for projectiles.
- **InputController.tsx**: Maps keyboard/mouse inputs to game actions.

## State Management
- **playerActionStore**: Tracks actions like shoot, jump, move.
- **projectileStore**: Manages active projectiles in the scene.
- **controllerStore**: Manages character movement state (from vibe-starter-3d).
