# Assignment02

113062234 謝育声

## Overview

This project includes:

- Start scene with player name input and scoreboard panel
- Main game scene with physics-based platforming
- Enemies, collectibles, breakable blocks, and question blocks
- Power-up system (Mushroom + Star)
- HUD with score, lives, and timer
- Victory and game-over result scene support with return-to-start button
- Persistent top-10 scoreboard via localStorage

## Scenes

- `start` scene
  - Name input
  - Start button
  - Scoreboard panel (open/close)
- `game` scene
  - Main gameplay
- `game_over` scene (configurable)
- `victory` scene (configurable)

Result scene names are configured in `GameMgr`:

- `gameOverSceneName` (default `game_over`)
- `victorySceneName` (default `victory`)

## Core Gameplay Features

### 1) Player Movement and Physics

- Left/right movement (`A/D`)
- Jump (`Space`)
- Ground/air acceleration and deceleration tuning
- Horizontal world bounds clamp

Implemented primarily in:

- `assets/Scripts/Player.ts`

### 2) Lives, Timer, and Game State

- Player has multiple lives
- Countdown timer
- Falling below kill zone loses life
- Game over when lives reach zero
- Flagpole reach triggers victory

Implemented primarily in:

- `assets/Scripts/GameMgr.ts`

### 3) Dynamic Level Construction

`GameMgr` builds the original Mario World 1-1 style geometry at runtime:

- Ground segments
- Floating platforms
- Brick blocks / question blocks
- Coins and enemies
- Final staircase and flagpole

### 4) Enemy System

#### Goomba Enemy

- Patrol movement with direction flip on wall collision
- Stomp detection by relative world-space Y
- Stomp kill + bounce

Implemented in:

- `assets/Scripts/Enemy.ts`

#### Flower Enemy

- Idle bobbing animation
- Stompable behavior
- Side collision damage + knockback + touch sound

Implemented in:

- `assets/Scripts/FlowerEnemy.ts`

### 5) Block and Item System

#### Brick Block

- Breaks only when player can break brick (`poweredUp` or star state)
- Otherwise does bump animation

Implemented in:

- `assets/Scripts/BrickBlock.ts`

#### Question Block

- Animated until used
- Activates only when hit from below
- Spawns reward with random roll:
  - Star (35%)
  - Mushroom (65%)
- Plays hit sound and awards question-block points

Implemented in:

- `assets/Scripts/QuestionBlock.ts`

### 6) Collectibles and Power-Ups

#### Coin

- Player-touch collectible
- Plays collect sound
- Adds score via `GameMgr.onCoinCollected()`

Implemented in:

- `assets/Scripts/Coin.ts`

#### Mushroom

- Moves horizontally, bounces from walls
- On pickup: grow player (big form)
- Awards mushroom points
- Auto-despawn timer

Implemented in:

- `assets/Scripts/Mushroom.ts`

#### Star

- Animated frame cycle + pulsing scale animation
- Moves and bounces like power-up
- On pickup: temporary invincible/star state (3s), flashing visual
- Also grants big form visuals during star duration
- Awards star points
- Auto-despawn timer

Implemented in:

- `assets/Scripts/Star.ts`

### 7) Player Form / Damage Rules

- Small / Big form visuals
- Big form can absorb one hit and shrink
- Small form hit causes life loss
- Star state flashes color

Implemented in:

- `assets/Scripts/Player.ts`

### 8) Score System

Current point values:

- Coin: `1`
- Question block trigger: `50`
- Mushroom pickup: `200`
- Star pickup: `300`
- Enemy kill (stomp): `100`

Managed in:

- `assets/Scripts/GameMgr.ts`

### 9) UI / HUD

Runtime HUD shows:

- Score
- Lives
- Time Countdown

Start scene UI includes:

- Player name input
- Last score label
- Scoreboard panel with top-10 entries
- Scoreboard close button support

Implemented in:

- `assets/Scripts/StartScene.ts`

### 10) Result Scenes

`GameMgr` stores result context in localStorage:

- `sm_last_result`
- `sm_last_player`
- `sm_last_score`

`EndScene` script reads these and updates labels, and supports a back-to-start button.

Implemented in:

- `assets/Scripts/EndScene.ts`

## Audio Features

Audio hooks currently include:

- BGM
- Jump
- Player hurt
- Coin pickup
- Question block hit
- Mushroom pickup
- Star pickup

Audio properties are exposed in `GameMgr` and item/enemy scripts for Inspector assignment.
