// tslint:disable
/* eslint-disable */
import {
  Activity,
  Check,
  Clock,
  Heart,
  HelpCircle,
  Home,
  Lock,
  Menu,
  Package,
  Play,
  RotateCw,
  Shield,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {AnimatedCutscene} from './AnimatedCutscene';
import {SpriteRenderer} from './SpriteRenderer';
import {
  approach,
  createTouchState,
  FloatingStick,
  HoldButton,
  shapeAxis,
  TapButton,
  TouchState,
  useTouchMode,
  useTouchReset,
} from './TouchControls';
import {
  CLEARED_LEVELS_STORAGE_KEY,
  ENDINGS_SEEN_STORAGE_KEY,
  getConfig,
  HIGH_SCORE_STORAGE_KEY,
  L2_ENTRY_LOADOUT_STORAGE_KEY,
  LEVEL_ENTRY_LOADOUTS_STORAGE_KEY,
  SECRET_RELICS_STORAGE_KEY,
  THEME,
  UNLOCKED_LEVEL_STORAGE_KEY,
} from './constants';
import {
  ALL_RELIC_IDS,
  AmmoState,
  ASSETS_MANIFEST,
  BAND_FIGHTER_SPRITE_CONFIGS,
  BandLeaderBossSim,
  BOSS_BAND_LEADER_SPRITE_CONFIGS,
  CAMPFIRE_SPRITE_CONFIGS,
  CampfireSim,
  CHECKPOINT_SPRITE_CONFIGS,
  CheckpointSim,
  ClimbWallDef,
  COIN_SPRITE_CONFIGS,
  CoinSim,
  CRATE_SPRITE_CONFIGS,
  CrateSim,
  createDefaultAmmo,
  createDefaultUpgrades,
  CrumblingPlatformSim,
  CUTSCENES,
  CutsceneId,
  DustMoteSim,
  EndingId,
  EnemyKind,
  ENFORCER_SPRITE_CONFIGS,
  EntryLoadoutSnapshot,
  FALLING_PIPE_SPRITE_CONFIGS,
  FallingPipeHazardSim,
  FLARE_SPRITE_CONFIGS,
  FloatingTextSim,
  getChargeTimeForLevel,
  getMaxHpForLevel,
  getPunchDamageMultiplier,
  getWeaponDamageMultiplier,
  getWeaponMaxAmmo,
  GUARD_SPRITE_CONFIGS,
  GuardSim,
  HEALTH_PACK_SPRITE_CONFIGS,
  HEALTH_REPAIR_AMOUNT,
  HEALTH_REPAIR_COST,
  HealthPackPickupSim,
  LadderDef,
  LEVELS,
  NAIL_SPRITE_CONFIGS,
  ParticleSim,
  PEBBLE_SPRITE_CONFIGS,
  PlatformDef,
  PlayerAttackKind,
  PlayerProjectileSim,
  PlayerSim,
  ProjectileSim,
  RELIC_META,
  SCOUT_SPRITE_CONFIGS,
  SECRET_RELIC_SPRITE_CONFIGS,
  SecretChamberDef,
  SHIELD_GUARD_SPRITE_CONFIGS,
  ShockwaveSim,
  SMOKE_BOMB_SPRITE_CONFIGS,
  SmokeBombProjectileSim,
  SmokeCloudSim,
  TimedHazardSim,
  UPGRADE_DEFS,
  UpgradeId,
  UpgradesState,
  VEER_SPRITE_CONFIGS,
  WARDEN_MECH_SPRITE_CONFIGS,
  WardenBossSim,
  WATER_WAVE_SPRITE_CONFIGS,
  WaterGapDef,
  WaterWaveHazardSim,
  WaveSnapshot,
  WEAPON_META,
  WEAPON_ORDER,
  WeaponId,
  WeaponPickupSim,
  WRENCH_SPRITE_CONFIGS,
} from './gameData';
import BackgroundMusic from './utils/BackgroundMusic';
import {
  clamp,
  createFixedStepper,
  drawAsset,
  drawBackground,
  formatTime,
  gameAudio,
  GameState,
  MenuOverlay,
  Overlay,
  prepareCanvas,
  useAssets,
  useInput,
  usePageVisibility,
} from './utils/helper';
import {
  usePlayground,
  usePlaygroundGameLifecycle,
  usePlaygroundResume,
  useRpc,
} from './utils/usePlayground';

interface CustomWindow extends Window {
  canHandleBackKey?: boolean;
}

interface PendingGuardSpawn {
  x: number;
  kind: EnemyKind;
  isCaptain: boolean;
  delayLeft: number;
}

interface WindStreakSim {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface WorldSim {
  levelIndex: number; // 0=L1 Sunset, 1=L2 Canal, 2=L3 Dry Well Camp, 3=L4 Dam Top
  worldWidth: number;
  waterGaps: WaterGapDef[];
  campfires: CampfireSim[];
  windPhase: 'calm' | 'warn' | 'active';
  windTimer: number;
  windDir: -1 | 1;
  windStreaks: WindStreakSim[];
  levelEntryLoadout: EntryLoadoutSnapshot;
  cameraX: number;
  cameraMinX: number;
  cameraMaxX: number;
  waveIndex: number; // 0..2 currently active or next
  waveActive: boolean;
  waveLocked: boolean;
  clearedWaves: number;
  pendingSpawns: PendingGuardSpawn[];
  waveBannerText: string;
  waveBannerTimer: number;
  showGoArrow: boolean;
  levelExitUnlocked: boolean;
  exitTriggered: boolean;
  hazardTipShown: boolean;
  player: PlayerSim;
  guards: GuardSim[];
  projectiles: ProjectileSim[];
  playerProjectiles: PlayerProjectileSim[];
  weaponPickups: WeaponPickupSim[];
  healthPacks: HealthPackPickupSim[];
  shockwaves: ShockwaveSim[];
  crates: CrateSim[];
  coins: CoinSim[];
  platforms: PlatformDef[];
  checkpoints: CheckpointSim[];
  ladders: LadderDef[];
  climbWalls: ClimbWallDef[];
  crumblingPlatforms: CrumblingPlatformSim[];
  timedHazards: TimedHazardSim[];
  secretChamber: SecretChamberDef;
  claimedRelicIds: string[];
  particles: ParticleSim[];
  floatingTexts: FloatingTextSim[];
  dustMotes: DustMoteSim[];
  equippedWeapon: WeaponId;
  ammo: AmmoState;
  upgrades: UpgradesState;
  weaponCooldownTimer: number;
  waveSnapshot: WaveSnapshot | null;
  checkpointSnapshot: WaveSnapshot | null;
  secretBannerText: string;
  secretBannerTimer: number;
  climbTapTimer: number;
  shopDelayTimer: number;
  outroCutsceneTimer: number;
  hitStopTimer: number;
  shakeTimer: number;
  shakeIntensity: number;
  elapsedSec: number;
  coinsCollected: number;
  score: number;
  comboCount: number;
  comboDisplayTimer: number;
  victoryDelayTimer: number;
  deathDelayTimer: number;
  timeAccum: number;
  coinIdCounter: number;
  guardIdCounter: number;
  projectileIdCounter: number;
  pickupIdCounter: number;
  healthPackIdCounter: number;
  // Level 5: Control Room Double Boss State
  bossStage: 0 | 1 | 2 | 3; // 0=run-in, 1=boss1, 2=intermission/boss2, 3=console walkout
  boss1Defeated: boolean;
  boss2Defeated: boolean;
  warden: WardenBossSim | null;
  bandLeader: BandLeaderBossSim | null;
  waterWaves: WaterWaveHazardSim[];
  fallingPipes: FallingPipeHazardSim[];
  smokeBombs: SmokeBombProjectileSim[];
  smokeClouds: SmokeCloudSim[];
  choiceTriggered: boolean;
  bossHazIdCounter: number;
}

const TOTAL_WAVES = 3;
const TOTAL_LEVELS = LEVELS.length;
const B1_ARENA_MIN_X = 420;
const B1_ARENA_MAX_X = 1700;
const B1_TRIGGER_X = 560;
const B2_ARENA_MIN_X = 2120;
const B2_ARENA_MAX_X = 3400;
const B2_TRIGGER_X = 2260;

function loadEndingsSeen(): EndingId[] {
  try {
    const raw = window.localStorage.getItem(ENDINGS_SEEN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is EndingId => id === 'council' || id === 'flood')
      : [];
  } catch {
    return [];
  }
}

function saveEndingsSeen(ids: EndingId[]): void {
  try {
    window.localStorage.setItem(
      ENDINGS_SEEN_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadHighScore(): number {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(val: number): void {
  try {
    window.localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(Math.floor(val)));
  } catch {
    // Ignore storage quota errors
  }
}

function loadUnlockedLevel(): number {
  try {
    const raw = window.localStorage.getItem(UNLOCKED_LEVEL_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 1;
    return Number.isFinite(parsed) ? clamp(Math.floor(parsed), 1, TOTAL_LEVELS) : 1;
  } catch {
    return 1;
  }
}

function saveUnlockedLevel(lv: number): void {
  try {
    window.localStorage.setItem(
      UNLOCKED_LEVEL_STORAGE_KEY,
      String(clamp(Math.floor(lv), 1, TOTAL_LEVELS)),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadClearedLevels(): number[] {
  try {
    const raw = window.localStorage.getItem(CLEARED_LEVELS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number' && n >= 1)
      : [];
  } catch {
    return [];
  }
}

function saveClearedLevels(ids: number[]): void {
  try {
    window.localStorage.setItem(
      CLEARED_LEVELS_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function loadClaimedRelics(): string[] {
  try {
    const raw = window.localStorage.getItem(SECRET_RELICS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string' && id.length > 0)
      : [];
  } catch {
    return [];
  }
}

function saveClaimedRelics(ids: string[]): void {
  try {
    window.localStorage.setItem(
      SECRET_RELICS_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function sanitizeEntryLoadout(rawObj: unknown): EntryLoadoutSnapshot | null {
  if (!rawObj || typeof rawObj !== 'object') return null;
  const d = rawObj as Partial<EntryLoadoutSnapshot>;
  const defaultUpgrades = createDefaultUpgrades();
  const upgrades: UpgradesState = {
    punchDmg: clamp(Number(d.upgrades?.punchDmg ?? 0), 0, 3),
    maxHp: clamp(Number(d.upgrades?.maxHp ?? 0), 0, 3),
    chargeSpeed: clamp(Number(d.upgrades?.chargeSpeed ?? 0), 0, 3),
    weaponPower: clamp(Number(d.upgrades?.weaponPower ?? 0), 0, 3),
  };
  const defaultAmmo = createDefaultAmmo();
  const ammo: AmmoState = {
    wrench: clamp(
      Number(d.ammo?.wrench ?? defaultAmmo.wrench),
      0,
      getWeaponMaxAmmo('wrench', upgrades.weaponPower),
    ),
    nailGun: clamp(
      Number(d.ammo?.nailGun ?? 0),
      0,
      getWeaponMaxAmmo('nailGun', upgrades.weaponPower),
    ),
    flare: clamp(
      Number(d.ammo?.flare ?? 0),
      0,
      getWeaponMaxAmmo('flare', upgrades.weaponPower),
    ),
  };
  const maxHp = getMaxHpForLevel(upgrades.maxHp ?? defaultUpgrades.maxHp);
  const eq: WeaponId =
    d.equippedWeapon === 'nailGun' ||
    d.equippedWeapon === 'flare' ||
    d.equippedWeapon === 'wrench'
      ? d.equippedWeapon
      : 'wrench';
  return {
    coins: Math.max(0, Math.floor(Number(d.coins ?? 0))),
    upgrades,
    ammo,
    equippedWeapon: eq,
    maxHp,
    hp: clamp(Number(d.hp ?? maxHp), 1, maxHp),
    score: Math.max(0, Math.floor(Number(d.score ?? 0))),
  };
}

function loadLevelEntryLoadout(levelId: number): EntryLoadoutSnapshot | null {
  if (levelId <= 1) return null;
  try {
    const rawMap = window.localStorage.getItem(
      LEVEL_ENTRY_LOADOUTS_STORAGE_KEY,
    );
    if (rawMap) {
      const parsed = JSON.parse(rawMap) as Record<string, unknown>;
      const found = sanitizeEntryLoadout(parsed[String(levelId)]);
      if (found) return found;
    }
    if (levelId === 2) {
      const rawL2 = window.localStorage.getItem(L2_ENTRY_LOADOUT_STORAGE_KEY);
      if (rawL2) {
        return sanitizeEntryLoadout(JSON.parse(rawL2));
      }
    }
    return null;
  } catch {
    return null;
  }
}

function saveLevelEntryLoadout(
  levelId: number,
  loadout: EntryLoadoutSnapshot,
): void {
  try {
    const rawMap = window.localStorage.getItem(
      LEVEL_ENTRY_LOADOUTS_STORAGE_KEY,
    );
    const parsed: Record<string, EntryLoadoutSnapshot> = rawMap
      ? JSON.parse(rawMap)
      : {};
    parsed[String(levelId)] = loadout;
    window.localStorage.setItem(
      LEVEL_ENTRY_LOADOUTS_STORAGE_KEY,
      JSON.stringify(parsed),
    );
    if (levelId === 2) {
      window.localStorage.setItem(
        L2_ENTRY_LOADOUT_STORAGE_KEY,
        JSON.stringify(loadout),
      );
    }
  } catch {
    // Ignore storage quota errors
  }
}

function createInitialWindStreaks(
  canvasWidth: number,
  canvasHeight: number,
): WindStreakSim[] {
  const streaks: WindStreakSim[] = [];
  for (let i = 0; i < 26; i++) {
    streaks.push({
      x: Math.random() * canvasWidth,
      y: 40 + Math.random() * (canvasHeight - 130),
      len: 46 + Math.random() * 110,
      speed: 780 + Math.random() * 520,
      alpha: 0.35 + Math.random() * 0.45,
    });
  }
  return streaks;
}

function isOverWaterGap(
  x: number,
  gaps: WaterGapDef[],
  inset = 0,
): WaterGapDef | null {
  for (const gap of gaps) {
    if (x > gap.xStart + inset && x < gap.xEnd - inset) {
      return gap;
    }
  }
  return null;
}

function findNearestSafeGroundX(
  x: number,
  gaps: WaterGapDef[],
  minX: number,
  maxX: number,
): number {
  const edgePad = 56;
  const clamped = clamp(x, minX, maxX);
  const gap = isOverWaterGap(clamped, gaps);
  if (!gap) return clamped;
  const leftSafe = Math.max(minX, gap.xStart - edgePad);
  const rightSafe = Math.min(maxX, gap.xEnd + edgePad);
  if (leftSafe >= minX && clamped - gap.xStart <= gap.xEnd - clamped + 40) {
    return leftSafe;
  }
  return rightSafe <= maxX ? rightSafe : leftSafe;
}

function createInitialDustMotes(
  canvasWidth: number,
  canvasHeight: number,
): DustMoteSim[] {
  const motes: DustMoteSim[] = [];
  for (let i = 0; i < 24; i++) {
    motes.push({
      x: Math.random() * canvasWidth,
      y: 60 + Math.random() * (canvasHeight - 160),
      speedX: -14 - Math.random() * 24,
      speedY: -4 + Math.random() * 8,
      size: 2 + Math.floor(Math.random() * 3),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.4,
    });
  }
  return motes;
}

function createStarterLoadout(startScore = 0): EntryLoadoutSnapshot {
  const defaultUpgrades = createDefaultUpgrades();
  const defaultAmmo = createDefaultAmmo();
  const maxHp = getMaxHpForLevel(defaultUpgrades.maxHp);
  return {
    coins: 0,
    upgrades: defaultUpgrades,
    ammo: defaultAmmo,
    equippedWeapon: 'wrench',
    maxHp,
    hp: maxHp,
    score: startScore,
  };
}

function createFreshWorld(
  canvasWidth: number,
  canvasHeight: number,
  levelIndex: number,
  startWaveNum: number,
  startScore: number,
  entryLoadout?: EntryLoadoutSnapshot | null,
): WorldSim {
  const safeLevelIdx = clamp(levelIndex, 0, TOTAL_LEVELS - 1);
  const levelDef = LEVELS[safeLevelIdx];
  const groundY = getConfig('groundY');
  const claimedRelicIds = loadClaimedRelics();
  const baseLoadout = entryLoadout ?? createStarterLoadout(startScore);
  const computedMaxHp = getMaxHpForLevel(
    baseLoadout.upgrades.maxHp,
    claimedRelicIds,
  );
  const loadout: EntryLoadoutSnapshot = {
    coins: baseLoadout.coins,
    upgrades: {...baseLoadout.upgrades},
    ammo: {...baseLoadout.ammo},
    equippedWeapon: baseLoadout.equippedWeapon,
    maxHp: computedMaxHp,
    hp:
      entryLoadout?.hp !== undefined
        ? clamp(entryLoadout.hp, 1, computedMaxHp)
        : computedMaxHp,
    score: baseLoadout.score,
  };

  const worldWidth = levelDef.worldWidth;
  const clampedWaveIdx = clamp(startWaveNum - 1, 0, levelDef.waves.length - 1);
  const startCamX =
    clampedWaveIdx === 0 ? 0 : levelDef.waves[clampedWaveIdx]?.arenaMinX ?? 0;
  const spawnX = findNearestSafeGroundX(
    clampedWaveIdx === 0 ? 180 : startCamX + 180,
    levelDef.waterGaps,
    40,
    worldWidth - 40,
  );
  const maxHp = loadout.maxHp;
  const initialHp = loadout.hp ?? maxHp;

  return {
    levelIndex: safeLevelIdx,
    worldWidth,
    waterGaps: levelDef.waterGaps,
    campfires: levelDef.buildCampfires ? levelDef.buildCampfires() : [],
    windPhase: 'calm',
    windTimer: getConfig('windCycleCalmSec') * 0.72,
    windDir: -1,
    windStreaks: createInitialWindStreaks(canvasWidth, canvasHeight),
    levelEntryLoadout: {
      coins: loadout.coins,
      upgrades: {...loadout.upgrades},
      ammo: {...loadout.ammo},
      equippedWeapon: loadout.equippedWeapon,
      maxHp,
      hp: maxHp,
      score: entryLoadout ? loadout.score : startScore,
    },
    cameraX: clamp(startCamX, 0, Math.max(0, worldWidth - canvasWidth)),
    cameraMinX: startCamX,
    cameraMaxX: worldWidth,
    waveIndex: clampedWaveIdx,
    waveActive: false,
    waveLocked: false,
    clearedWaves: clampedWaveIdx,
    pendingSpawns: [],
    waveBannerText: '',
    waveBannerTimer: 0,
    showGoArrow: false,
    levelExitUnlocked: false,
    exitTriggered: false,
    hazardTipShown: false,
    player: {
      x: spawnX,
      y: groundY,
      vx: 0,
      vy: 0,
      hitboxW: 48,
      hitboxH: 108,
      facing: 'right',
      isGrounded: true,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      dropThroughTimer: 0,
      airJumpsRemaining: 1,
      standingPlatformId: null,
      lastSafeGroundX: spawnX,
      climbingState: 'none',
      climbingLadderId: null,
      climbingWallId: null,
      climbWallSide: 1,
      climbCooldownTimer: 0,
      climbBobPhase: 0,
      nearClimbable: false,
      hp: initialHp,
      maxHp,
      hurtTimer: 0,
      invulnTimer: 0,
      hitFlashTimer: 0,
      dashTimer: 0,
      dashCooldownTimer: 0,
      dashDir: 1,
      campfireCooldownTimer: 0,
      attackKind: 'none',
      attackTimer: 0,
      attackDuration: 0,
      attackHitIds: new Set<string>(),
      comboBuffered: false,
      comboStage: 0,
      comboResetTimer: 0,
      chargeTimer: 0,
      chargeReadyChimed: false,
      grabbedEnemyId: null,
      grabHoldTimer: 0,
      grabPromptTimer: 0,
      squashX: 1,
      squashY: 1,
      animState: {currentAction: 'idle', currentFrame: 0, timer: 0},
      afterimages: [],
    },
    guards: [],
    projectiles: [],
    playerProjectiles: [],
    weaponPickups: [],
    healthPacks: [],
    shockwaves: [],
    crates: levelDef.buildCrates().filter((c) => c.x >= startCamX - 100),
    coins: [],
    platforms: levelDef.buildPlatforms(),
    checkpoints: levelDef.buildCheckpoints(),
    ladders: levelDef.buildLadders(),
    climbWalls: levelDef.buildClimbWalls(),
    crumblingPlatforms: levelDef.buildCrumblingPlatforms(),
    timedHazards: levelDef.buildTimedHazards(),
    secretChamber: levelDef.buildSecretChamber(claimedRelicIds),
    claimedRelicIds,
    particles: [],
    floatingTexts: [],
    dustMotes: createInitialDustMotes(canvasWidth, canvasHeight),
    equippedWeapon: loadout.equippedWeapon,
    ammo: {...loadout.ammo},
    upgrades: {...loadout.upgrades},
    weaponCooldownTimer: 0,
    waveSnapshot: {
      levelIndex: safeLevelIdx,
      waveIndex: clampedWaveIdx,
      checkpointX: spawnX,
      clearedWaves: clampedWaveIdx,
      upgrades: {...loadout.upgrades},
      coins: loadout.coins,
      ammo: {...loadout.ammo},
      equippedWeapon: loadout.equippedWeapon,
      maxHp,
      score: entryLoadout ? loadout.score : startScore,
      elapsedSec: 0,
      brokenCrateIds: [],
      claimedRelicIds: [...claimedRelicIds],
    },
    checkpointSnapshot: null,
    secretBannerText: '',
    secretBannerTimer: 0,
    climbTapTimer: 0,
    shopDelayTimer: 0,
    outroCutsceneTimer: 0,
    hitStopTimer: 0,
    shakeTimer: 0,
    shakeIntensity: 0,
    elapsedSec: 0,
    coinsCollected: loadout.coins,
    score: entryLoadout ? loadout.score : startScore,
    comboCount: 0,
    comboDisplayTimer: 0,
    victoryDelayTimer: 0,
    deathDelayTimer: 0,
    timeAccum: 0,
    coinIdCounter: 1,
    guardIdCounter: 1,
    projectileIdCounter: 1,
    pickupIdCounter: 1,
    healthPackIdCounter: 1,
    bossStage: 0,
    boss1Defeated: false,
    boss2Defeated: false,
    warden: null,
    bandLeader: null,
    waterWaves: [],
    fallingPipes: [],
    smokeBombs: [],
    smokeClouds: [],
    choiceTriggered: false,
    bossHazIdCounter: 1,
  };
}

function createWardenBoss(groundY: number): WardenBossSim {
  const maxHp = getConfig('bossWardenMaxHp');
  return {
    active: true,
    defeated: false,
    x: 1380,
    y: groundY,
    vx: 0,
    vy: 0,
    facing: 'left',
    hitboxW: 126,
    hitboxH: 184,
    hp: maxHp,
    maxHp,
    displayHp: maxHp,
    phase: 1,
    phase2Triggered: false,
    state: 'idle',
    stateTimer: 0.9,
    stateDuration: 0.9,
    attackCycleIdx: 0,
    nextAttack: 'slam',
    slamExecuted: false,
    waveLaunched: false,
    waveSecondLaunched: false,
    pipesDropped: false,
    slamZoneMinX: 0,
    slamZoneMaxX: 0,
    pipeDropXs: [],
    hitFlashTimer: 0,
    armorClinkTimer: 0,
    steamTimer: 0.25,
    deathTimer: 0,
    explosionTick: 0,
    animState: {currentAction: 'idle', currentFrame: 0, timer: 0},
  };
}

function createBandLeaderBoss(groundY: number): BandLeaderBossSim {
  const maxHp = getConfig('bossBandLeaderMaxHp');
  return {
    active: true,
    defeated: false,
    x: 3140,
    y: groundY,
    vx: 0,
    vy: 0,
    facing: 'left',
    hitboxW: 60,
    hitboxH: 128,
    hp: maxHp,
    maxHp,
    displayHp: maxHp,
    phase: 1,
    phase2Triggered: false,
    state: 'idle',
    stateTimer: 0.75,
    stateDuration: 0.75,
    attackCycleIdx: 0,
    dashesLeft: 1,
    hasHitPlayer: false,
    bombsThrown: false,
    summonDone: false,
    hitFlashTimer: 0,
    deathTimer: 0,
    repositionTargetX: 2980,
    animState: {currentAction: 'idle', currentFrame: 0, timer: 0},
    afterimages: [],
  };
}

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number,
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

/**
 * Super Armor window: second half of wind-up (progress >= 50%) and throughout
 * the active swing ('attack'). Only finisher kick & air kick interrupt it.
 */
function isGuardArmored(g: GuardSim): boolean {
  if (g.kind === 'slingshot_scout') return false;
  if (g.kind === 'heavy_enforcer') {
    return g.state === 'wind_up' || g.state === 'attack';
  }
  if (g.state === 'attack' || g.state === 'dash') return true;
  if (g.state === 'wind_up' && g.stateDuration > 0) {
    const progress = 1 - g.stateTimer / g.stateDuration;
    return progress >= 0.5;
  }
  return false;
}

const CHARGE_RING_RADIUS = 36;
const CHARGE_RING_CIRCUMFERENCE = 2 * Math.PI * CHARGE_RING_RADIUS;

function renderUpgradeBadge(id: UpgradeId) {
  if (id === 'punchDmg') {
    return (
      <div className="w-10 h-10 shrink-0 rounded bg-[#78350f] border-2 border-[#f59e0b] shadow-[0_2px_0_#140b18] flex items-center justify-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          aria-hidden="true">
          <rect x="4" y="4" width="8" height="7" fill="#fbbf24" />
          <rect x="3" y="6" width="2" height="4" fill="#f59e0b" />
          <rect x="5" y="3" width="2" height="2" fill="#fde68a" />
          <rect x="7" y="3" width="2" height="2" fill="#fde68a" />
          <rect x="9" y="3" width="2" height="2" fill="#fde68a" />
          <rect x="4" y="10" width="8" height="3" fill="#92400e" />
          <rect x="5" y="11" width="6" height="1" fill="#fde68a" />
          <rect x="4" y="4" width="8" height="1" fill="#140b18" />
          <rect x="12" y="5" width="1" height="6" fill="#140b18" />
        </svg>
      </div>
    );
  }
  if (id === 'maxHp') {
    return (
      <div className="w-10 h-10 shrink-0 rounded bg-[#064e3b] border-2 border-[#34d399] shadow-[0_2px_0_#140b18] flex items-center justify-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          aria-hidden="true">
          <rect x="3" y="4" width="4" height="3" fill="#f87171" />
          <rect x="9" y="4" width="4" height="3" fill="#f87171" />
          <rect x="2" y="5" width="12" height="4" fill="#ef4444" />
          <rect x="4" y="9" width="8" height="2" fill="#ef4444" />
          <rect x="6" y="11" width="4" height="2" fill="#dc2626" />
          <rect x="7" y="13" width="2" height="1" fill="#dc2626" />
          <rect x="7" y="5" width="2" height="6" fill="#fef3c7" />
          <rect x="5" y="7" width="6" height="2" fill="#fef3c7" />
        </svg>
      </div>
    );
  }
  if (id === 'chargeSpeed') {
    return (
      <div className="w-10 h-10 shrink-0 rounded bg-[#713f12] border-2 border-[#ffd166] shadow-[0_2px_0_#140b18] flex items-center justify-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          aria-hidden="true">
          <rect x="8" y="1" width="3" height="3" fill="#ffd166" />
          <rect x="6" y="4" width="4" height="3" fill="#ffd166" />
          <rect x="4" y="7" width="8" height="2" fill="#fff7e0" />
          <rect x="6" y="9" width="4" height="3" fill="#f59e0b" />
          <rect x="5" y="12" width="3" height="3" fill="#f59e0b" />
          <rect x="2" y="4" width="2" height="2" fill="#5eead4" />
          <rect x="12" y="10" width="2" height="2" fill="#5eead4" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-10 h-10 shrink-0 rounded bg-[#134e4a] border-2 border-[#2dd4bf] shadow-[0_2px_0_#140b18] flex items-center justify-center">
      <svg
        width="24"
        height="24"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true">
        <rect x="3" y="10" width="3" height="3" fill="#5eead4" />
        <rect x="5" y="8" width="3" height="3" fill="#cbd5e1" />
        <rect x="7" y="6" width="3" height="3" fill="#cbd5e1" />
        <rect x="9" y="3" width="4" height="3" fill="#e2e8f0" />
        <rect x="11" y="2" width="2" height="2" fill="#134e4a" />
        <rect x="2" y="3" width="3" height="4" fill="#ffd166" />
        <rect x="3" y="2" width="1" height="1" fill="#fff7e0" />
        <rect x="10" y="11" width="4" height="2" fill="#f97316" />
        <rect x="11" y="10" width="2" height="4" fill="#ffd166" />
      </svg>
    </div>
  );
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepperRef = useRef<ReturnType<typeof createFixedStepper>>();

  // --- GLOBAL PAUSE STATE (Do not remove) ---
  const lastCancelRef = useRef(false);

  // --- PLAYGROUND SDK INTEGRATION ---
  const {sdk, isReady} = usePlayground();
  const [exitChat] = useRpc<Record<string, unknown>, void>('ExitChat');

  // --- ASSETS ---
  const {assets, isReady: assetsReady} = useAssets(ASSETS_MANIFEST);
  const isPageVisible = usePageVisibility();

  const canvasWidth = getConfig('baseCanvasWidth') as number;
  const canvasHeight = getConfig('baseCanvasHeight') as number;
  const groundY = getConfig('groundY') as number;

  // Sprite renderers initialized once
  const veerRendererRef = useRef<SpriteRenderer | null>(null);
  const guardRendererRef = useRef<SpriteRenderer | null>(null);
  const shieldGuardRendererRef = useRef<SpriteRenderer | null>(null);
  const scoutRendererRef = useRef<SpriteRenderer | null>(null);
  const enforcerRendererRef = useRef<SpriteRenderer | null>(null);
  const bandFighterRendererRef = useRef<SpriteRenderer | null>(null);
  const campfireRendererRef = useRef<SpriteRenderer | null>(null);
  const pebbleRendererRef = useRef<SpriteRenderer | null>(null);
  const wrenchRendererRef = useRef<SpriteRenderer | null>(null);
  const nailRendererRef = useRef<SpriteRenderer | null>(null);
  const flareRendererRef = useRef<SpriteRenderer | null>(null);
  const crateRendererRef = useRef<SpriteRenderer | null>(null);
  const coinRendererRef = useRef<SpriteRenderer | null>(null);
  const healthPackRendererRef = useRef<SpriteRenderer | null>(null);
  const checkpointRendererRef = useRef<SpriteRenderer | null>(null);
  const secretRelicRendererRef = useRef<SpriteRenderer | null>(null);
  const wardenMechRendererRef = useRef<SpriteRenderer | null>(null);
  const bossBandLeaderRendererRef = useRef<SpriteRenderer | null>(null);
  const waterWaveRendererRef = useRef<SpriteRenderer | null>(null);
  const fallingPipeRendererRef = useRef<SpriteRenderer | null>(null);
  const smokeBombRendererRef = useRef<SpriteRenderer | null>(null);
  if (!veerRendererRef.current) {
    veerRendererRef.current = new SpriteRenderer(VEER_SPRITE_CONFIGS);
  }
  if (!guardRendererRef.current) {
    guardRendererRef.current = new SpriteRenderer(GUARD_SPRITE_CONFIGS);
  }
  if (!shieldGuardRendererRef.current) {
    shieldGuardRendererRef.current = new SpriteRenderer(
      SHIELD_GUARD_SPRITE_CONFIGS,
    );
  }
  if (!scoutRendererRef.current) {
    scoutRendererRef.current = new SpriteRenderer(SCOUT_SPRITE_CONFIGS);
  }
  if (!enforcerRendererRef.current) {
    enforcerRendererRef.current = new SpriteRenderer(ENFORCER_SPRITE_CONFIGS);
  }
  if (!bandFighterRendererRef.current) {
    bandFighterRendererRef.current = new SpriteRenderer(
      BAND_FIGHTER_SPRITE_CONFIGS,
    );
  }
  if (!campfireRendererRef.current) {
    campfireRendererRef.current = new SpriteRenderer(CAMPFIRE_SPRITE_CONFIGS);
  }
  if (!pebbleRendererRef.current) {
    pebbleRendererRef.current = new SpriteRenderer(PEBBLE_SPRITE_CONFIGS);
  }
  if (!wrenchRendererRef.current) {
    wrenchRendererRef.current = new SpriteRenderer(WRENCH_SPRITE_CONFIGS);
  }
  if (!nailRendererRef.current) {
    nailRendererRef.current = new SpriteRenderer(NAIL_SPRITE_CONFIGS);
  }
  if (!flareRendererRef.current) {
    flareRendererRef.current = new SpriteRenderer(FLARE_SPRITE_CONFIGS);
  }
  if (!crateRendererRef.current) {
    crateRendererRef.current = new SpriteRenderer(CRATE_SPRITE_CONFIGS);
  }
  if (!coinRendererRef.current) {
    coinRendererRef.current = new SpriteRenderer(COIN_SPRITE_CONFIGS);
  }
  if (!healthPackRendererRef.current) {
    healthPackRendererRef.current = new SpriteRenderer(
      HEALTH_PACK_SPRITE_CONFIGS,
    );
  }
  if (!checkpointRendererRef.current) {
    checkpointRendererRef.current = new SpriteRenderer(
      CHECKPOINT_SPRITE_CONFIGS,
    );
  }
  if (!secretRelicRendererRef.current) {
    secretRelicRendererRef.current = new SpriteRenderer(
      SECRET_RELIC_SPRITE_CONFIGS,
    );
  }
  if (!wardenMechRendererRef.current) {
    wardenMechRendererRef.current = new SpriteRenderer(WARDEN_MECH_SPRITE_CONFIGS);
  }
  if (!bossBandLeaderRendererRef.current) {
    bossBandLeaderRendererRef.current = new SpriteRenderer(
      BOSS_BAND_LEADER_SPRITE_CONFIGS,
    );
  }
  if (!waterWaveRendererRef.current) {
    waterWaveRendererRef.current = new SpriteRenderer(WATER_WAVE_SPRITE_CONFIGS);
  }
  if (!fallingPipeRendererRef.current) {
    fallingPipeRendererRef.current = new SpriteRenderer(
      FALLING_PIPE_SPRITE_CONFIGS,
    );
  }
  if (!smokeBombRendererRef.current) {
    smokeBombRendererRef.current = new SpriteRenderer(SMOKE_BOMB_SPRITE_CONFIGS);
  }

  const getEnemyRenderer = (kind: EnemyKind): SpriteRenderer | null => {
    if (kind === 'shield_guard') return shieldGuardRendererRef.current;
    if (kind === 'slingshot_scout') return scoutRendererRef.current;
    if (kind === 'heavy_enforcer') return enforcerRendererRef.current;
    if (kind === 'band_fighter') return bandFighterRendererRef.current;
    return guardRendererRef.current;
  };

  // DOM ref for live touch ATK charge progress ring (zero React re-renders)
  const chargeRingRef = useRef<SVGCircleElement | null>(null);
  const chargeReadyDotRef = useRef<HTMLDivElement | null>(null);

  // DOM refs for silky 60fps boss health bar + delayed drain trail (zero re-renders)
  const bossHudWrapRef = useRef<HTMLDivElement | null>(null);
  const bossHudTitleRef = useRef<HTMLSpanElement | null>(null);
  const bossHudHpRef = useRef<HTMLSpanElement | null>(null);
  const bossHudFillRef = useRef<HTMLDivElement | null>(null);
  const bossHudTrailRef = useRef<HTMLDivElement | null>(null);
  const bossHudBadgeRef = useRef<HTMLSpanElement | null>(null);

  // Touch state
  const touchRef = useRef<TouchState>(createTouchState());
  const showTouchControls = useTouchMode(touchRef);

  // Do not remove: Playground save/resume
  const {initialLevel, initialScore, persistenceEnabled, autoStartPending} =
    usePlaygroundResume({
      isReady,
      assetsReady,
      onAutoStart: () => {
        if (gameStateRef.current.status === 'START') {
          initGame();
        }
      },
    });

  const startLevel = Math.min(Math.max(1, initialLevel), TOTAL_LEVELS);
  const startScore = initialScore;

  const levelStartScoreRef = useRef(startScore);
  const prevLevelRef = useRef(startLevel);
  const runWonRef = useRef(false);

  const [gameState, setGameState] = useState<GameState>({
    status: 'START',
    score: startScore,
    level: startLevel,
    timer: 0,
  });

  const [isGameMenuOpen, setIsGameMenuOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isLevelSelectOpen, setIsLevelSelectOpen] = useState(false);
  const [isChoiceOpen, setIsChoiceOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [lastEndingSeen, setLastEndingSeen] = useState<EndingId | null>(null);
  const [endingsSeen, setEndingsSeen] = useState<EndingId[]>(() =>
    loadEndingsSeen(),
  );
  const [activeCutsceneId, setActiveCutsceneId] = useState<CutsceneId | null>(
    null,
  );
  const [cutsceneBeatIndex, setCutsceneBeatIndex] = useState(0);
  const cutsceneAdvanceHandlerRef = useRef<(() => void) | null>(null);
  const [taraTip, setTaraTip] = useState<{
    text: string;
    expanded: boolean;
    token: number;
  }>({text: '', expanded: false, token: 0});
  const showTaraTip = useCallback((text: string) => {
    setTaraTip((prev) => ({text, expanded: true, token: prev.token + 1}));
  }, []);
  const showTaraTipRef = useRef(showTaraTip);
  showTaraTipRef.current = showTaraTip;
  const [unlockedLevel, setUnlockedLevel] = useState<number>(() =>
    loadUnlockedLevel(),
  );
  const [clearedLevels, setClearedLevels] = useState<number[]>(() =>
    loadClearedLevels(),
  );
  const [sfxMuted, setSfxMuted] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [assistOn, setAssistOn] = useState(false);
  const assistOnRef = useRef(assistOn);
  assistOnRef.current = assistOn;

  const pendingCarryoverRef = useRef<{
    levelIndex: number;
    loadout: EntryLoadoutSnapshot | null;
  } | null>(null);

  // Compact reactive HUD snapshot (updated only when discrete values change)
  const [hud, setHud] = useState({
    levelId: 1,
    hp: getConfig('playerMaxHealth'),
    maxHp: getConfig('playerMaxHealth'),
    coins: 0,
    wave: 1,
    score: startScore,
    elapsedSec: 0,
    bestScore: loadHighScore(),
    equippedWeapon: 'wrench' as WeaponId,
    ammo: createDefaultAmmo(),
    upgrades: createDefaultUpgrades(),
    claimedRelicsCount: loadClaimedRelics().length,
    bossStage: 0 as 0 | 1 | 2 | 3,
    boss2Defeated: false,
  });
  const hudRef = useRef(hud);

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;
  const isGameMenuOpenRef = useRef(isGameMenuOpen);
  isGameMenuOpenRef.current = isGameMenuOpen;
  const isHowToPlayOpenRef = useRef(isHowToPlayOpen);
  isHowToPlayOpenRef.current = isHowToPlayOpen;
  const isShopOpenRef = useRef(isShopOpen);
  isShopOpenRef.current = isShopOpen;
  const isLevelSelectOpenRef = useRef(isLevelSelectOpen);
  isLevelSelectOpenRef.current = isLevelSelectOpen;
  const isChoiceOpenRef = useRef(isChoiceOpen);
  isChoiceOpenRef.current = isChoiceOpen;
  const isCreditsOpenRef = useRef(isCreditsOpen);
  isCreditsOpenRef.current = isCreditsOpen;
  const activeCutsceneIdRef = useRef(activeCutsceneId);
  activeCutsceneIdRef.current = activeCutsceneId;
  const cutsceneBeatIndexRef = useRef(cutsceneBeatIndex);
  cutsceneBeatIndexRef.current = cutsceneBeatIndex;

  // Call useTouchReset AFTER useState declarations
  useTouchReset(
    touchRef,
    gameState.status,
    showTouchControls,
    isGameMenuOpen ||
      isShopOpen ||
      isLevelSelectOpen ||
      isChoiceOpen ||
      isCreditsOpen ||
      Boolean(activeCutsceneId),
  );

  useEffect(() => {
    gameAudio.setVolume(getConfig('defaultSfxVolume'));
  }, []);

  useEffect(() => {
    if (gameState.level !== prevLevelRef.current) {
      prevLevelRef.current = gameState.level;
      levelStartScoreRef.current = gameStateRef.current.score;
    }
  }, [gameState.level]);

  useEffect(() => {
    if (gameState.status === 'VICTORY') {
      runWonRef.current = true;
    }
  }, [gameState.status]);

  // Auto-collapse Tara's corner tip card to a compact clickable icon after ~6.5s
  useEffect(() => {
    if (!taraTip.expanded || !taraTip.text) return;
    const timer = window.setTimeout(() => {
      setTaraTip((prev) =>
        prev.token === taraTip.token ? {...prev, expanded: false} : prev,
      );
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [taraTip.expanded, taraTip.text, taraTip.token]);

  // Win/lose stingers tied to game status
  useEffect(() => {
    if (gameState.status === 'GAME_OVER') {
      gameAudio.playDefeatMotif();
    } else if (gameState.status === 'VICTORY') {
      gameAudio.playVictoryFanfare();
    }
  }, [gameState.status]);

  useEffect(() => {
    const canHandleBackKey =
      gameState.status !== 'START' || isGameMenuOpen || isHowToPlayOpen;
    (window as CustomWindow).canHandleBackKey = canHandleBackKey;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'PLAYGROUND_CAN_HANDLE_BACK_KEY',
          value: canHandleBackKey,
        },
        '*',
      );
    }
  }, [gameState.status, isGameMenuOpen, isHowToPlayOpen]);

  const inputRef = useInput(canvasRef, true, {
    width: canvasWidth,
    height: canvasHeight,
  });

  // High-frequency simulation state stored in ref (no 60 FPS re-renders)
  const worldRef = useRef<WorldSim>(
    createFreshWorld(canvasWidth, canvasHeight, 0, startLevel, startScore),
  );

  // Keyboard action latches & double-tap dash detection
  const kbRef = useRef({
    attackJustPressed: false,
    attackHeld: false,
    wasAttackHeld: false,
    suppressCharge: false,
    weaponJustPressed: false,
    weaponHeld: false,
    jumpJustPressed: false,
    dashJustPressed: false,
    dashDirReq: 0 as -1 | 0 | 1,
    jumpHeld: false,
    lastLeftTapAt: 0,
    lastRightTapAt: 0,
    leftHeld: false,
    rightHeld: false,
    upHeld: false,
    downHeld: false,
    smoothedMoveX: 0,
    lastStickDir: 0 as -1 | 0 | 1,
    lastStickFlickAt: 0,
    stickReturnedCenter: true,
    lastAttackTapCount: 0,
    lastJumpTapCount: 0,
    lastWeaponTapCount: 0,
  });

  const syncHudFromWorld = useCallback((w: WorldSim, force = false) => {
    const nextLevelId = w.levelIndex + 1;
    const nextHp = Math.max(0, Math.ceil(w.player.hp));
    const nextMaxHp = Math.max(1, Math.ceil(w.player.maxHp));
    const nextWave = Math.min(TOTAL_WAVES, w.waveIndex + 1);
    const prev = hudRef.current;
    const wholeSec = Math.floor(w.elapsedSec);
    const ammoChanged =
      prev.ammo.wrench !== w.ammo.wrench ||
      prev.ammo.nailGun !== w.ammo.nailGun ||
      prev.ammo.flare !== w.ammo.flare;
    const upgradesChanged =
      prev.upgrades.punchDmg !== w.upgrades.punchDmg ||
      prev.upgrades.maxHp !== w.upgrades.maxHp ||
      prev.upgrades.chargeSpeed !== w.upgrades.chargeSpeed ||
      prev.upgrades.weaponPower !== w.upgrades.weaponPower;
    const nextRelicsCount = w.claimedRelicIds.length;
    if (
      force ||
      prev.levelId !== nextLevelId ||
      prev.hp !== nextHp ||
      prev.maxHp !== nextMaxHp ||
      prev.coins !== w.coinsCollected ||
      prev.wave !== nextWave ||
      prev.score !== w.score ||
      prev.equippedWeapon !== w.equippedWeapon ||
      prev.claimedRelicsCount !== nextRelicsCount ||
      prev.bossStage !== w.bossStage ||
      prev.boss2Defeated !== w.boss2Defeated ||
      ammoChanged ||
      upgradesChanged ||
      Math.floor(prev.elapsedSec) !== wholeSec
    ) {
      const updated = {
        levelId: nextLevelId,
        hp: nextHp,
        maxHp: nextMaxHp,
        coins: w.coinsCollected,
        wave: nextWave,
        score: w.score,
        elapsedSec: w.elapsedSec,
        bestScore: Math.max(prev.bestScore, w.score),
        equippedWeapon: w.equippedWeapon,
        ammo: {...w.ammo},
        upgrades: {...w.upgrades},
        claimedRelicsCount: nextRelicsCount,
        bossStage: w.bossStage,
        boss2Defeated: w.boss2Defeated,
      };
      hudRef.current = updated;
      setHud(updated);
      if (updated.score > prev.bestScore) {
        saveHighScore(updated.score);
      }
    }
  }, []);

  const cycleEquippedWeapon = useCallback(() => {
    const w = worldRef.current;
    const idx = WEAPON_ORDER.indexOf(w.equippedWeapon);
    w.equippedWeapon = WEAPON_ORDER[(idx + 1) % WEAPON_ORDER.length];
    syncHudFromWorld(w, true);
    gameAudio.playCrispClick();
  }, [syncHudFromWorld]);

  const selectWeapon = useCallback(
    (id: WeaponId) => {
      const w = worldRef.current;
      if (w.equippedWeapon === id) return;
      w.equippedWeapon = id;
      syncHudFromWorld(w, true);
      gameAudio.playCrispClick();
    },
    [syncHudFromWorld],
  );

  // --- Core Game Logic ---
  const resetInputLatches = useCallback(() => {
    kbRef.current.attackJustPressed = false;
    kbRef.current.attackHeld = false;
    kbRef.current.wasAttackHeld = false;
    kbRef.current.suppressCharge = false;
    kbRef.current.weaponJustPressed = false;
    kbRef.current.weaponHeld = false;
    kbRef.current.jumpJustPressed = false;
    kbRef.current.dashJustPressed = false;
    kbRef.current.dashDirReq = 0;
    kbRef.current.smoothedMoveX = 0;
    kbRef.current.lastAttackTapCount = touchRef.current.taps.attack ?? 0;
    kbRef.current.lastJumpTapCount = touchRef.current.taps.jump ?? 0;
    kbRef.current.lastWeaponTapCount = touchRef.current.taps.weapon ?? 0;
    if (chargeRingRef.current) {
      chargeRingRef.current.style.strokeDashoffset = String(
        CHARGE_RING_CIRCUMFERENCE,
      );
      chargeRingRef.current.style.opacity = '0';
    }
    if (chargeReadyDotRef.current) {
      chargeReadyDotRef.current.style.opacity = '0';
    }
  }, []);

  const startLevelRun = useCallback(
    (
      levelIndex: number,
      waveNum: number,
      score: number,
      entryLoadout?: EntryLoadoutSnapshot | null,
    ) => {
      const safeLvIdx = clamp(levelIndex, 0, TOTAL_LEVELS - 1);
      const levelDef = LEVELS[safeLvIdx];
      const clampedWave = clamp(waveNum, 1, levelDef.waves.length);
      const finalScore = entryLoadout ? entryLoadout.score : score;
      levelStartScoreRef.current = finalScore;
      prevLevelRef.current = clampedWave;
      runWonRef.current = false;

      const fresh = createFreshWorld(
        canvasWidth,
        canvasHeight,
        safeLvIdx,
        clampedWave,
        finalScore,
        entryLoadout,
      );
      fresh.waveBannerText = `LV ${levelDef.id} · ${levelDef.name.toUpperCase()}`;
      fresh.waveBannerTimer = 1.8;
      worldRef.current = fresh;

      resetInputLatches();
      setActiveCutsceneId(null);
      setCutsceneBeatIndex(0);
      setIsLevelSelectOpen(false);
      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);
      setIsShopOpen(false);
      setIsChoiceOpen(false);
      setIsCreditsOpen(false);
      syncHudFromWorld(fresh, true);
      showTaraTip(levelDef.taraTipStart);
      setGameState((prev) => ({
        ...prev,
        status: 'PLAYING',
        level: safeLvIdx + 1,
        score: finalScore,
        timer: 0,
      }));

      if (sdk) {
        sdk.startGame();
      }
      gameAudio.playConfirmSelect();
    },
    [
      sdk,
      canvasWidth,
      canvasHeight,
      syncHudFromWorld,
      resetInputLatches,
      showTaraTip,
    ],
  );

  const startRun = useCallback(
    (level: number, score: number) => {
      startLevelRun(0, level, score, null);
    },
    [startLevelRun],
  );

  const launchLevelWithIntro = useCallback(
    (levelIndex: number, carryover?: EntryLoadoutSnapshot | null) => {
      const safeLvIdx = clamp(levelIndex, 0, TOTAL_LEVELS - 1);
      const levelDef = LEVELS[safeLvIdx];
      const nextLoadout =
        safeLvIdx === 0
          ? null
          : carryover ?? loadLevelEntryLoadout(safeLvIdx + 1);
      pendingCarryoverRef.current = {
        levelIndex: safeLvIdx,
        loadout: nextLoadout,
      };
      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);
      setIsShopOpen(false);
      setIsLevelSelectOpen(false);
      setIsChoiceOpen(false);
      setIsCreditsOpen(false);
      setCutsceneBeatIndex(0);
      setActiveCutsceneId(levelDef.introCutsceneId);
      resetInputLatches();
      gameAudio.playConfirmSelect();
    },
    [resetInputLatches],
  );

  const selectFinalEnding = useCallback(
    (ending: EndingId) => {
      gameAudio.playConfirmSelect();
      setLastEndingSeen(ending);
      setEndingsSeen((prev) => {
        const next = Array.from(new Set([...prev, ending]));
        saveEndingsSeen(next);
        return next;
      });
      setIsChoiceOpen(false);
      setIsCreditsOpen(false);
      setCutsceneBeatIndex(0);
      setActiveCutsceneId(ending === 'council' ? 'ending_council' : 'ending_flood');
    },
    [],
  );

  const openChoiceReplay = useCallback(() => {
    gameAudio.playCrispClick();
    setActiveCutsceneId(null);
    setCutsceneBeatIndex(0);
    setIsCreditsOpen(false);
    setIsChoiceOpen(true);
  }, []);

  const advanceToNextLevelOutro = useCallback(
    (clearedLevelId: number) => {
      const w = worldRef.current;
      w.waveBannerText = '';
      w.waveBannerTimer = 0;
      const nextLevelId = clearedLevelId + 1;
      const maxHp = getMaxHpForLevel(w.upgrades.maxHp, w.claimedRelicIds);
      const respiteHeal = getConfig('levelTransitionHeal');
      const carryover: EntryLoadoutSnapshot = {
        coins: w.coinsCollected,
        upgrades: {...w.upgrades},
        ammo: {...w.ammo},
        equippedWeapon: w.equippedWeapon,
        maxHp,
        hp: clamp(Math.ceil(w.player.hp) + respiteHeal, 1, maxHp),
        score: w.score,
      };
      pendingCarryoverRef.current = {
        levelIndex: nextLevelId - 1,
        loadout: carryover,
      };
      saveLevelEntryLoadout(nextLevelId, {...carryover, hp: maxHp});
      setUnlockedLevel((prev) => {
        const nextUnlock = Math.max(prev, Math.min(TOTAL_LEVELS, nextLevelId));
        saveUnlockedLevel(nextUnlock);
        return nextUnlock;
      });
      setClearedLevels((prev) => {
        const next = Array.from(new Set([...prev, clearedLevelId]));
        saveClearedLevels(next);
        return next;
      });
      const nextDef = LEVELS[nextLevelId - 1];
      setCutsceneBeatIndex(0);
      setActiveCutsceneId(nextDef.introCutsceneId);
      gameAudio.playConfirmSelect();
    },
    [],
  );

  const finishCutscene = useCallback(
    (id: CutsceneId) => {
      if (id === 'l1_intro') {
        pendingCarryoverRef.current = null;
        startLevelRun(0, 1, 0, null);
        return;
      }
      if (id === 'l1_outro') {
        advanceToNextLevelOutro(1);
        return;
      }
      if (id === 'l2_intro') {
        const pending = pendingCarryoverRef.current;
        const carry =
          pending && pending.levelIndex === 1
            ? pending.loadout
            : loadLevelEntryLoadout(2);
        pendingCarryoverRef.current = null;
        startLevelRun(1, 1, carry?.score ?? 0, carry);
        return;
      }
      if (id === 'l2_outro') {
        advanceToNextLevelOutro(2);
        return;
      }
      if (id === 'l3_intro') {
        const pending = pendingCarryoverRef.current;
        const carry =
          pending && pending.levelIndex === 2
            ? pending.loadout
            : loadLevelEntryLoadout(3);
        pendingCarryoverRef.current = null;
        startLevelRun(2, 1, carry?.score ?? 0, carry);
        return;
      }
      if (id === 'l3_outro') {
        advanceToNextLevelOutro(3);
        return;
      }
      if (id === 'l4_intro') {
        const pending = pendingCarryoverRef.current;
        const carry =
          pending && pending.levelIndex === 3
            ? pending.loadout
            : loadLevelEntryLoadout(4);
        pendingCarryoverRef.current = null;
        startLevelRun(3, 1, carry?.score ?? 0, carry);
        return;
      }
      if (id === 'l4_outro') {
        advanceToNextLevelOutro(4);
        return;
      }
      if (id === 'l5_intro') {
        const pending = pendingCarryoverRef.current;
        const carry =
          pending && pending.levelIndex === 4
            ? pending.loadout
            : loadLevelEntryLoadout(5);
        pendingCarryoverRef.current = null;
        startLevelRun(4, 1, carry?.score ?? 0, carry);
        return;
      }
      if (id === 'ending_council' || id === 'ending_flood') {
        const w = worldRef.current;
        w.waveBannerText = '';
        w.waveBannerTimer = 0;
        const finalScore = w.score;
        saveHighScore(Math.max(loadHighScore(), finalScore));
        setClearedLevels((prev) => {
          const next = Array.from(new Set([...prev, 1, 2, 3, 4, 5]));
          saveClearedLevels(next);
          return next;
        });
        setActiveCutsceneId(null);
        setCutsceneBeatIndex(0);
        setIsChoiceOpen(false);
        setIsCreditsOpen(true);
        syncHudFromWorld(w, true);
        runWonRef.current = true;
        setGameState((prev) => ({
          ...prev,
          status: 'VICTORY',
          score: finalScore,
          level: TOTAL_LEVELS,
          timer: w.elapsedSec,
        }));
      }
    },
    [advanceToNextLevelOutro, startLevelRun, syncHudFromWorld],
  );

  const advanceCutscene = useCallback(() => {
    const id = activeCutsceneIdRef.current;
    if (!id) return;
    const beats = CUTSCENES[id];
    const nextIdx = cutsceneBeatIndexRef.current + 1;
    gameAudio.playHoverMicroTone();
    if (nextIdx >= beats.length) {
      finishCutscene(id);
    } else {
      setCutsceneBeatIndex(nextIdx);
    }
  }, [finishCutscene]);

  const skipCutscene = useCallback(() => {
    const id = activeCutsceneIdRef.current;
    if (!id) return;
    gameAudio.playCrispClick();
    finishCutscene(id);
  }, [finishCutscene]);

  const retryFromWaveCheckpoint = useCallback(() => {
    const curW = worldRef.current;
    const cpSnap = curW.checkpointSnapshot;
    const waveSnap = curW.waveSnapshot;
    // Choose whichever snapshot is furthest along (checkpoint post vs active wave start)
    const useCheckpoint =
      Boolean(cpSnap) &&
      (!waveSnap ||
        (cpSnap!.checkpointX ?? 0) >= (waveSnap.checkpointX ?? 0) ||
        (cpSnap!.clearedWaves ?? 0) >= (waveSnap.clearedWaves ?? 0));
    const snap = useCheckpoint ? cpSnap : waveSnap;

    if (!snap) {
      startLevelRun(curW.levelIndex, 1, 0, null);
      return;
    }
    const lvIdx = clamp(snap.levelIndex, 0, TOTAL_LEVELS - 1);
    const levelDef = LEVELS[lvIdx];
    const claimedRelics = Array.from(
      new Set([...loadClaimedRelics(), ...(snap.claimedRelicIds ?? [])]),
    );
    const restoredUpgrades: UpgradesState = {...snap.upgrades};
    const restoredAmmo: AmmoState = {...snap.ammo};
    const maxHp = getMaxHpForLevel(restoredUpgrades.maxHp, claimedRelics);
    const clearedWaves = clamp(
      snap.clearedWaves ?? snap.waveIndex,
      0,
      levelDef.waves.length,
    );
    const spawnAtCheckpoint = useCheckpoint && snap.checkpointX !== undefined;

    const entrySnapshot = curW.levelEntryLoadout;
    const restoredWorld = createFreshWorld(
      canvasWidth,
      canvasHeight,
      lvIdx,
      Math.min(levelDef.waves.length, snap.waveIndex + 1),
      snap.score,
      entrySnapshot,
    );
    restoredWorld.claimedRelicIds = claimedRelics;
    restoredWorld.secretChamber = levelDef.buildSecretChamber(claimedRelics);
    restoredWorld.upgrades = restoredUpgrades;
    restoredWorld.ammo = restoredAmmo;
    restoredWorld.equippedWeapon = snap.equippedWeapon;
    restoredWorld.coinsCollected = snap.coins;
    restoredWorld.score = snap.score;
    restoredWorld.elapsedSec = snap.elapsedSec;
    restoredWorld.clearedWaves = clearedWaves;

    const brokenSet = new Set(snap.brokenCrateIds);
    restoredWorld.crates = levelDef.buildCrates().map((c) => ({
      ...c,
      broken: brokenSet.has(c.id),
    }));

    if (levelDef.isBossLevel) {
      const bossStage = snap.bossStage ?? (snap.boss1Defeated ? 2 : 1);
      const cpX =
        snap.checkpointX ?? (bossStage === 2 ? 2040 : 370);
      restoredWorld.bossStage = bossStage === 2 ? 2 : 1;
      restoredWorld.boss1Defeated = Boolean(snap.boss1Defeated || bossStage === 2);
      restoredWorld.boss2Defeated = false;
      restoredWorld.warden = null;
      restoredWorld.bandLeader = null;
      restoredWorld.waveActive = false;
      restoredWorld.waveLocked = false;
      restoredWorld.showGoArrow = true;
      restoredWorld.cameraMinX = 0;
      restoredWorld.cameraMaxX = levelDef.worldWidth;
      restoredWorld.cameraX = clamp(
        cpX - canvasWidth * 0.25,
        0,
        Math.max(0, levelDef.worldWidth - canvasWidth),
      );
      restoredWorld.player.x = cpX;
      restoredWorld.player.lastSafeGroundX = cpX;
      restoredWorld.player.y = groundY;
      restoredWorld.player.hp = maxHp;
      restoredWorld.player.maxHp = maxHp;
      restoredWorld.waveBannerText =
        bossStage === 2 ? 'CHECKPOINT: BOSS 2' : 'CHECKPOINT: BOSS 1';
      restoredWorld.waveBannerTimer = 1.5;
      for (const cp of restoredWorld.checkpoints) {
        if (cp.x <= cpX + 20) {
          cp.activated = true;
          cp.animState = {currentAction: 'other', currentFrame: 0, timer: 0};
        }
      }
      restoredWorld.checkpointSnapshot = {
        ...snap,
        bossStage,
        boss1Defeated: restoredWorld.boss1Defeated,
        upgrades: {...snap.upgrades},
        ammo: {...snap.ammo},
        brokenCrateIds: [...snap.brokenCrateIds],
        claimedRelicIds: [...claimedRelics],
      };
    } else if (spawnAtCheckpoint) {
      const cpX = snap.checkpointX!;
      const safeSpawnX = findNearestSafeGroundX(
        cpX,
        levelDef.waterGaps,
        40,
        levelDef.worldWidth - 40,
      );
      restoredWorld.waveIndex = clearedWaves;
      restoredWorld.waveActive = false;
      restoredWorld.waveLocked = false;
      restoredWorld.showGoArrow = true;
      restoredWorld.cameraMinX = 0;
      restoredWorld.cameraMaxX = levelDef.worldWidth;
      restoredWorld.cameraX = clamp(
        safeSpawnX - canvasWidth * 0.35,
        0,
        Math.max(0, levelDef.worldWidth - canvasWidth),
      );
      restoredWorld.player.x = safeSpawnX;
      restoredWorld.player.lastSafeGroundX = safeSpawnX;
      restoredWorld.player.y = groundY;
      restoredWorld.player.hp = maxHp;
      restoredWorld.player.maxHp = maxHp;
      restoredWorld.waveBannerText = 'CHECKPOINT!';
      restoredWorld.waveBannerTimer = 1.4;
      // Keep checkpoints up to cpX visibly lit
      for (const cp of restoredWorld.checkpoints) {
        if (cp.x <= cpX + 20) {
          cp.activated = true;
          cp.animState = {currentAction: 'other', currentFrame: 0, timer: 0};
        }
      }
      restoredWorld.checkpointSnapshot = {
        ...snap,
        upgrades: {...snap.upgrades},
        ammo: {...snap.ammo},
        brokenCrateIds: [...snap.brokenCrateIds],
        claimedRelicIds: [...claimedRelics],
      };
    } else {
      const waveDef = levelDef.waves[snap.waveIndex] ?? levelDef.waves[0];
      const arenaMinX = waveDef.arenaMinX;
      const arenaMaxX = waveDef.arenaMaxX;
      restoredWorld.waveIndex = snap.waveIndex;
      restoredWorld.waveActive = true;
      restoredWorld.waveLocked = true;
      restoredWorld.showGoArrow = false;
      restoredWorld.cameraX = clamp(
        arenaMinX,
        0,
        Math.max(0, levelDef.worldWidth - canvasWidth),
      );
      restoredWorld.cameraMinX = arenaMinX;
      restoredWorld.cameraMaxX = arenaMaxX;
      const safeSpawnX = findNearestSafeGroundX(
        arenaMinX + 180,
        levelDef.waterGaps,
        arenaMinX + 40,
        arenaMaxX - 40,
      );
      restoredWorld.player.x = safeSpawnX;
      restoredWorld.player.lastSafeGroundX = safeSpawnX;
      restoredWorld.player.y = groundY;
      restoredWorld.player.hp = maxHp;
      restoredWorld.player.maxHp = maxHp;
      restoredWorld.waveBannerText = `LV ${levelDef.id} · WAVE ${waveDef.id} / ${TOTAL_WAVES}`;
      restoredWorld.waveBannerTimer = 1.6;
      restoredWorld.pendingSpawns = waveDef.guards.map((g) => ({
        x: arenaMinX + g.offsetX,
        kind: g.kind ?? 'dam_guard',
        isCaptain: Boolean(g.isCaptain),
        delayLeft: g.delaySec ?? 0,
      }));
      if (cpSnap) {
        restoredWorld.checkpointSnapshot = {
          ...cpSnap,
          upgrades: {...cpSnap.upgrades},
          ammo: {...cpSnap.ammo},
          brokenCrateIds: [...cpSnap.brokenCrateIds],
          claimedRelicIds: [...claimedRelics],
        };
        for (const cp of restoredWorld.checkpoints) {
          if (cp.x <= (cpSnap.checkpointX ?? -1) + 20) {
            cp.activated = true;
            cp.animState = {currentAction: 'other', currentFrame: 0, timer: 0};
          }
        }
      }
    }

    restoredWorld.waveSnapshot = {
      ...snap,
      upgrades: {...snap.upgrades},
      ammo: {...snap.ammo},
      brokenCrateIds: [...snap.brokenCrateIds],
      claimedRelicIds: [...claimedRelics],
    };

    worldRef.current = restoredWorld;
    levelStartScoreRef.current = snap.score;
    prevLevelRef.current = lvIdx + 1;
    runWonRef.current = false;

    resetInputLatches();
    setActiveCutsceneId(null);
    setIsLevelSelectOpen(false);
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setIsShopOpen(false);
    setIsChoiceOpen(false);
    setIsCreditsOpen(false);
    syncHudFromWorld(restoredWorld, true);
    showTaraTip(
      levelDef.isBossLevel
        ? restoredWorld.boss1Defeated
          ? levelDef.taraTipHazard
          : levelDef.taraTipStart
        : snap.waveIndex >= 1
          ? levelDef.taraTipHazard
          : levelDef.taraTipStart,
    );
    setGameState((prev) => ({
      ...prev,
      status: 'PLAYING',
      level: lvIdx + 1,
      score: snap.score,
      timer: snap.elapsedSec,
    }));
    if (sdk) sdk.startGame();
    gameAudio.playConfirmSelect();
  }, [
    canvasWidth,
    canvasHeight,
    groundY,
    sdk,
    startLevelRun,
    syncHudFromWorld,
    resetInputLatches,
    showTaraTip,
  ]);

  const restartCurrentLevel = useCallback(() => {
    const lvIdx = worldRef.current.levelIndex;
    const entry =
      lvIdx === 0
        ? null
        : worldRef.current.levelEntryLoadout ??
          loadLevelEntryLoadout(lvIdx + 1);
    startLevelRun(lvIdx, 1, entry?.score ?? 0, entry);
  }, [startLevelRun]);

  const initGame = useCallback(() => {
    if (persistenceEnabled && !runWonRef.current && startLevel > 1) {
      startRun(gameStateRef.current.level, levelStartScoreRef.current);
    } else {
      launchLevelWithIntro(0, null);
    }
  }, [startRun, launchLevelWithIntro, persistenceEnabled, startLevel]);

  const resetGame = useCallback(() => {
    launchLevelWithIntro(0, null);
  }, [launchLevelWithIntro]);

  const openLevelSelect = useCallback(() => {
    gameAudio.playCrispClick();
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setIsLevelSelectOpen(true);
  }, []);

  const quitToMenu = useCallback(() => {
    setActiveCutsceneId(null);
    setCutsceneBeatIndex(0);
    setIsLevelSelectOpen(false);
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setIsShopOpen(false);
    setIsChoiceOpen(false);
    setIsCreditsOpen(false);
    const preview = createFreshWorld(canvasWidth, canvasHeight, 0, 1, 0);
    worldRef.current = preview;
    syncHudFromWorld(preview, true);
    setGameState((prev) => ({
      ...prev,
      status: 'START',
      level: 1,
      score: 0,
      timer: 0,
    }));
    gameAudio.playCrispClick();
  }, [canvasWidth, canvasHeight, syncHudFromWorld]);

  // --- Between-Wave Shop Purchase Handlers ---
  const buyHealthRepair = useCallback(() => {
    const w = worldRef.current;
    if (w.player.hp >= w.player.maxHp) {
      gameAudio.playErrorBuzz();
      return;
    }
    if (w.coinsCollected < HEALTH_REPAIR_COST) {
      gameAudio.playErrorBuzz();
      return;
    }
    w.coinsCollected -= HEALTH_REPAIR_COST;
    w.player.hp = Math.min(w.player.maxHp, w.player.hp + HEALTH_REPAIR_AMOUNT);
    syncHudFromWorld(w, true);
    gameAudio.playCoinPickup();
  }, [syncHudFromWorld]);

  const buyAmmoBundle = useCallback(
    (weaponId: WeaponId) => {
      const w = worldRef.current;
      const meta = WEAPON_META[weaponId];
      const maxCap = getWeaponMaxAmmo(weaponId, w.upgrades.weaponPower);
      if (w.ammo[weaponId] >= maxCap) {
        gameAudio.playErrorBuzz();
        return;
      }
      if (w.coinsCollected < meta.bundlePrice) {
        gameAudio.playErrorBuzz();
        return;
      }
      const prevEquippedEmpty = w.ammo[w.equippedWeapon] <= 0;
      w.coinsCollected -= meta.bundlePrice;
      w.ammo[weaponId] = Math.min(maxCap, w.ammo[weaponId] + meta.pickupAmount);
      if (prevEquippedEmpty) {
        w.equippedWeapon = weaponId;
      }
      syncHudFromWorld(w, true);
      gameAudio.playCoinPickup();
    },
    [syncHudFromWorld],
  );

  const buyUpgrade = useCallback(
    (id: UpgradeId) => {
      const w = worldRef.current;
      const def = UPGRADE_DEFS.find((d) => d.id === id);
      if (!def) return;
      const curLv = w.upgrades[id];
      if (curLv >= 3) {
        gameAudio.playErrorBuzz();
        return;
      }
      const price = def.prices[curLv];
      if (w.coinsCollected < price) {
        gameAudio.playErrorBuzz();
        return;
      }
      w.coinsCollected -= price;
      const nextLv = curLv + 1;
      w.upgrades[id] = nextLv;

      if (id === 'maxHp') {
        const prevMax = w.player.maxHp;
        const nextMax = getMaxHpForLevel(nextLv, w.claimedRelicIds);
        const delta = Math.max(0, nextMax - prevMax);
        w.player.maxHp = nextMax;
        w.player.hp = Math.min(nextMax, w.player.hp + delta);
      } else if (id === 'weaponPower') {
        // Top off the added ammo capacity delta for all 3 weapons!
        for (const wid of WEAPON_ORDER) {
          const oldCap = getWeaponMaxAmmo(wid, curLv);
          const newCap = getWeaponMaxAmmo(wid, nextLv);
          const bonusDelta = Math.max(0, newCap - oldCap);
          w.ammo[wid] = Math.min(newCap, w.ammo[wid] + bonusDelta);
        }
      }
      syncHudFromWorld(w, true);
      gameAudio.playPowerupChime();
    },
    [syncHudFromWorld],
  );

  const closeShopAndContinue = useCallback(() => {
    setIsShopOpen(false);
    const w = worldRef.current;
    w.waveBannerText = 'GO ▸';
    w.waveBannerTimer = 1.4;
    w.showGoArrow = true;
    kbRef.current.lastAttackTapCount = touchRef.current.taps.attack ?? 0;
    kbRef.current.lastJumpTapCount = touchRef.current.taps.jump ?? 0;
    kbRef.current.lastWeaponTapCount = touchRef.current.taps.weapon ?? 0;
    syncHudFromWorld(w, true);
    gameAudio.playConfirmSelect();
  }, [syncHudFromWorld]);

  // --- PLAYGROUND SDK SCORE & LIFECYCLE REPORTING ---
  usePlaygroundGameLifecycle(gameState, sdk);

  // Auto-start when ?autoplay is in the URL
  const hasAutoplayed = useRef(false);
  useEffect(() => {
    if (
      !hasAutoplayed.current &&
      assetsReady &&
      new URLSearchParams(window.location.search).has('autoplay')
    ) {
      hasAutoplayed.current = true;
      startLevelRun(0, 1, 0, null);
    }
  }, [startLevelRun, assetsReady]);

  // Dedicated keydown / keyup listener for cutscenes, combat, jump, dash & pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const code = e.code;
      const key = e.key.toLowerCase();

      if (activeCutsceneIdRef.current !== null) {
        if (!e.repeat && code === 'Escape') {
          e.preventDefault();
          skipCutscene();
          return;
        }
        if (
          !e.repeat &&
          (code === 'KeyJ' ||
            key === 'j' ||
            code === 'Enter' ||
            code === 'Space')
        ) {
          e.preventDefault();
          if (cutsceneAdvanceHandlerRef.current) {
            cutsceneAdvanceHandlerRef.current();
          } else {
            advanceCutscene();
          }
          return;
        }
        return;
      }

      if (isLevelSelectOpenRef.current) {
        if (!e.repeat && code === 'Escape') {
          e.preventDefault();
          lastCancelRef.current = true;
          setIsLevelSelectOpen(false);
          gameAudio.playCrispClick();
        }
        return;
      }

      if (!e.repeat && (code === 'KeyP' || key === 'p' || code === 'Escape')) {
        const status = gameStateRef.current.status;
        if (isHowToPlayOpenRef.current) {
          e.preventDefault();
          lastCancelRef.current = true;
          setIsHowToPlayOpen(false);
          gameAudio.playCrispClick();
          return;
        }
        if (status === 'PLAYING') {
          e.preventDefault();
          lastCancelRef.current = true;
          setIsGameMenuOpen((prev) => {
            gameAudio.playCrispClick();
            return !prev;
          });
          return;
        }
        if (status === 'START' && code === 'Escape') {
          lastCancelRef.current = true;
          exitChat({}).catch(() => {});
          return;
        }
        if (
          (status === 'GAME_OVER' || status === 'VICTORY') &&
          code === 'Escape'
        ) {
          lastCancelRef.current = true;
          quitToMenu();
          return;
        }
      }

      if (
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current ||
        isShopOpenRef.current ||
        isChoiceOpenRef.current ||
        isCreditsOpenRef.current
      ) {
        return;
      }

      const kb = kbRef.current;
      const now = performance.now();
      const doubleTapMs = getConfig('doubleTapWindowSec') * 1000;

      if (code === 'ArrowLeft' || code === 'KeyA' || key === 'a') {
        if (!e.repeat) {
          if (now - kb.lastLeftTapAt < doubleTapMs) {
            kb.dashJustPressed = true;
            kb.dashDirReq = -1;
            kb.lastLeftTapAt = 0;
          } else {
            kb.lastLeftTapAt = now;
          }
        }
        kb.leftHeld = true;
      } else if (code === 'ArrowRight' || code === 'KeyD' || key === 'd') {
        if (!e.repeat) {
          if (now - kb.lastRightTapAt < doubleTapMs) {
            kb.dashJustPressed = true;
            kb.dashDirReq = 1;
            kb.lastRightTapAt = 0;
          } else {
            kb.lastRightTapAt = now;
          }
        }
        kb.rightHeld = true;
      } else if (code === 'ArrowDown' || code === 'KeyS' || key === 's') {
        kb.downHeld = true;
      } else if (code === 'ArrowUp' || code === 'KeyW' || key === 'w') {
        e.preventDefault();
        kb.upHeld = true;
        if (!e.repeat && !worldRef.current.player.nearClimbable && worldRef.current.player.climbingState === 'none') {
          kb.jumpJustPressed = true;
          kb.jumpHeld = true;
        }
      }

      if (!e.repeat && code === 'Space') {
        e.preventDefault();
        kb.jumpJustPressed = true;
        kb.jumpHeld = true;
      }

      if (
        code === 'KeyJ' ||
        key === 'j' ||
        code === 'KeyZ' ||
        key === 'z' ||
        code === 'KeyX' ||
        key === 'x'
      ) {
        e.preventDefault();
        if (!e.repeat) {
          kb.attackJustPressed = true;
        }
        kb.attackHeld = true;
      }

      if (code === 'KeyK' || key === 'k') {
        e.preventDefault();
        if (!e.repeat) {
          kb.weaponJustPressed = true;
        }
        kb.weaponHeld = true;
      }

      if (!e.repeat && (code === 'KeyQ' || key === 'q' || code === 'Tab')) {
        e.preventDefault();
        cycleEquippedWeapon();
      } else if (!e.repeat && code === 'Digit1') {
        selectWeapon('wrench');
      } else if (!e.repeat && code === 'Digit2') {
        selectWeapon('nailGun');
      } else if (!e.repeat && code === 'Digit3') {
        selectWeapon('flare');
      }

      if (!e.repeat && (code === 'ShiftLeft' || code === 'ShiftRight')) {
        kb.dashJustPressed = true;
        kb.dashDirReq = 0;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      const key = e.key.toLowerCase();
      const kb = kbRef.current;
      if (code === 'ArrowLeft' || code === 'KeyA' || key === 'a') {
        kb.leftHeld = false;
      } else if (code === 'ArrowRight' || code === 'KeyD' || key === 'd') {
        kb.rightHeld = false;
      } else if (code === 'ArrowDown' || code === 'KeyS' || key === 's') {
        kb.downHeld = false;
      } else if (code === 'ArrowUp' || code === 'KeyW' || key === 'w') {
        kb.upHeld = false;
        kb.jumpHeld = false;
      } else if (code === 'Space') {
        kb.jumpHeld = false;
      } else if (
        code === 'KeyJ' ||
        key === 'j' ||
        code === 'KeyZ' ||
        key === 'z' ||
        code === 'KeyX' ||
        key === 'x'
      ) {
        kb.attackHeld = false;
      } else if (code === 'KeyK' || key === 'k') {
        kb.weaponHeld = false;
      }
    };

    const onBlur = () => {
      const kb = kbRef.current;
      kb.leftHeld = false;
      kb.rightHeld = false;
      kb.upHeld = false;
      kb.downHeld = false;
      kb.jumpHeld = false;
      kb.attackHeld = false;
      kb.wasAttackHeld = false;
      kb.suppressCharge = false;
      kb.weaponHeld = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [
    exitChat,
    quitToMenu,
    cycleEquippedWeapon,
    selectWeapon,
    advanceCutscene,
    skipCutscene,
  ]);

  // --- Helper spawners (pure functions mutating passed WorldSim) ---
  const spawnParticles = (
    w: WorldSim,
    x: number,
    y: number,
    count: number,
    opts: {
      colors: string[];
      speedMin: number;
      speedMax: number;
      sizeMin: number;
      sizeMax: number;
      gravity: number;
      ttlMin: number;
      ttlMax: number;
      shape?: 'rect' | 'circle' | 'spark';
      angleCenter?: number;
      spread?: number;
    },
  ) => {
    const center = opts.angleCenter ?? -Math.PI / 2;
    const spread = opts.spread ?? Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const ang = center + (Math.random() - 0.5) * spread;
      const spd =
        opts.speedMin + Math.random() * (opts.speedMax - opts.speedMin);
      const ttl = opts.ttlMin + Math.random() * (opts.ttlMax - opts.ttlMin);
      const color = opts.colors[i % opts.colors.length];
      w.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: opts.sizeMin + Math.random() * (opts.sizeMax - opts.sizeMin),
        color,
        alpha: 1,
        ttl,
        maxTtl: ttl,
        gravity: opts.gravity,
        shape: opts.shape ?? 'rect',
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 12,
      });
    }
  };

  const spawnFloatingText = (
    w: WorldSim,
    x: number,
    y: number,
    text: string,
    color: string,
    scale = 1,
    stroke = THEME.colors.inkDark,
  ) => {
    w.floatingTexts.push({
      x,
      y,
      vy: -78,
      text,
      color,
      stroke,
      scale,
      ttl: 0.72,
      maxTtl: 0.72,
    });
  };

  const spawnCoins = (w: WorldSim, x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const fan = count > 1 ? i / (count - 1) - 0.5 : 0;
      w.coins.push({
        id: `coin_${w.coinIdCounter++}`,
        x: x + (Math.random() - 0.5) * 18,
        y: y - 24,
        vx: fan * 220 + (Math.random() - 0.5) * 80,
        vy: -320 - Math.random() * 140,
        grounded: false,
        age: 0,
        collected: false,
        animState: {
          currentAction: (w.coinIdCounter + i) % 2 === 0 ? 'idle' : 'other',
          currentFrame: (i * 4) % 16,
          timer: 0,
        },
      });
    }
  };

  const spawnWeaponPickup = (
    w: WorldSim,
    x: number,
    y: number,
    weaponId: WeaponId,
  ) => {
    const meta = WEAPON_META[weaponId];
    w.weaponPickups.push({
      id: `pickup_${w.pickupIdCounter++}`,
      weaponId,
      amount: meta.pickupAmount,
      x,
      y: y - 26,
      vx: (Math.random() - 0.5) * 90,
      vy: -380,
      grounded: false,
      age: 0,
      collected: false,
    });
  };

  const spawnHealthPack = (w: WorldSim, x: number, y: number) => {
    w.healthPacks.push({
      id: `hp_${w.healthPackIdCounter++}`,
      healAmount: getConfig('healthPackHealAmount'),
      x,
      y: y - 26,
      vx: (Math.random() - 0.5) * 90,
      vy: -370,
      grounded: false,
      age: 0,
      collected: false,
      animState: {
        currentAction: 'other',
        currentFrame: (w.healthPackIdCounter * 3) % 16,
        timer: 0,
      },
    });
  };

  const detonateFlare = (w: WorldSim, fx: number, fy: number, dmg: number) => {
    const radius = getConfig('flareSplashRadius');
    spawnShockwave(w, fx, fy, radius, radius * 0.42, '#f97316', 0.36, 9);
    spawnShockwave(w, fx, fy, radius * 0.72, radius * 0.28, '#ffd166', 0.28, 6);
    spawnParticles(w, fx, fy, 26, {
      colors: ['#ffffff', '#ffd166', '#f97316', '#ef4444', '#6b3a1d'],
      speedMin: 120,
      speedMax: 420,
      sizeMin: 5,
      sizeMax: 13,
      gravity: 340,
      ttlMin: 0.22,
      ttlMax: 0.58,
      shape: 'circle',
    });
    spawnParticles(w, fx, fy, 14, {
      colors: ['#fff7e0', '#ffd166', '#f97316'],
      speedMin: 180,
      speedMax: 440,
      sizeMin: 4,
      sizeMax: 9,
      gravity: 160,
      ttlMin: 0.16,
      ttlMax: 0.34,
      shape: 'spark',
    });
    w.hitStopTimer = 0.085;
    addShake(w, 12, 0.26);
    gameAudio.playChiptuneExplosion();

    // Hit EVERY enemy inside splash radius — breaks shields AND super armor!
    for (const g of w.guards) {
      if (g.state === 'death' || g.state === 'grabbed') continue;
      const gx = g.x;
      const gy = g.y - g.hitboxH * 0.5;
      const dist = Math.hypot(gx - fx, gy - fy);
      if (dist <= radius + g.hitboxW * 0.45) {
        const knockDir: 1 | -1 = gx >= fx ? 1 : -1;
        const brokeShield = g.kind === 'shield_guard' && g.shieldIntact;
        if (brokeShield) {
          g.shieldIntact = false;
          spawnParticles(w, g.x - knockDir * 16, g.y - 68, 18, {
            colors: ['#cbd5e1', '#94a3b8', '#ffd166', '#ffffff'],
            speedMin: 160,
            speedMax: 390,
            sizeMin: 5,
            sizeMax: 10,
            gravity: 680,
            ttlMin: 0.28,
            ttlMax: 0.6,
            shape: 'rect',
          });
          spawnFloatingText(
            w,
            g.x,
            g.y - g.hitboxH - 34,
            'SHIELD BREAK!',
            '#ffd166',
            1.35,
          );
          gameAudio.playSwordClash();
        }
        g.hp -= dmg;
        g.hitFlashTimer = 0.16;
        g.armorHitFlashTimer = 0; // Breaks super armor!
        g.hasHitPlayer = false;
        g.vx = knockDir * (g.kind === 'heavy_enforcer' ? 190 : 340);
        g.vy = g.kind === 'heavy_enforcer' ? -150 : -260;
        g.stunBuildup += 55;
        w.comboCount += 1;
        w.comboDisplayTimer = 2.0;
        spawnFloatingText(
          w,
          g.x + (Math.random() - 0.5) * 16,
          g.y - g.hitboxH - 8,
          `${dmg}!`,
          '#f97316',
          1.35,
        );
        if (g.hp <= 0) {
          defeatEnemy(w, g);
        } else if (brokeShield) {
          enterEnemyStun(w, g, 'STUN!');
        } else {
          g.state = 'hurt';
          g.stateTimer = 0.48;
          g.stateDuration = 0.48;
          setGuardAnim(g, 'hurt', true);
        }
      }
    }

    // Damage crates inside splash radius
    for (const c of w.crates) {
      if (c.broken) continue;
      const dist = Math.hypot(c.x - fx, c.y - c.size * 0.5 - fy);
      if (dist <= radius + c.size * 0.5) {
        c.hitsRemaining -= 2;
        if (c.hitsRemaining <= 0) {
          breakCrate(w, c);
        } else {
          c.hitFlashTimer = 0.12;
          c.shakeTimer = 0.2;
        }
      }
    }

    // Damage Boss 1 (Water Warden) inside flare splash radius
    if (w.warden && w.warden.active && !w.warden.defeated) {
      const wd = w.warden;
      if (Math.hypot(wd.x - fx, wd.y - wd.hitboxH * 0.5 - fy) <= radius + 68) {
        applyDamageToWarden(w, dmg, true);
      }
    }
    // Damage Boss 2 (Band Leader) inside flare splash radius
    if (w.bandLeader && w.bandLeader.active && !w.bandLeader.defeated) {
      const bl = w.bandLeader;
      if (Math.hypot(bl.x - fx, bl.y - bl.hitboxH * 0.5 - fy) <= radius + 44) {
        const kDir: 1 | -1 = bl.x >= fx ? 1 : -1;
        applyDamageToBandLeader(w, dmg, kDir, true);
      }
    }
  };

  const breakCrate = (w: WorldSim, c: CrateSim) => {
    if (c.broken) return;
    c.broken = true;
    addShake(w, 6, 0.14);
    spawnParticles(w, c.x, c.y - c.size * 0.5, 16, {
      colors: ['#c87d44', '#8f5228', '#522c14', '#ffd166'],
      speedMin: 120,
      speedMax: 340,
      sizeMin: 6,
      sizeMax: 14,
      gravity: 880,
      ttlMin: 0.35,
      ttlMax: 0.72,
      shape: 'rect',
      angleCenter: -Math.PI / 2,
      spread: 2.3,
    });
    spawnCoins(w, c.x, c.y - 26, c.coinsToDrop);
    // Roll for bonus Health Pack (+20 HP) vs Weapon Ammo pickup
    const hpRatio = w.player.hp / Math.max(1, w.player.maxHp);
    const healthDropChance =
      hpRatio < 0.75
        ? getConfig('healthPackDropChanceLowHp')
        : getConfig('healthPackDropChanceHealthy');
    if (Math.random() < healthDropChance) {
      spawnHealthPack(w, c.x, c.y - 26);
    } else {
      const dropWeapon: WeaponId =
        c.weaponDrop ??
        (() => {
          const r = Math.random();
          return r < 0.4 ? 'wrench' : r < 0.78 ? 'nailGun' : 'flare';
        })();
      spawnWeaponPickup(w, c.x, c.y - 26, dropWeapon);
    }
    spawnFloatingText(w, c.x, c.y - c.size - 8, 'SMASH!', '#ffd166', 1.05);
    gameAudio.playChiptuneExplosion();
  };

  const fireEquippedWeapon = (w: WorldSim) => {
    const p = w.player;
    const wId = w.equippedWeapon;
    if (w.weaponCooldownTimer > 0) return;

    if (w.ammo[wId] <= 0) {
      w.weaponCooldownTimer = 0.22;
      spawnFloatingText(w, p.x, p.y - 128, 'NO AMMO!', '#fca5a5', 1.0);
      gameAudio.playErrorBuzz();
      return;
    }

    const dir: 1 | -1 = p.facing === 'right' ? 1 : -1;
    const dmgMult = getWeaponDamageMultiplier(
      w.upgrades.weaponPower,
      w.claimedRelicIds,
    );
    w.ammo[wId] -= 1;

    const spawnX = p.x + dir * 32;
    const spawnY = p.y - 68;

    if (wId === 'wrench') {
      const spd = getConfig('wrenchSpeed');
      w.weaponCooldownTimer = getConfig('wrenchCooldown');
      w.playerProjectiles.push({
        id: `wp_${w.projectileIdCounter++}`,
        weaponId: 'wrench',
        x: spawnX,
        y: spawnY,
        vx: dir * spd,
        vy: 0,
        originX: spawnX,
        dir,
        radius: 22,
        dmg: Math.round(getConfig('wrenchBaseDamage') * dmgMult),
        returning: false,
        hitNothing: true,
        spinAngle: 0,
        ttl: 3.2,
        animState: {currentAction: 'other', currentFrame: 0, timer: 0},
      });
      setPlayerAnim(p, 'attack', true);
      gameAudio.playTone({
        type: 'triangle',
        freq: 420,
        freqTo: 220,
        dur: 0.12,
        gain: 0.12,
      });
    } else if (wId === 'nailGun') {
      const spd = getConfig('nailSpeed');
      w.weaponCooldownTimer = getConfig('nailCooldown');
      w.playerProjectiles.push({
        id: `wp_${w.projectileIdCounter++}`,
        weaponId: 'nailGun',
        x: spawnX,
        y: spawnY + (Math.random() - 0.5) * 6,
        vx: dir * spd,
        vy: 0,
        originX: spawnX,
        dir,
        radius: 14,
        dmg: Math.round(getConfig('nailBaseDamage') * dmgMult),
        returning: false,
        hitNothing: true,
        spinAngle: 0,
        ttl: 1.8,
        animState: {currentAction: 'other', currentFrame: 0, timer: 0},
      });
      spawnParticles(w, spawnX + dir * 8, spawnY, 4, {
        colors: ['#ffd166', '#ffffff'],
        speedMin: 80,
        speedMax: 180,
        sizeMin: 3,
        sizeMax: 5,
        gravity: 100,
        ttlMin: 0.08,
        ttlMax: 0.16,
        angleCenter: dir === 1 ? 0 : Math.PI,
        spread: 0.6,
        shape: 'spark',
      });
      gameAudio.playGunshotBlast();
    } else if (wId === 'flare') {
      const spd = getConfig('flareSpeed');
      w.weaponCooldownTimer = getConfig('flareCooldown');
      w.playerProjectiles.push({
        id: `wp_${w.projectileIdCounter++}`,
        weaponId: 'flare',
        x: spawnX,
        y: spawnY,
        vx: dir * spd,
        vy: 0,
        originX: spawnX,
        dir,
        radius: 18,
        dmg: Math.round(getConfig('flareBaseDamage') * dmgMult),
        returning: false,
        hitNothing: true,
        spinAngle: 0,
        ttl: 2.6,
        animState: {currentAction: 'other', currentFrame: 0, timer: 0},
      });
      p.vx -= dir * 110; // Satisfying flare launcher recoil!
      addShake(w, 4, 0.08);
      spawnParticles(w, spawnX + dir * 8, spawnY, 8, {
        colors: ['#f97316', '#ffd166', '#fff7e0'],
        speedMin: 90,
        speedMax: 220,
        sizeMin: 4,
        sizeMax: 8,
        gravity: -30,
        ttlMin: 0.15,
        ttlMax: 0.3,
        angleCenter: dir === 1 ? 0 : Math.PI,
        spread: 0.9,
        shape: 'circle',
      });
      gameAudio.playShieldBlock();
    }
    syncHudFromWorld(w, true);
  };

  const addShake = (w: WorldSim, intensity: number, duration: number) => {
    w.shakeIntensity = Math.max(w.shakeIntensity, intensity);
    w.shakeTimer = Math.max(w.shakeTimer, duration);
  };

  const setPlayerAnim = (p: PlayerSim, action: string, reset = false) => {
    if (p.animState.currentAction !== action || reset) {
      p.animState = {currentAction: action, currentFrame: 0, timer: 0};
    }
  };

  const setGuardAnim = (g: GuardSim, action: string, reset = false) => {
    if (g.animState.currentAction !== action || reset) {
      g.animState = {currentAction: action, currentFrame: 0, timer: 0};
    }
  };

  const spawnShockwave = (
    w: WorldSim,
    x: number,
    y: number,
    maxRadiusX: number,
    radiusY: number,
    color: string,
    dur = 0.38,
    lineWidth = 6,
    pixelStyle = false,
  ) => {
    w.shockwaves.push({
      x,
      y,
      radiusX: pixelStyle ? 10 : 16,
      maxRadiusX,
      radiusY,
      ttl: dur,
      maxTtl: dur,
      color,
      lineWidth,
      pixelStyle,
    });
  };

  const spawnPebble = (
    w: WorldSim,
    x: number,
    y: number,
    dir: 1 | -1,
  ) => {
    const speed = getConfig('scoutPebbleSpeed');
    const size = getConfig('scoutPebbleSize');
    w.projectiles.push({
      id: `pebble_${w.projectileIdCounter++}`,
      x,
      y,
      vx: dir * speed,
      vy: 0,
      radius: size * 0.46,
      dmg: getConfig('scoutPebbleDamage'),
      ttl: 3.8,
      animState: {currentAction: 'other', currentFrame: 0, timer: 0},
    });
  };

  // --- Level 5 Boss Damage Helpers (Armor vs Exposed Core + Fair Interruption) ---
  const applyDamageToWarden = (w: WorldSim, rawDmg: number, heavy = false) => {
    const wd = w.warden;
    if (!wd || !wd.active || wd.defeated || wd.state === 'death') return;
    const isExposed = wd.state === 'exposed' || wd.state === 'hurt';
    const finalDmg = isExposed
      ? Math.max(4, Math.round(rawDmg * 1.5))
      : Math.max(3, Math.round(rawDmg * 0.4));

    wd.hp = Math.max(0, wd.hp - finalDmg);
    wd.hitFlashTimer = isExposed ? 0.14 : 0.08;
    if (!isExposed) {
      wd.armorClinkTimer = 0.16;
    }
    w.comboCount += 1;
    w.comboDisplayTimer = 2.1;
    w.hitStopTimer = isExposed ? (heavy ? 0.085 : 0.06) : 0.03;
    addShake(w, isExposed ? (heavy ? 9 : 5.5) : 2.5, isExposed ? 0.15 : 0.07);

    spawnParticles(
      w,
      wd.x + (Math.random() - 0.5) * 44,
      wd.y - (isExposed ? 94 : 112) + (Math.random() - 0.5) * 24,
      isExposed ? 14 : 6,
      {
        colors: isExposed
          ? ['#ffffff', '#ffd166', '#5eead4', '#f97316']
          : ['#cbd5e1', '#94a3b8', '#e2e8f0'],
        speedMin: isExposed ? 130 : 90,
        speedMax: isExposed ? 340 : 210,
        sizeMin: isExposed ? 4 : 3,
        sizeMax: isExposed ? 9 : 6,
        gravity: 340,
        ttlMin: 0.16,
        ttlMax: 0.34,
        shape: 'spark',
      },
    );
    spawnFloatingText(
      w,
      wd.x + (Math.random() - 0.5) * 32,
      wd.y - wd.hitboxH - (isExposed ? 16 : 6),
      isExposed ? `${finalDmg}!` : `ARMOR ${finalDmg}`,
      isExposed ? '#ffd166' : '#cbd5e1',
      isExposed ? (heavy ? 1.42 : 1.24) : 0.88,
    );
    if (isExposed) {
      gameAudio.playMeleePunch();
      gameAudio.playShieldBlock();
    } else {
      gameAudio.playSwordClash();
    }

    // Phase 2 transition at <= 50% HP!
    if (!wd.phase2Triggered && wd.hp > 0 && wd.hp <= wd.maxHp * 0.5) {
      wd.phase2Triggered = true;
      wd.phase = 2;
      addShake(w, 12, 0.32);
      spawnParticles(w, wd.x, wd.y - 104, 24, {
        colors: ['#ffffff', '#67e8f9', '#ffd166', '#ef4444'],
        speedMin: 120,
        speedMax: 360,
        sizeMin: 5,
        sizeMax: 12,
        gravity: 160,
        ttlMin: 0.3,
        ttlMax: 0.68,
        shape: 'circle',
      });
      spawnFloatingText(w, wd.x, wd.y - wd.hitboxH - 42, 'OVERDRIVE!', '#ffd166', 1.48);
      gameAudio.playBossPhaseHorn();
      // Drop +20 HP Health Pack & random Weapon Ammo on safe arena floor!
      const dropX = wd.x > (B1_ARENA_MIN_X + B1_ARENA_MAX_X) / 2 ? 780 : 1340;
      spawnHealthPack(w, dropX, groundY - 44);
      const randW = WEAPON_ORDER[Math.floor(Math.random() * WEAPON_ORDER.length)];
      spawnWeaponPickup(w, dropX + 70, groundY - 44, randW);
    }

    // Defeat check
    if (wd.hp <= 0) {
      wd.state = 'death';
      wd.deathTimer = 1.65;
      wd.explosionTick = 0;
      wd.vx = 0;
      wd.animState = {currentAction: 'death', currentFrame: 0, timer: 0};
      w.waterWaves = [];
      w.fallingPipes = [];
      w.score += 1800;
      spawnFloatingText(w, wd.x, wd.y - wd.hitboxH - 44, '+1800', '#5eead4', 1.5);
      addShake(w, 14, 0.45);
      gameAudio.playChiptuneExplosion();
      gameAudio.playBossPhaseHorn();
    }
  };

  const applyDamageToBandLeader = (
    w: WorldSim,
    rawDmg: number,
    knockDir: 1 | -1,
    canStagger = false,
  ) => {
    const bl = w.bandLeader;
    if (!bl || !bl.active || bl.defeated || bl.state === 'death') return;
    const isDashing = bl.state === 'dash';
    const finalDmg = Math.max(3, Math.round(isDashing ? rawDmg * 0.7 : rawDmg));
    bl.hp = Math.max(0, bl.hp - finalDmg);
    bl.hitFlashTimer = 0.13;
    w.comboCount += 1;
    w.comboDisplayTimer = 2.0;
    w.hitStopTimer = canStagger ? 0.07 : 0.04;
    addShake(w, canStagger ? 7.5 : 4, 0.12);

    spawnParticles(w, bl.x, bl.y - 72, canStagger ? 12 : 7, {
      colors: ['#ffffff', '#fb7185', '#ffd166', '#e11d48'],
      speedMin: 110,
      speedMax: 290,
      sizeMin: 4,
      sizeMax: 8,
      gravity: 300,
      ttlMin: 0.14,
      ttlMax: 0.32,
      shape: 'spark',
    });
    spawnFloatingText(
      w,
      bl.x + (Math.random() - 0.5) * 20,
      bl.y - bl.hitboxH - 12,
      canStagger ? `${finalDmg}!` : `${finalDmg}`,
      canStagger ? '#ffd166' : '#fff7e0',
      canStagger ? 1.3 : 1.05,
    );
    gameAudio.playMeleePunch();

    // Brief stagger on Power Attack / Finisher Kick / Air Kick / Flare during idle or recovery
    if (
      canStagger &&
      bl.hp > 0 &&
      (bl.state === 'idle' || bl.state === 'run' || bl.state === 'recover')
    ) {
      bl.state = 'hurt';
      bl.stateTimer = 0.38;
      bl.stateDuration = 0.38;
      bl.vx = knockDir * 190;
      bl.animState = {currentAction: 'hurt', currentFrame: 0, timer: 0};
    }

    // Phase 2 transition at <= 50% HP!
    if (!bl.phase2Triggered && bl.hp > 0 && bl.hp <= bl.maxHp * 0.5) {
      bl.phase2Triggered = true;
      bl.phase = 2;
      bl.state = 'hurt';
      bl.stateTimer = 0.52;
      bl.stateDuration = 0.52;
      bl.vx = -knockDir * 210;
      bl.animState = {currentAction: 'hurt', currentFrame: 0, timer: 0};
      addShake(w, 12, 0.3);
      spawnParticles(w, bl.x, bl.y - 76, 22, {
        colors: ['#be123c', '#fb7185', '#ffd166', '#ffffff'],
        speedMin: 120,
        speedMax: 340,
        sizeMin: 5,
        sizeMax: 11,
        gravity: 220,
        ttlMin: 0.28,
        ttlMax: 0.62,
        shape: 'spark',
      });
      spawnFloatingText(w, bl.x, bl.y - bl.hitboxH - 42, 'PHASE 2!', '#fb7185', 1.48);
      gameAudio.playBossPhaseHorn();
      const dropX = bl.x > (B2_ARENA_MIN_X + B2_ARENA_MAX_X) / 2 ? 2500 : 3020;
      spawnHealthPack(w, dropX, groundY - 44);
      const randW = WEAPON_ORDER[Math.floor(Math.random() * WEAPON_ORDER.length)];
      spawnWeaponPickup(w, dropX + 70, groundY - 44, randW);
    }

    // Defeat check
    if (bl.hp <= 0) {
      bl.state = 'death';
      bl.deathTimer = 1.6;
      bl.vx = 0;
      bl.animState = {currentAction: 'death', currentFrame: 0, timer: 0};
      w.smokeBombs = [];
      w.smokeClouds = [];
      // Clear remaining summoned Band Fighters cleanly
      for (const g of w.guards) {
        if (g.state !== 'death') {
          defeatEnemy(w, g);
        }
      }
      w.score += 2400;
      spawnFloatingText(w, bl.x, bl.y - bl.hitboxH - 44, '+2400', '#ffd166', 1.55);
      addShake(w, 14, 0.42);
      gameAudio.playChiptuneExplosion();
      gameAudio.playBossPhaseHorn();
    }
  };

  const enterEnemyStun = (w: WorldSim, g: GuardSim, label = 'STUN!') => {
    const dur =
      g.kind === 'heavy_enforcer' ? 1.5 : getConfig('enemyStunDurationSec');
    g.state = 'stunned';
    g.stateTimer = dur;
    g.stateDuration = dur;
    g.stunBuildup = 0;
    g.armorHitFlashTimer = 0;
    g.hasHitPlayer = false;
    g.isAirborneJuggle = false;
    g.vx = 0;
    setGuardAnim(g, 'idle', true);
    spawnFloatingText(w, g.x, g.y - g.hitboxH - 22, label, '#ffd166', 1.08);
    gameAudio.playTone({
      type: 'sine',
      freq: 620,
      freqTo: 420,
      dur: 0.14,
      gain: 0.09,
    });
  };

  const defeatEnemy = (w: WorldSim, g: GuardSim) => {
    if (g.state === 'death') return;
    g.hp = 0;
    g.state = 'death';
    g.stateTimer = 1.05;
    g.stateDuration = 1.05;
    g.fadeTimer = 0.7;
    g.armorHitFlashTimer = 0;
    g.isAirborneJuggle = false;
    if (w.player.grabbedEnemyId === g.id) {
      w.player.grabbedEnemyId = null;
    }
    setGuardAnim(g, 'death', true);
    const basePts = getConfig('enemyDefeatScore');
    const pts =
      g.kind === 'heavy_enforcer'
        ? Math.round(basePts * 2.6)
        : g.isCaptain
          ? Math.round(basePts * 1.6)
          : g.kind === 'shield_guard'
            ? Math.round(basePts * 1.4)
            : basePts;
    const coins =
      g.kind === 'heavy_enforcer'
        ? 12
        : g.isCaptain || g.kind === 'shield_guard'
          ? 8
          : 5;
    w.score += pts;
    spawnFloatingText(w, g.x, g.y - g.hitboxH - 28, `+${pts}`, '#5eead4', 1.15);
    spawnCoins(w, g.x, g.y - 20, coins);
    addShake(w, g.kind === 'heavy_enforcer' ? 12 : 8, 0.22);
  };

  const startPlayerAttack = (w: WorldSim, kind: PlayerAttackKind) => {
    const p = w.player;
    p.attackKind = kind;
    p.attackHitIds.clear();
    p.comboBuffered = false;
    if (kind === 'jab') {
      p.attackDuration = 0.24;
      p.attackTimer = p.attackDuration;
      p.comboStage = 1;
      p.comboResetTimer = 0.58;
      p.vx += (p.facing === 'right' ? 1 : -1) * 90;
      setPlayerAnim(p, 'attack', true);
      gameAudio.playTone({
        type: 'triangle',
        freq: 320,
        freqTo: 130,
        dur: 0.08,
        gain: 0.09,
      });
    } else if (kind === 'cross') {
      p.attackDuration = 0.28;
      p.attackTimer = p.attackDuration;
      p.comboStage = 2;
      p.comboResetTimer = 0.62;
      p.vx += (p.facing === 'right' ? 1 : -1) * 145;
      setPlayerAnim(p, 'combo_hook', true);
      gameAudio.playTone({
        type: 'triangle',
        freq: 270,
        freqTo: 105,
        dur: 0.1,
        gain: 0.11,
      });
    } else if (kind === 'kick') {
      p.attackDuration = 0.36;
      p.attackTimer = p.attackDuration;
      p.comboStage = 3;
      p.comboResetTimer = 0.48;
      p.vx += (p.facing === 'right' ? 1 : -1) * 210;
      setPlayerAnim(p, 'kick', true);
      gameAudio.playTone({
        type: 'sawtooth',
        freq: 210,
        freqTo: 70,
        dur: 0.13,
        gain: 0.12,
      });
    } else if (kind === 'air_kick') {
      p.attackDuration = 0.44;
      p.attackTimer = p.attackDuration;
      p.vx =
        (p.facing === 'right' ? 1 : -1) * getConfig('airKickDiveSpeedX');
      p.vy = getConfig('airKickDiveSpeedY');
      setPlayerAnim(p, 'air_kick', true);
      gameAudio.playTone({
        type: 'square',
        freq: 380,
        freqTo: 110,
        dur: 0.12,
        gain: 0.09,
      });
    } else if (kind === 'high_kick') {
      p.attackDuration = 0.34;
      p.attackTimer = p.attackDuration;
      p.comboStage = 0;
      p.comboResetTimer = 0;
      p.vx = (p.facing === 'right' ? 1 : -1) * 120;
      p.squashX = 0.86;
      p.squashY = 1.18;
      setPlayerAnim(p, 'kick', true);
      spawnParticles(w, p.x, p.y - 6, 8, {
        colors: ['#5eead4', '#ffd166', '#e2a86b'],
        speedMin: 60,
        speedMax: 180,
        sizeMin: 4,
        sizeMax: 8,
        gravity: -80,
        ttlMin: 0.18,
        ttlMax: 0.34,
        angleCenter: -Math.PI / 2,
        spread: 1.1,
        shape: 'circle',
      });
      gameAudio.playTone({
        type: 'sawtooth',
        freq: 220,
        freqTo: 640,
        dur: 0.14,
        gain: 0.11,
      });
    } else if (kind === 'power_attack') {
      p.attackDuration = 0.46;
      p.attackTimer = p.attackDuration;
      p.comboStage = 0;
      p.comboResetTimer = 0;
      p.chargeTimer = 0;
      p.chargeReadyChimed = false;
      p.vx = 0;
      p.invulnTimer = Math.max(p.invulnTimer, 0.28);
      setPlayerAnim(p, 'kick', true);
      spawnShockwave(w, p.x, p.y - 54, 152, 46, '#5eead4', 0.34, 7);
      spawnShockwave(w, p.x, p.y - 54, 128, 36, '#ffd166', 0.28, 5);
      spawnParticles(w, p.x, p.y - 58, 18, {
        colors: ['#ffffff', '#ffd166', '#5eead4', '#f4a340'],
        speedMin: 160,
        speedMax: 380,
        sizeMin: 4,
        sizeMax: 9,
        gravity: 160,
        ttlMin: 0.22,
        ttlMax: 0.42,
        shape: 'spark',
      });
      addShake(w, 7, 0.18);
      gameAudio.playSwordClash();
      gameAudio.playTone({
        type: 'sawtooth',
        freq: 150,
        freqTo: 520,
        dur: 0.18,
        gain: 0.14,
      });
    }
  };

  const triggerPlayerDash = (w: WorldSim, dir: 1 | -1) => {
    const p = w.player;
    p.dashDir = dir;
    p.facing = dir === 1 ? 'right' : 'left';
    p.dashTimer = getConfig('dashDuration');
    p.dashCooldownTimer = getConfig('dashCooldown');
    p.invulnTimer = Math.max(p.invulnTimer, getConfig('dashInvulnSec'));
    p.attackKind = 'none';
    p.attackTimer = 0;
    p.vx = dir * getConfig('dashSpeed');
    p.squashX = 1.24;
    p.squashY = 0.82;
    setPlayerAnim(p, 'dash', true);
    spawnParticles(w, p.x - dir * 16, p.y - 6, 8, {
      colors: ['#f6d5a0', '#d8a46c', '#5eead4'],
      speedMin: 60,
      speedMax: 180,
      sizeMin: 5,
      sizeMax: 10,
      gravity: 160,
      ttlMin: 0.2,
      ttlMax: 0.38,
      angleCenter: dir === 1 ? Math.PI : 0,
      spread: 0.9,
      shape: 'circle',
    });
    gameAudio.playTone({
      type: 'sine',
      freq: 260,
      freqTo: 540,
      dur: 0.1,
      gain: 0.08,
    });
  };

  const getPlayerAttackBox = (p: PlayerSim, punchMult: number) => {
    const dir = p.facing === 'right' ? 1 : -1;
    const scaleDmg = (base: number) => Math.max(1, Math.round(base * punchMult));
    if (p.attackKind === 'jab') {
      return {
        x: dir === 1 ? p.x + 12 : p.x - 102,
        y: p.y - 98,
        w: 90,
        h: 58,
        dmg: scaleDmg(getConfig('playerDamageJab')),
        knockX: 160,
        knockY: -80,
        heavy: false,
        stunAdd: 28,
      };
    }
    if (p.attackKind === 'cross') {
      return {
        x: dir === 1 ? p.x + 10 : p.x - 114,
        y: p.y - 102,
        w: 104,
        h: 64,
        dmg: scaleDmg(getConfig('playerDamageCross')),
        knockX: 210,
        knockY: -120,
        heavy: false,
        stunAdd: 36,
      };
    }
    if (p.attackKind === 'kick') {
      return {
        x: dir === 1 ? p.x + 8 : p.x - 130,
        y: p.y - 110,
        w: 122,
        h: 78,
        dmg: scaleDmg(getConfig('playerDamageKick')),
        knockX: 430,
        knockY: -280,
        heavy: true,
        stunAdd: 80,
      };
    }
    if (p.attackKind === 'air_kick') {
      return {
        x: dir === 1 ? p.x - 8 : p.x - 98,
        y: p.y - 78,
        w: 106,
        h: 82,
        dmg: scaleDmg(getConfig('playerDamageAirKick')),
        knockX: 300,
        knockY: -210,
        heavy: true,
        stunAdd: 44,
      };
    }
    if (p.attackKind === 'high_kick') {
      return {
        x: dir === 1 ? p.x + 4 : p.x - 116,
        y: p.y - 142,
        w: 112,
        h: 132,
        dmg: scaleDmg(getConfig('playerDamageHighKick')),
        knockX: getConfig('highKickPushVx'),
        knockY: getConfig('highKickLaunchVy'),
        heavy: true,
        stunAdd: 68,
      };
    }
    if (p.attackKind === 'power_attack') {
      return {
        x: p.x - 136,
        y: p.y - 122,
        w: 272,
        h: 118,
        dmg: scaleDmg(getConfig('playerDamagePowerAttack')),
        knockX: getConfig('powerAttackKnockX'),
        knockY: getConfig('powerAttackKnockY'),
        heavy: true,
        stunAdd: 65,
      };
    }
    return null;
  };

  const triggerWaveLock = (w: WorldSim, idx: number) => {
    const levelDef = LEVELS[w.levelIndex] ?? LEVELS[0];
    const wave = levelDef.waves[idx];
    if (!wave) return;
    w.waveIndex = idx;
    w.waveActive = true;
    w.waveLocked = true;
    w.showGoArrow = false;
    w.cameraMinX = wave.arenaMinX;
    w.cameraMaxX = wave.arenaMaxX;
    w.waveBannerText = `LV ${levelDef.id} · WAVE ${wave.id} / ${TOTAL_WAVES}`;
    w.waveBannerTimer = 1.6;
    w.waveSnapshot = {
      levelIndex: w.levelIndex,
      waveIndex: idx,
      checkpointX: wave.arenaMinX + 180,
      clearedWaves: w.clearedWaves,
      upgrades: {...w.upgrades},
      coins: w.coinsCollected,
      ammo: {...w.ammo},
      equippedWeapon: w.equippedWeapon,
      maxHp: w.player.maxHp,
      score: w.score,
      elapsedSec: w.elapsedSec,
      brokenCrateIds: w.crates.filter((c) => c.broken).map((c) => c.id),
      claimedRelicIds: [...w.claimedRelicIds],
    };
    w.pendingSpawns = wave.guards.map((g) => ({
      x: wave.arenaMinX + g.offsetX,
      kind: g.kind ?? 'dam_guard',
      isCaptain: Boolean(g.isCaptain),
      delayLeft: g.delaySec ?? 0,
    }));
    gameAudio.playSwordClash();
  };

  const spawnGuard = (
    w: WorldSim,
    x: number,
    kind: EnemyKind,
    isCaptain: boolean,
  ) => {
    let maxHp = getConfig('guardMaxHealth');
    let hitboxW = 54;
    let hitboxH = 112;
    let preferredDist = 92 + (w.guardIdCounter % 3) * 28;
    let grabbable = true;
    let shieldIntact = false;

    if (kind === 'dam_guard' && isCaptain) {
      maxHp =
        maxHp === 70 ? getConfig('guardCaptainMaxHealth') : Math.round(maxHp * 1.5);
    } else if (kind === 'shield_guard') {
      maxHp = getConfig('shieldGuardMaxHealth');
      hitboxW = 58;
      hitboxH = 118;
      shieldIntact = true;
      preferredDist = 96;
    } else if (kind === 'slingshot_scout') {
      maxHp = getConfig('slingshotScoutMaxHealth');
      hitboxW = 46;
      hitboxH = 108;
      preferredDist = getConfig('slingshotScoutPreferredDist');
    } else if (kind === 'heavy_enforcer') {
      maxHp = getConfig('heavyEnforcerMaxHealth');
      hitboxW = 78;
      hitboxH = 148;
      preferredDist = 132;
      grabbable = false;
    } else if (kind === 'band_fighter') {
      maxHp =
        getConfig('bandFighterMaxHealth') +
        (w.levelIndex >= 3 && w.waveIndex >= 1 ? 6 : 0);
      hitboxW = 50;
      hitboxH = 110;
      preferredDist = 235;
      grabbable = true;
    }

    const id = `guard_${w.guardIdCounter++}`;
    const facing: 'right' | 'left' = x > w.player.x ? 'left' : 'right';
    w.guards.push({
      id,
      kind,
      x,
      y: groundY,
      vx: 0,
      vy: 0,
      hitboxW,
      hitboxH,
      facing,
      hp: maxHp,
      maxHp,
      isCaptain,
      shieldIntact,
      grabbable,
      stunBuildup: 0,
      isAirborneJuggle: false,
      thrownHitIds: new Set<string>(),
      thrownLandedOnce: false,
      slamShockwaveDone: false,
      state: 'entering',
      stateTimer: 0.45,
      stateDuration: 0.45,
      attackCooldown:
        kind === 'slingshot_scout'
          ? 0.9 + Math.random() * 0.4
          : 0.65 + Math.random() * 0.4,
      hasHitPlayer: false,
      hitFlashTimer: 0,
      armorHitFlashTimer: 0,
      preferredSide: w.guardIdCounter % 2 === 0 ? 1 : -1,
      preferredDist,
      fadeTimer: 0,
      deadRemoved: false,
      animState: {currentAction: 'walk', currentFrame: 0, timer: 0},
    });
  };

  const update = (dt: number) => {
    const w = worldRef.current;
    w.timeAccum += dt;

    // Gentle ambient dust motes run on title screen too for live feel
    for (const m of w.dustMotes) {
      m.x += m.speedX * dt;
      m.y += (m.speedY + Math.sin(w.timeAccum * 1.4 + m.phase) * 8) * dt;
      if (m.x < -12) m.x = canvasWidth + 12;
      if (m.y < 30) m.y = canvasHeight - 140;
      if (m.y > canvasHeight - 120) m.y = 40;
    }

    // Idle animation preview on START screen
    if (gameStateRef.current.status === 'START') {
      if (veerRendererRef.current) {
        w.player.animState = veerRendererRef.current.getNextState(
          w.player.animState,
          dt,
        );
      }
      if (crateRendererRef.current) {
        for (const c of w.crates) {
          c.animState = crateRendererRef.current.getNextState(c.animState, dt);
        }
      }
      return;
    }

    if (
      gameStateRef.current.status !== 'PLAYING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current ||
      isShopOpenRef.current ||
      isLevelSelectOpenRef.current ||
      isChoiceOpenRef.current ||
      isCreditsOpenRef.current ||
      activeCutsceneIdRef.current !== null
    ) {
      if (bossHudWrapRef.current) {
        bossHudWrapRef.current.style.display = 'none';
      }
      return;
    }

    // Update moving platforms & rope bridge creak bounce FIRST so delta (dx, dy) carries Veer smoothly!
    for (const plat of w.platforms) {
      const prevX = plat.x;
      const prevY = plat.y;
      const spd = plat.moveSpeed ?? 0;
      const phase = plat.movePhase ?? 0;
      if (spd > 0 && ((plat.moveAmpX ?? 0) > 0 || (plat.moveAmpY ?? 0) > 0)) {
        const s = Math.sin(w.timeAccum * spd + phase);
        plat.x = plat.baseX + (plat.moveAmpX ?? 0) * s;
        plat.y = plat.baseY + (plat.moveAmpY ?? 0) * s;
      } else if (plat.isRopeBridge) {
        const offset = plat.bounceOffset ?? 0;
        let vel = plat.bounceVel ?? 0;
        // Crisp damped spring for subtle rope bridge dip on landing
        vel += (-110 * offset - 14 * vel) * dt;
        const nextOff = offset + vel * dt;
        plat.bounceOffset = Math.abs(nextOff) < 0.08 && Math.abs(vel) < 0.2 ? 0 : nextOff;
        plat.bounceVel = plat.bounceOffset === 0 ? 0 : vel;
        plat.y = plat.baseY + plat.bounceOffset;
      }
      plat.dx = plat.x - prevX;
      plat.dy = plat.y - prevY;
    }

    // Update Campfire hazard sprites & rising golden ember motes (Level 3)
    if (w.campfires.length > 0) {
      for (const cf of w.campfires) {
        if (campfireRendererRef.current) {
          cf.animState = campfireRendererRef.current.getNextState(
            cf.animState,
            dt,
          );
        }
        if (
          cf.x > w.cameraX - 80 &&
          cf.x < w.cameraX + canvasWidth + 80 &&
          Math.random() < 0.14
        ) {
          w.particles.push({
            x: cf.x + (Math.random() - 0.5) * 34,
            y: cf.y - 36 - Math.random() * 20,
            vx: (Math.random() - 0.5) * 26,
            vy: -70 - Math.random() * 55,
            size: 3 + Math.random() * 3,
            color: Math.random() < 0.5 ? '#ffd166' : '#f97316',
            alpha: 0.95,
            ttl: 0.5 + Math.random() * 0.45,
            maxTtl: 0.95,
            gravity: -18,
            shape: 'rect',
            rot: 0,
            vRot: 0,
          });
        }
      }
    }

    // Timed Wind Gust Hazard Cycle (Level 4 Dam Top; calms gently after Wave 3 clear!)
    const activeLevelDef = LEVELS[w.levelIndex] ?? LEVELS[0];
    if (activeLevelDef.hasWindGusts) {
      if (w.levelExitUnlocked) {
        w.windPhase = 'calm';
      } else {
        w.windTimer -= dt;
        if (w.windTimer <= 0) {
          if (w.windPhase === 'calm') {
            w.windPhase = 'warn';
            w.windTimer = getConfig('windCycleWarnSec');
            gameAudio.playWindGustWarn();
            if (!w.hazardTipShown) {
              w.hazardTipShown = true;
              showTaraTipRef.current(activeLevelDef.taraTipHazard);
            }
          } else if (w.windPhase === 'warn') {
            w.windPhase = 'active';
            w.windTimer = getConfig('windCycleActiveSec');
            gameAudio.playWindGustWhoosh();
          } else {
            w.windPhase = 'calm';
            w.windTimer = getConfig('windCycleCalmSec');
            w.windDir = w.windDir === -1 ? 1 : -1;
          }
        }
      }
      const streakMult =
        w.windPhase === 'active' ? 1.0 : w.windPhase === 'warn' ? 0.36 : 0.14;
      for (const st of w.windStreaks) {
        st.x += w.windDir * st.speed * streakMult * dt;
        if (w.windDir === -1 && st.x + st.len < -40) {
          st.x = canvasWidth + Math.random() * 140;
          st.y = 40 + Math.random() * (canvasHeight - 130);
        } else if (w.windDir === 1 && st.x > canvasWidth + 40) {
          st.x = -st.len - Math.random() * 140;
          st.y = 40 + Math.random() * (canvasHeight - 130);
        }
      }
    }

    if (w.shakeTimer > 0) {
      w.shakeTimer = Math.max(0, w.shakeTimer - dt);
      if (w.shakeTimer === 0) w.shakeIntensity = 0;
    }
    if (w.waveBannerTimer > 0) {
      w.waveBannerTimer = Math.max(0, w.waveBannerTimer - dt);
    }
    if (w.secretBannerTimer > 0) {
      w.secretBannerTimer = Math.max(0, w.secretBannerTimer - dt);
    }
    if (w.climbTapTimer > 0) {
      w.climbTapTimer = Math.max(0, w.climbTapTimer - dt);
    }
    if (w.comboDisplayTimer > 0) {
      w.comboDisplayTimer = Math.max(0, w.comboDisplayTimer - dt);
      if (w.comboDisplayTimer === 0) w.comboCount = 0;
    }
    if (w.hitStopTimer > 0) {
      w.hitStopTimer = Math.max(0, w.hitStopTimer - dt);
      return;
    }

    w.elapsedSec += dt;

    if (w.shopDelayTimer > 0) {
      w.shopDelayTimer -= dt;
      updateParticlesAndTexts(w, dt);
      updateCoins(w, dt);
      updateWeaponPickups(w, dt);
      updateHealthPacks(w, dt);
      if (veerRendererRef.current) {
        w.player.animState = veerRendererRef.current.getNextState(
          w.player.animState,
          dt,
        );
      }
      if (w.shopDelayTimer <= 0) {
        syncHudFromWorld(w, true);
        setIsShopOpen(true);
      }
      return;
    }

    if (w.outroCutsceneTimer > 0) {
      w.outroCutsceneTimer -= dt;
      updateParticlesAndTexts(w, dt);
      updateCoins(w, dt);
      updateWeaponPickups(w, dt);
      updateHealthPacks(w, dt);
      if (veerRendererRef.current) {
        w.player.animState = veerRendererRef.current.getNextState(
          w.player.animState,
          dt,
        );
      }
      if (w.outroCutsceneTimer <= 0) {
        const levelDef = LEVELS[w.levelIndex] ?? LEVELS[0];
        w.waveBannerText = '';
        w.waveBannerTimer = 0;
        syncHudFromWorld(w, true);
        setCutsceneBeatIndex(0);
        setActiveCutsceneId(levelDef.outroCutsceneId);
      }
      return;
    }

    if (w.victoryDelayTimer > 0) {
      w.victoryDelayTimer -= dt;
      updateParticlesAndTexts(w, dt);
      updateCoins(w, dt);
      updateWeaponPickups(w, dt);
      updateHealthPacks(w, dt);
      if (veerRendererRef.current) {
        w.player.animState = veerRendererRef.current.getNextState(
          w.player.animState,
          dt,
        );
      }
      if (w.victoryDelayTimer <= 0) {
        w.waveBannerText = '';
        w.waveBannerTimer = 0;
        const finalScore = w.score;
        saveHighScore(Math.max(loadHighScore(), finalScore));
        syncHudFromWorld(w, true);
        setGameState((prev) => ({
          ...prev,
          status: 'VICTORY',
          score: finalScore,
          level: TOTAL_LEVELS,
          timer: w.elapsedSec,
        }));
      }
      return;
    }

    if (w.deathDelayTimer > 0) {
      w.deathDelayTimer -= dt;
      updateParticlesAndTexts(w, dt);
      if (veerRendererRef.current) {
        w.player.animState = veerRendererRef.current.getNextState(
          w.player.animState,
          dt,
        );
      }
      if (w.deathDelayTimer <= 0) {
        w.waveBannerText = '';
        w.waveBannerTimer = 0;
        const finalScore = w.score;
        saveHighScore(Math.max(loadHighScore(), finalScore));
        syncHudFromWorld(w, true);
        setGameState((prev) => ({
          ...prev,
          status: 'GAME_OVER',
          score: finalScore,
          timer: w.elapsedSec,
        }));
      }
      return;
    }

    // --- Process Input (Keyboard + Touch, active simultaneously) ---
    const kb = kbRef.current;
    const t = touchRef.current;
    const usingTouch = t.usingTouch;

    // Read touch controls via monotonic tap counters + HoldButton state
    const attackTaps = t.taps.attack ?? 0;
    const jumpTaps = t.taps.jump ?? 0;
    const weaponTaps = t.taps.weapon ?? 0;
    const touchAttackPressed = attackTaps > kb.lastAttackTapCount;
    const touchJumpPressed = jumpTaps > kb.lastJumpTapCount;
    const touchWeaponPressed = weaponTaps > kb.lastWeaponTapCount;
    kb.lastAttackTapCount = attackTaps;
    kb.lastJumpTapCount = jumpTaps;
    kb.lastWeaponTapCount = weaponTaps;

    const attackHeld = kb.attackHeld || Boolean(t.held.attack);
    const attackPressed = kb.attackJustPressed || touchAttackPressed;
    const attackReleased = kb.wasAttackHeld && !attackHeld;
    kb.wasAttackHeld = attackHeld;
    const weaponPressed = kb.weaponJustPressed || touchWeaponPressed;
    const jumpPressed = kb.jumpJustPressed || touchJumpPressed;
    let dashPressed = kb.dashJustPressed;
    let dashDirReq: -1 | 0 | 1 = kb.dashDirReq;
    kb.attackJustPressed = false;
    kb.weaponJustPressed = false;
    kb.jumpJustPressed = false;
    kb.dashJustPressed = false;
    kb.dashDirReq = 0;

    // Touch stick X + Up / Down detection (full 4-way climbing & High Kick!)
    const deadZone = getConfig('touchDeadZone');
    const expo = getConfig('touchSteerExpo');
    const shapedStickX = t.stickActive
      ? shapeAxis(t.stickX, deadZone, expo)
      : 0;
    const upHeld = kb.upHeld || (t.stickActive && t.stickY < -0.45);
    const downHeld = kb.downHeld || (t.stickActive && t.stickY > 0.5);
    const kbMoveX = (kb.rightHeld ? 1 : 0) - (kb.leftHeld ? 1 : 0);
    const rawMoveX = t.stickActive ? shapedStickX : kbMoveX;

    if (t.stickActive) {
      const now = performance.now();
      const mag = Math.abs(t.stickX);
      if (mag < 0.3) {
        kb.stickReturnedCenter = true;
      } else if (kb.stickReturnedCenter && mag > 0.68) {
        const dir: -1 | 1 = t.stickX > 0 ? 1 : -1;
        kb.stickReturnedCenter = false;
        if (
          dir === kb.lastStickDir &&
          now - kb.lastStickFlickAt < getConfig('doubleTapWindowSec') * 1000
        ) {
          dashPressed = true;
          dashDirReq = dir;
          kb.lastStickFlickAt = 0;
        } else {
          kb.lastStickDir = dir;
          kb.lastStickFlickAt = now;
        }
      }
    }

    kb.smoothedMoveX = approach(
      kb.smoothedMoveX,
      rawMoveX,
      rawMoveX === 0 ? getConfig('steerReturnRate') : getConfig('steerRate'),
      dt,
    );

    const p = w.player;
    const coyoteLimit = usingTouch ? 0.16 : getConfig('coyoteTimeSec');
    const jumpBufferLimit = usingTouch ? 0.16 : getConfig('jumpBufferSec');

    // Timers
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.hitFlashTimer > 0) p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
    if (p.hurtTimer > 0) p.hurtTimer = Math.max(0, p.hurtTimer - dt);
    if ((p.campfireCooldownTimer ?? 0) > 0) {
      p.campfireCooldownTimer = Math.max(0, (p.campfireCooldownTimer ?? 0) - dt);
    }
    if (p.dashCooldownTimer > 0) {
      p.dashCooldownTimer = Math.max(0, p.dashCooldownTimer - dt);
    }
    if (w.weaponCooldownTimer > 0) {
      w.weaponCooldownTimer = Math.max(0, w.weaponCooldownTimer - dt);
    }
    if (p.grabPromptTimer > 0) {
      p.grabPromptTimer = Math.max(0, p.grabPromptTimer - dt);
    }
    if (p.dropThroughTimer > 0) {
      p.dropThroughTimer = Math.max(0, p.dropThroughTimer - dt);
    }
    if (p.climbCooldownTimer > 0) {
      p.climbCooldownTimer = Math.max(0, p.climbCooldownTimer - dt);
    }
    if (p.comboResetTimer > 0) {
      p.comboResetTimer = Math.max(0, p.comboResetTimer - dt);
      if (p.comboResetTimer === 0 && p.attackKind === 'none') {
        p.comboStage = 0;
      }
    }
    if (p.isGrounded) {
      p.coyoteTimer = 0;
    } else {
      p.coyoteTimer += dt;
    }
    if (jumpPressed) {
      p.jumpBufferTimer = jumpBufferLimit;
    } else if (p.jumpBufferTimer > 0) {
      p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
    }

    // Recover squash & stretch smoothly
    p.squashX = approach(p.squashX, 1, 14, dt);
    p.squashY = approach(p.squashY, 1, 14, dt);

    // Update dash afterimages
    for (let i = w.player.afterimages.length - 1; i >= 0; i--) {
      w.player.afterimages[i].ttl -= dt;
      if (w.player.afterimages[i].ttl <= 0) {
        w.player.afterimages.splice(i, 1);
      }
    }

    // --- Player Actions ---
    const canAct = p.hurtTimer <= 0 && p.dashTimer <= 0;
    const chargeTarget = getChargeTimeForLevel(
      w.upgrades.chargeSpeed,
      w.claimedRelicIds,
    );

    // Sync held grabbed enemy position & auto-release timer
    if (p.grabbedEnemyId !== null) {
      const grabbed = w.guards.find(
        (g) => g.id === p.grabbedEnemyId && g.state === 'grabbed',
      );
      if (!grabbed || p.hurtTimer > 0) {
        if (grabbed && grabbed.state === 'grabbed') {
          grabbed.state = 'approach';
          grabbed.stunBuildup = 0;
          setGuardAnim(grabbed, 'idle');
        }
        p.grabbedEnemyId = null;
      } else {
        p.grabHoldTimer -= dt;
        const holdDir = p.facing === 'right' ? 1 : -1;
        grabbed.x = p.x + holdDir * 44;
        grabbed.y = p.y - 12;
        grabbed.facing = p.facing;
        if (attackPressed) {
          // THROW!
          const throwDir: 1 | -1 =
            Math.abs(rawMoveX) > 0.2
              ? rawMoveX > 0
                ? 1
                : -1
              : holdDir;
          p.facing = throwDir === 1 ? 'right' : 'left';
          grabbed.state = 'thrown';
          grabbed.stateTimer = 2.0;
          grabbed.stateDuration = 2.0;
          grabbed.vx = throwDir * getConfig('throwSpeedX');
          grabbed.vy = getConfig('throwLaunchVy');
          grabbed.thrownHitIds.clear();
          grabbed.thrownLandedOnce = false;
          grabbed.isAirborneJuggle = false;
          grabbed.stunBuildup = 0;
          grabbed.facing = throwDir === 1 ? 'left' : 'right';
          setGuardAnim(grabbed, 'hurt', true);
          p.grabbedEnemyId = null;
          p.grabPromptTimer = 0;
          p.attackKind = 'none';
          p.attackTimer = 0;
          p.chargeTimer = 0;
          p.chargeReadyChimed = false;
          kb.suppressCharge = true;
          setPlayerAnim(p, 'combo_hook', true);
          spawnParticles(w, p.x + throwDir * 30, p.y - 56, 9, {
            colors: ['#5eead4', '#ffd166', '#fff7e0'],
            speedMin: 120,
            speedMax: 260,
            sizeMin: 4,
            sizeMax: 8,
            gravity: 140,
            ttlMin: 0.16,
            ttlMax: 0.3,
            angleCenter: throwDir === 1 ? 0 : Math.PI,
            spread: 0.7,
            shape: 'spark',
          });
          addShake(w, 6, 0.12);
          spawnFloatingText(
            w,
            p.x + throwDir * 34,
            p.y - 122,
            'THROW!',
            '#5eead4',
            1.1,
          );
          gameAudio.playShieldBlock();
        } else if (p.grabHoldTimer <= 0) {
          grabbed.state = 'approach';
          grabbed.stunBuildup = 0;
          grabbed.y = groundY;
          setGuardAnim(grabbed, 'walk');
          p.grabbedEnemyId = null;
        }
      }
    }

    // Power Attack Charge Tracking (release at >= 0.6s unleashes Power Attack!)
    if (attackReleased) {
      const wasCharged = p.chargeTimer >= chargeTarget && !kb.suppressCharge;
      p.chargeTimer = 0;
      p.chargeReadyChimed = false;
      kb.suppressCharge = false;
      if (
        wasCharged &&
        canAct &&
        p.grabbedEnemyId === null &&
        p.attackKind !== 'power_attack'
      ) {
        startPlayerAttack(w, 'power_attack');
      }
    } else if (
      attackHeld &&
      !kb.suppressCharge &&
      p.grabbedEnemyId === null &&
      p.hurtTimer <= 0 &&
      w.deathDelayTimer <= 0
    ) {
      p.chargeTimer = Math.min(chargeTarget + 0.25, p.chargeTimer + dt);
      if (p.chargeTimer >= chargeTarget && !p.chargeReadyChimed) {
        p.chargeReadyChimed = true;
        spawnParticles(w, p.x, p.y - 58, 12, {
          colors: ['#ffffff', '#ffd166', '#5eead4'],
          speedMin: 120,
          speedMax: 240,
          sizeMin: 4,
          sizeMax: 7,
          gravity: -40,
          ttlMin: 0.18,
          ttlMax: 0.32,
          shape: 'spark',
        });
        gameAudio.playTone({
          type: 'sine',
          freq: 784,
          freqTo: 1175,
          dur: 0.14,
          gain: 0.13,
        });
      }
    } else if (!attackHeld) {
      p.chargeTimer = 0;
      p.chargeReadyChimed = false;
      kb.suppressCharge = false;
    }

    // Update Touch ATK button live golden charge ring via DOM ref (no React re-render)
    if (chargeRingRef.current) {
      const chargeProg = clamp(p.chargeTimer / chargeTarget, 0, 1);
      if (p.chargeTimer > 0.12 && !kb.suppressCharge && p.grabbedEnemyId === null) {
        chargeRingRef.current.style.opacity = '1';
        chargeRingRef.current.style.strokeDashoffset = String(
          CHARGE_RING_CIRCUMFERENCE * (1 - chargeProg),
        );
        chargeRingRef.current.style.stroke =
          chargeProg >= 1 ? '#ffffff' : '#ffd166';
      } else {
        chargeRingRef.current.style.opacity = '0';
        chargeRingRef.current.style.strokeDashoffset = String(
          CHARGE_RING_CIRCUMFERENCE,
        );
      }
    }
    if (chargeReadyDotRef.current) {
      chargeReadyDotRef.current.style.opacity =
        p.chargeTimer >= chargeTarget && p.grabbedEnemyId === null ? '1' : '0';
    }

    // Dash trigger
    if (
      dashPressed &&
      p.dashCooldownTimer <= 0 &&
      p.hurtTimer <= 0 &&
      p.dashTimer <= 0 &&
      p.grabbedEnemyId === null
    ) {
      const dir: 1 | -1 =
        dashDirReq !== 0
          ? dashDirReq
          : rawMoveX !== 0
            ? rawMoveX > 0
              ? 1
              : -1
            : p.facing === 'right'
              ? 1
              : -1;
      triggerPlayerDash(w, dir);
    }

    // Weapon Fire (K key or touch Weapon button; rapid-fire hold allowed on Nail Gun!)
    const wantsWeaponFire =
      weaponPressed ||
      (w.equippedWeapon === 'nailGun' &&
        (kb.weaponHeld || Boolean(t.held.weapon)) &&
        w.ammo.nailGun > 0);
    if (
      wantsWeaponFire &&
      canAct &&
      p.grabbedEnemyId === null &&
      w.weaponCooldownTimer <= 0
    ) {
      if (p.climbingState !== 'none') {
        p.climbingState = 'none';
        p.climbingLadderId = null;
        p.climbingWallId = null;
        p.climbCooldownTimer = 0.2;
      }
      fireEquippedWeapon(w);
    }

    // Attack / High Kick / Combo buffering (skipped if we just threw a grabbed enemy)
    if (attackPressed && canAct && p.grabbedEnemyId === null && !kb.suppressCharge) {
      if (!p.isGrounded && p.attackKind === 'none') {
        startPlayerAttack(w, 'air_kick');
      } else if (p.attackKind === 'none' && p.isGrounded && downHeld) {
        startPlayerAttack(w, 'high_kick');
      } else if (p.attackKind === 'none') {
        if (p.comboResetTimer > 0 && p.comboStage === 1) {
          startPlayerAttack(w, 'cross');
        } else if (p.comboResetTimer > 0 && p.comboStage === 2) {
          startPlayerAttack(w, 'kick');
        } else {
          startPlayerAttack(w, 'jab');
        }
      } else if (
        (p.attackKind === 'jab' || p.attackKind === 'cross') &&
        p.attackTimer < p.attackDuration * 0.72
      ) {
        p.comboBuffered = true;
      }
    }

    // --- Proximity check for Ladders & Climbable Walls ---
    const overlappingLadder = w.ladders.find(
      (lad) =>
        Math.abs(p.x - lad.x) <= lad.width * 0.5 + 14 &&
        p.y >= lad.topY - 8 &&
        p.y <= lad.bottomY + 10,
    );
    let touchingWall: {wall: ClimbWallDef; side: -1 | 1} | null = null;
    for (const cw of w.climbWalls) {
      const withinY = p.y >= cw.y - 4 && p.y <= cw.y + cw.height + 10;
      if (!withinY) continue;
      const distLeft = Math.abs(p.x + p.hitboxW * 0.42 - cw.x);
      const distRight = Math.abs(p.x - p.hitboxW * 0.42 - (cw.x + cw.width));
      if (distLeft <= 20) {
        touchingWall = {wall: cw, side: -1};
        break;
      }
      if (distRight <= 20) {
        touchingWall = {wall: cw, side: 1};
        break;
      }
    }
    p.nearClimbable = Boolean(overlappingLadder || touchingWall);

    // Initiate ladder / wall latch smoothly
    if (
      p.climbingState === 'none' &&
      p.climbCooldownTimer <= 0 &&
      canAct &&
      p.grabbedEnemyId === null &&
      p.attackKind === 'none'
    ) {
      if (
        overlappingLadder &&
        ((upHeld && p.y > overlappingLadder.topY + 4) ||
          (downHeld && p.y < overlappingLadder.bottomY - 8))
      ) {
        p.climbingState = 'ladder';
        p.climbingLadderId = overlappingLadder.id;
        p.climbingWallId = null;
        p.vx = 0;
        p.vy = 0;
        p.isGrounded = false;
        p.airJumpsRemaining = 1;
        p.chargeTimer = 0;
        p.chargeReadyChimed = false;
        p.jumpBufferTimer = 0;
      } else if (
        touchingWall &&
        (upHeld ||
          (downHeld && !p.isGrounded) ||
          (!p.isGrounded &&
            ((touchingWall.side === -1 && rawMoveX > 0.35) ||
              (touchingWall.side === 1 && rawMoveX < -0.35))))
      ) {
        p.climbingState = 'wall';
        p.climbingWallId = touchingWall.wall.id;
        p.climbingLadderId = null;
        p.climbWallSide = touchingWall.side;
        p.facing = touchingWall.side === -1 ? 'right' : 'left';
        p.vx = 0;
        p.vy = 0;
        p.isGrounded = false;
        p.airJumpsRemaining = 1;
        p.chargeTimer = 0;
        p.chargeReadyChimed = false;
        p.jumpBufferTimer = 0;
      }
    }

    const wasGrounded = p.isGrounded;
    const minPlayX = (w.waveLocked ? w.cameraMinX : 0) + 38;
    const maxPlayX = (w.waveLocked ? w.cameraMaxX : w.worldWidth) - 38;

    if (p.climbingState !== 'none') {
      const climbSpd = getConfig('climbSpeed');
      if (p.jumpBufferTimer > 0) {
        // Leap cleanly off ladder or wall (resets air jump!)
        const kickDir =
          p.climbingState === 'wall' ? (p.climbWallSide === -1 ? -1 : 1) : rawMoveX !== 0 ? (rawMoveX > 0 ? 1 : -1) : 0;
        p.climbingState = 'none';
        p.climbingLadderId = null;
        p.climbingWallId = null;
        p.climbCooldownTimer = 0.22;
        p.vy = getConfig('playerJumpForce') * 0.92;
        p.vx = kickDir * 290;
        if (kickDir !== 0) p.facing = kickDir > 0 ? 'right' : 'left';
        p.airJumpsRemaining = 1;
        p.isGrounded = false;
        p.jumpBufferTimer = 0;
        p.squashX = 0.8;
        p.squashY = 1.22;
        setPlayerAnim(p, 'jump', true);
        gameAudio.playRetroJump();
      } else if (p.climbingState === 'ladder') {
        const lad = w.ladders.find((l) => l.id === p.climbingLadderId);
        if (!lad) {
          p.climbingState = 'none';
          p.climbingLadderId = null;
        } else {
          p.x = approach(p.x, lad.x, 18, dt);
          const climbDir = (downHeld ? 1 : 0) - (upHeld ? 1 : 0);
          p.vy = climbDir * climbSpd;
          p.vx = 0;
          p.y += p.vy * dt;
          if (climbDir !== 0) {
            p.climbBobPhase += dt * 12;
            if (w.climbTapTimer <= 0) {
              w.climbTapTimer = 0.22;
              gameAudio.playClimbTap();
              spawnParticles(w, p.x, p.y - 16, 2, {
                colors: ['#e2a86b', '#cbd5e1'],
                speedMin: 20,
                speedMax: 60,
                sizeMin: 2,
                sizeMax: 4,
                gravity: 160,
                ttlMin: 0.14,
                ttlMax: 0.24,
                shape: 'rect',
              });
            }
          }
          // Vault cleanly onto top ledge!
          if (p.y <= lad.topY) {
            p.y = lad.topY;
            p.vy = 0;
            p.isGrounded = true;
            p.airJumpsRemaining = 1;
            p.climbingState = 'none';
            p.climbingLadderId = null;
            p.climbCooldownTimer = 0.2;
          } else if (p.y >= lad.bottomY) {
            p.y = lad.bottomY;
            p.vy = 0;
            p.isGrounded = true;
            p.airJumpsRemaining = 1;
            p.climbingState = 'none';
            p.climbingLadderId = null;
          } else if (Math.abs(rawMoveX) > 0.72 && !upHeld && !downHeld) {
            // Smoothly step off horizontally if pressing left/right without holding up/down
            p.climbingState = 'none';
            p.climbingLadderId = null;
            p.climbCooldownTimer = 0.18;
          }
        }
      } else if (p.climbingState === 'wall') {
        const cw = w.climbWalls.find((c) => c.id === p.climbingWallId);
        if (!cw) {
          p.climbingState = 'none';
          p.climbingWallId = null;
        } else {
          const snugX =
            p.climbWallSide === -1
              ? cw.x - p.hitboxW * 0.4
              : cw.x + cw.width + p.hitboxW * 0.4;
          p.x = approach(p.x, snugX, 24, dt);
          const climbDir = (downHeld ? 1 : 0) - (upHeld ? 1 : 0);
          p.vy = climbDir * climbSpd;
          p.vx = 0;
          p.y += p.vy * dt;
          if (climbDir !== 0) {
            p.climbBobPhase += dt * 12;
            if (w.climbTapTimer <= 0) {
              w.climbTapTimer = 0.22;
              gameAudio.playClimbTap();
              spawnParticles(
                w,
                p.climbWallSide === -1 ? cw.x : cw.x + cw.width,
                p.y - 36,
                2,
                {
                  colors: ['#94a3b8', '#ffd166', '#5eead4'],
                  speedMin: 20,
                  speedMax: 70,
                  sizeMin: 2,
                  sizeMax: 4,
                  gravity: 160,
                  ttlMin: 0.14,
                  ttlMax: 0.24,
                  shape: 'rect',
                },
              );
            }
          }
          // Vault cleanly up onto walkable wall top!
          if (p.y <= cw.y + 4) {
            p.y = cw.y;
            p.x =
              p.climbWallSide === -1
                ? cw.x + Math.min(26, cw.width * 0.5)
                : cw.x + cw.width - Math.min(26, cw.width * 0.5);
            p.vy = 0;
            p.isGrounded = true;
            p.airJumpsRemaining = 1;
            p.climbingState = 'none';
            p.climbingWallId = null;
            p.climbCooldownTimer = 0.22;
            p.squashX = 1.15;
            p.squashY = 0.86;
          } else if (p.y >= cw.y + cw.height) {
            p.y = cw.y + cw.height;
            p.vy = 0;
            p.isGrounded = true;
            p.airJumpsRemaining = 1;
            p.climbingState = 'none';
            p.climbingWallId = null;
          } else if (
            (p.climbWallSide === -1 && rawMoveX < -0.6) ||
            (p.climbWallSide === 1 && rawMoveX > 0.6)
          ) {
            p.climbingState = 'none';
            p.climbingWallId = null;
            p.climbCooldownTimer = 0.2;
          }
        }
      }
      p.x = clamp(p.x, minPlayX, maxPlayX);
    }

    if (p.climbingState === 'none') {
      // Jump / Double Jump / Drop-through
      const canCancelAirKickToDoubleJump =
        !p.isGrounded &&
        p.attackKind === 'air_kick' &&
        p.attackTimer < p.attackDuration * 0.55 &&
        p.airJumpsRemaining > 0;
      if (
        p.jumpBufferTimer > 0 &&
        canAct &&
        (p.attackKind === 'none' || canCancelAirKickToDoubleJump) &&
        p.grabbedEnemyId === null
      ) {
        const standingOnPlatform =
          p.isGrounded && p.y < groundY - 4 && downHeld;
        if (standingOnPlatform) {
          p.dropThroughTimer = 0.24;
          p.isGrounded = false;
          p.y += 6;
          p.vy = 140;
          p.coyoteTimer = coyoteLimit + 1;
          p.jumpBufferTimer = 0;
        } else if (p.isGrounded || p.coyoteTimer <= coyoteLimit) {
          p.vy = getConfig('playerJumpForce');
          p.isGrounded = false;
          p.coyoteTimer = coyoteLimit + 1;
          p.jumpBufferTimer = 0;
          p.squashX = 0.8;
          p.squashY = 1.22;
          setPlayerAnim(p, 'jump', true);
          spawnParticles(w, p.x, p.y - 4, 6, {
            colors: ['#e2a86b', '#ffd166', '#9e4736'],
            speedMin: 40,
            speedMax: 120,
            sizeMin: 4,
            sizeMax: 8,
            gravity: 140,
            ttlMin: 0.16,
            ttlMax: 0.3,
            angleCenter: -Math.PI / 2,
            spread: 1.8,
            shape: 'circle',
          });
          gameAudio.playRetroJump();
        } else if (p.airJumpsRemaining > 0) {
          p.airJumpsRemaining -= 1;
          p.vy = getConfig('playerJumpForce') * getConfig('doubleJumpScale');
          p.isGrounded = false;
          p.coyoteTimer = coyoteLimit + 1;
          p.jumpBufferTimer = 0;
          p.attackKind = 'none';
          p.attackTimer = 0;
          p.squashX = 0.78;
          p.squashY = 1.24;
          setPlayerAnim(p, 'jump', true);
          // Crisp horizontal pixel-styled dust ring + tiny puff particles beneath boots
          spawnShockwave(w, p.x, p.y - 2, 48, 12, '#fff4de', 0.28, 4, true);
          spawnShockwave(w, p.x, p.y - 1, 32, 8, '#e2a86b', 0.22, 3, true);
          spawnParticles(w, p.x, p.y - 2, 6, {
            colors: ['#fff4de', '#e2a86b', '#ffd166'],
            speedMin: 55,
            speedMax: 145,
            sizeMin: 3,
            sizeMax: 6,
            gravity: 90,
            ttlMin: 0.18,
            ttlMax: 0.32,
            angleCenter: Math.PI / 2,
            spread: 2.5,
            shape: 'rect',
          });
          gameAudio.playDoubleJump();
        }
      }

      // Variable jump height cut (keyboard hold check; touch jumps keep full crisp arc)
      if (!usingTouch && !kb.jumpHeld && p.vy < -220 && p.attackKind !== 'air_kick') {
        p.vy *= 0.92;
      }

      // --- Player Physics ---
      if (p.dashTimer > 0) {
        p.dashTimer = Math.max(0, p.dashTimer - dt);
        p.vx = p.dashDir * getConfig('dashSpeed');
        if (Math.random() < 0.65) {
          p.afterimages.push({
            x: p.x,
            y: p.y,
            facing: p.facing,
            action: p.animState.currentAction,
            frame: p.animState.currentFrame,
            ttl: 0.18,
            maxTtl: 0.18,
          });
        }
        if (p.dashTimer === 0) {
          p.vx *= 0.45;
        }
      } else if (p.attackKind === 'air_kick') {
        p.attackTimer -= dt;
        p.vx =
          (p.facing === 'right' ? 1 : -1) * getConfig('airKickDiveSpeedX');
        if (p.attackTimer <= 0) {
          p.attackKind = 'none';
        }
      } else if (p.attackKind === 'power_attack') {
        p.attackTimer -= dt;
        p.vx = approach(p.vx, 0, 14, dt);
        if (p.attackTimer <= 0) {
          p.attackKind = 'none';
        }
      } else if (p.attackKind !== 'none') {
        p.attackTimer -= dt;
        p.vx = approach(p.vx, 0, 12, dt);
        if (p.attackTimer <= 0) {
          const finished = p.attackKind;
          p.attackKind = 'none';
          if (p.comboBuffered && finished === 'jab') {
            startPlayerAttack(w, 'cross');
          } else if (p.comboBuffered && finished === 'cross') {
            startPlayerAttack(w, 'kick');
          }
        }
      } else if (p.hurtTimer > 0) {
        p.vx = approach(p.vx, 0, 7, dt);
      } else {
        const maxSpeed = getConfig('playerMaxSpeedX');
        const targetVx = rawMoveX * maxSpeed;
        const accel = p.isGrounded
          ? getConfig('groundAccel')
          : getConfig('airAccel');
        const decel = p.isGrounded
          ? getConfig('groundDecel')
          : getConfig('airDecel');
        const rate = Math.abs(rawMoveX) > 0.05 ? accel : decel;

        if (p.vx < targetVx) {
          p.vx = Math.min(targetVx, p.vx + rate * dt);
        } else if (p.vx > targetVx) {
          p.vx = Math.max(targetVx, p.vx - rate * dt);
        }
        if (Math.abs(rawMoveX) > 0.1) {
          const nextFacing = rawMoveX > 0 ? 'right' : 'left';
          if (
            p.isGrounded &&
            nextFacing !== p.facing &&
            Math.abs(p.vx) > maxSpeed * 0.5
          ) {
            spawnParticles(w, p.x, p.y - 4, 3, {
              colors: ['#e2a86b', '#f4a340'],
              speedMin: 30,
              speedMax: 90,
              sizeMin: 4,
              sizeMax: 7,
              gravity: 100,
              ttlMin: 0.14,
              ttlMax: 0.24,
              shape: 'circle',
            });
          }
          p.facing = nextFacing;
        }
      }

      // Moving platform carry delta
      if (p.isGrounded && p.standingPlatformId !== null) {
        const ridden = w.platforms.find((pl) => pl.id === p.standingPlatformId);
        if (ridden) {
          p.x += ridden.dx;
          p.y += ridden.dy;
        }
      }

      const windPushX =
        activeLevelDef.hasWindGusts && w.windPhase === 'active'
          ? w.windDir *
            (assistOnRef.current
              ? getConfig('windPushSpeedPlayer') * 0.72
              : getConfig('windPushSpeedPlayer')) *
            (p.dashTimer > 0 ? 0.25 : p.standingPlatformId !== null ? 0.8 : 1.0)
          : 0;
      p.x += (p.vx + windPushX) * dt;
      // Block against unbroken secret breakable wall
      const scWall = w.secretChamber.wallRect;
      if (scWall && !scWall.broken) {
        const overlapsWallY = p.y > scWall.y + 8 && p.y - p.hitboxH < scWall.y + scWall.h;
        if (overlapsWallY) {
          if (p.x + p.hitboxW * 0.45 > scWall.x && p.x < scWall.x + scWall.w * 0.5) {
            p.x = scWall.x - p.hitboxW * 0.45;
            if (p.vx > 0) p.vx = 0;
          }
        }
      }
      p.x = clamp(p.x, minPlayX, maxPlayX);

      const overGap = isOverWaterGap(p.x, w.waterGaps);

      const prevY = p.y;
      if (!p.isGrounded || (p.standingPlatformId === null && overGap)) {
        p.isGrounded = false;
        let g = getConfig('gravityFalling');
        if (p.vy < 0) {
          g =
            Math.abs(p.vy) < getConfig('apexThreshold')
              ? getConfig('gravityApex')
              : getConfig('gravityRising');
        }
        p.vy += g * dt;
        if (p.vy > 1100) p.vy = 1100;
      }

      p.y += p.vy * dt;

      const prevStandingId = p.standingPlatformId;
      p.isGrounded = false;
      p.standingPlatformId = null;

      if (p.vy >= 0 && p.dropThroughTimer <= 0) {
        for (const plat of w.platforms) {
          const withinX =
            p.x + p.hitboxW * 0.36 > plat.x &&
            p.x - p.hitboxW * 0.36 < plat.x + plat.width;
          const wasOnThis = prevStandingId === plat.id && prevY <= plat.y + 18;
          if (withinX && (wasOnThis || prevY <= plat.y + 12) && p.y >= plat.y - 2) {
            p.y = plat.y;
            p.vy = 0;
            p.isGrounded = true;
            p.standingPlatformId = plat.id;
            break;
          }
        }
        // Solid / shaking crumbling platforms
        if (!p.isGrounded) {
          for (const cp of w.crumblingPlatforms) {
            if (cp.state !== 'solid' && cp.state !== 'shaking') continue;
            const withinX =
              p.x + p.hitboxW * 0.36 > cp.x &&
              p.x - p.hitboxW * 0.36 < cp.x + cp.width;
            const wasOnThis = prevStandingId === cp.id && prevY <= cp.y + 18;
            if (withinX && (wasOnThis || prevY <= cp.y + 12) && p.y >= cp.y - 2) {
              p.y = cp.y;
              p.vy = 0;
              p.isGrounded = true;
              p.standingPlatformId = cp.id;
              if (cp.state === 'solid') {
                cp.state = 'shaking';
                cp.timer = getConfig('crumbleShakeSec');
                gameAudio.playCrumbleCreak();
              }
              break;
            }
          }
        }
        // Walkable tops of climbable walls
        if (!p.isGrounded) {
          for (const cw of w.climbWalls) {
            const withinX =
              p.x + p.hitboxW * 0.34 > cw.x &&
              p.x - p.hitboxW * 0.34 < cw.x + cw.width;
            const wasOnThis = prevStandingId === cw.id && prevY <= cw.y + 18;
            if (withinX && (wasOnThis || prevY <= cw.y + 14) && p.y >= cw.y - 2) {
              p.y = cw.y;
              p.vy = 0;
              p.isGrounded = true;
              p.standingPlatformId = cw.id;
              break;
            }
          }
        }
      }
      if (!p.isGrounded && !overGap && p.y >= groundY && prevY <= groundY + 18) {
        p.y = groundY;
        p.vy = 0;
        p.isGrounded = true;
        p.standingPlatformId = null;
      }
    }

    const overGap = isOverWaterGap(p.x, w.waterGaps);

    // Track lastSafeGroundX ONLY when grounded on solid stone floor (away from gap edges!)
    if (
      p.isGrounded &&
      p.standingPlatformId === null &&
      p.y >= groundY - 2 &&
      !isOverWaterGap(p.x, w.waterGaps, -32)
    ) {
      p.lastSafeGroundX = p.x;
    }

    // Water Gap Hazard Fall Check (Level 2 Canal Tunnels)
    if (overGap && p.y >= groundY + 42 && w.deathDelayTimer <= 0) {
      const splashX = p.x;
      const splashY = groundY + 28;
      spawnParticles(w, splashX, splashY, 22, {
        colors: ['#ffffff', '#99f6e4', '#14b8a6', '#0e7490'],
        speedMin: 120,
        speedMax: 340,
        sizeMin: 5,
        sizeMax: 11,
        gravity: 660,
        ttlMin: 0.25,
        ttlMax: 0.56,
        angleCenter: -Math.PI / 2,
        spread: 1.5,
        shape: 'circle',
      });
      spawnShockwave(w, splashX, splashY, 64, 16, '#99f6e4', 0.34, 5, true);
      gameAudio.playWaterSplash();
      addShake(w, 8, 0.2);

      const dmg = assistOnRef.current
        ? Math.max(8, Math.round(getConfig('waterGapDamage') * 0.7))
        : getConfig('waterGapDamage');
      p.hp = Math.max(0, p.hp - dmg);
      w.comboCount = 0;
      w.comboDisplayTimer = 0;
      spawnFloatingText(w, splashX, groundY - 26, `-${dmg}`, '#67e8f9', 1.25);

      if (p.hp <= 0) {
        w.deathDelayTimer = 1.05;
        p.vx = 0;
        p.vy = 0;
        p.y = groundY + 42;
        setPlayerAnim(p, 'death', true);
      } else {
        const safeX = findNearestSafeGroundX(
          p.lastSafeGroundX,
          w.waterGaps,
          minPlayX,
          maxPlayX,
        );
        p.x = safeX;
        p.y = groundY;
        p.vx = 0;
        p.vy = 0;
        p.isGrounded = true;
        p.standingPlatformId = null;
        p.airJumpsRemaining = 1;
        p.attackKind = 'none';
        p.attackTimer = 0;
        p.hurtTimer = 0.22;
        p.invulnTimer = getConfig('waterRespawnInvulnSec');
        p.hitFlashTimer = 0.14;
        spawnParticles(w, safeX, groundY - 16, 10, {
          colors: ['#99f6e4', '#5eead4', '#fff7e0'],
          speedMin: 40,
          speedMax: 140,
          sizeMin: 4,
          sizeMax: 7,
          gravity: 140,
          ttlMin: 0.2,
          ttlMax: 0.36,
          shape: 'circle',
        });
      }
    }

    if (!wasGrounded && p.isGrounded) {
      p.airJumpsRemaining = 1;
      p.squashX = 1.18;
      p.squashY = 0.84;
      if (p.standingPlatformId !== null) {
        const landedPlat = w.platforms.find(
          (pl) => pl.id === p.standingPlatformId,
        );
        if (landedPlat && landedPlat.isRopeBridge) {
          landedPlat.bounceVel = Math.max(landedPlat.bounceVel ?? 0, 125);
        }
      }
      if (p.attackKind === 'air_kick') {
        p.attackKind = 'none';
        p.attackTimer = 0;
      }
      spawnParticles(w, p.x, p.y - 3, 6, {
        colors:
          w.levelIndex === 1
            ? ['#94a3b8', '#64748b', '#5eead4']
            : w.levelIndex === 2
              ? ['#94a3b8', '#c87d44', '#ffd166']
              : w.levelIndex === 3
                ? ['#cbd5e1', '#94a3b8', '#5eead4']
                : ['#e2a86b', '#d96b52', '#ffd166'],
        speedMin: 40,
        speedMax: 130,
        sizeMin: 4,
        sizeMax: 8,
        gravity: 160,
        ttlMin: 0.16,
        ttlMax: 0.32,
        angleCenter: -Math.PI / 2,
        spread: 2.2,
        shape: 'circle',
      });
      gameAudio.playJumpLandingThud();
    }

    // Update Player Animation State
    if (p.hurtTimer > 0) {
      setPlayerAnim(p, 'hurt');
    } else if (p.dashTimer > 0) {
      setPlayerAnim(p, 'dash');
    } else if (p.climbingState !== 'none') {
      setPlayerAnim(p, 'jump');
    } else if (p.attackKind === 'none') {
      if (!p.isGrounded) {
        setPlayerAnim(p, 'jump');
      } else if (Math.abs(p.vx) > 25) {
        setPlayerAnim(p, 'run');
      } else {
        setPlayerAnim(p, 'idle');
      }
    }
    if (veerRendererRef.current) {
      p.animState = veerRendererRef.current.getNextState(p.animState, dt);
    }

    // --- Update Crumbling Platforms State Machine ---
    for (const cp of w.crumblingPlatforms) {
      if (cp.state === 'shaking') {
        cp.timer -= dt;
        if (Math.random() < 0.45) {
          spawnParticles(
            w,
            cp.x + Math.random() * cp.width,
            cp.y + cp.height * 0.6,
            1,
            {
              colors: ['#c87d44', '#e2a86b', '#78350f'],
              speedMin: 15,
              speedMax: 55,
              sizeMin: 3,
              sizeMax: 6,
              gravity: 680,
              ttlMin: 0.25,
              ttlMax: 0.45,
              angleCenter: Math.PI / 2,
              spread: 0.7,
              shape: 'rect',
            },
          );
        }
        if (cp.timer <= 0) {
          cp.state = 'gone';
          cp.timer = getConfig('crumbleGoneSec');
          spawnParticles(w, cp.x + cp.width * 0.5, cp.y + cp.height * 0.4, 14, {
            colors: ['#c87d44', '#e2a86b', '#522c14', '#ffd166'],
            speedMin: 60,
            speedMax: 180,
            sizeMin: 5,
            sizeMax: 11,
            gravity: 780,
            ttlMin: 0.3,
            ttlMax: 0.62,
            angleCenter: Math.PI / 2,
            spread: 2.2,
            shape: 'rect',
          });
          if (p.standingPlatformId === cp.id) {
            p.standingPlatformId = null;
            p.isGrounded = false;
          }
        }
      } else if (cp.state === 'gone') {
        cp.timer -= dt;
        if (cp.timer <= 0) {
          cp.state = 'respawning';
          cp.timer = getConfig('crumbleRespawnSec');
          spawnParticles(w, cp.x + cp.width * 0.5, cp.y + 12, 8, {
            colors: ['#fff4de', '#ffd166', '#e2a86b'],
            speedMin: 40,
            speedMax: 120,
            sizeMin: 3,
            sizeMax: 6,
            gravity: -20,
            ttlMin: 0.2,
            ttlMax: 0.38,
            shape: 'circle',
          });
        }
      } else if (cp.state === 'respawning') {
        cp.timer -= dt;
        if (cp.timer <= 0) {
          cp.state = 'solid';
          cp.timer = 0;
        }
      }
    }

    // --- Update Mid-Level Checkpoint Posts ---
    for (const cp of w.checkpoints) {
      if (cp.activateFlashTimer > 0) {
        cp.activateFlashTimer = Math.max(0, cp.activateFlashTimer - dt);
      }
      if (checkpointRendererRef.current) {
        cp.animState = checkpointRendererRef.current.getNextState(
          cp.animState,
          dt,
        );
      }
      if (!cp.activated && Math.abs(p.x - cp.x) < 62 && Math.abs(p.y - cp.y) < 120) {
        cp.activated = true;
        cp.activateFlashTimer = 0.7;
        cp.animState = {currentAction: 'other', currentFrame: 0, timer: 0};
        spawnParticles(w, cp.x, cp.y - 102, 18, {
          colors: ['#5eead4', '#ffd166', '#ffffff', '#14b8a6'],
          speedMin: 60,
          speedMax: 220,
          sizeMin: 4,
          sizeMax: 8,
          gravity: -120,
          ttlMin: 0.3,
          ttlMax: 0.7,
          shape: 'spark',
        });
        spawnFloatingText(w, cp.x, cp.y - 166, 'CHECKPOINT!', '#5eead4', 1.25);
        gameAudio.playCheckpointChime();
        const isL5 = (LEVELS[w.levelIndex] ?? LEVELS[0]).isBossLevel;
        const cpBossStage: 1 | 2 | undefined = isL5
          ? cp.x >= 1800
            ? 2
            : 1
          : undefined;
        w.checkpointSnapshot = {
          levelIndex: w.levelIndex,
          waveIndex: w.clearedWaves,
          checkpointX: cp.x,
          clearedWaves: w.clearedWaves,
          bossStage: cpBossStage,
          boss1Defeated: isL5 ? cp.x >= 1800 || w.boss1Defeated : undefined,
          upgrades: {...w.upgrades},
          coins: w.coinsCollected,
          ammo: {...w.ammo},
          equippedWeapon: w.equippedWeapon,
          maxHp: p.maxHp,
          score: w.score,
          elapsedSec: w.elapsedSec,
          brokenCrateIds: w.crates.filter((c) => c.broken).map((c) => c.id),
          claimedRelicIds: [...w.claimedRelicIds],
        };
      }
    }

    // --- Update Hidden Secret Chamber & Permanent Upgrade Relic ---
    {
      const sc = w.secretChamber;
      if (sc.wallRect && sc.wallRect.hitFlashTimer > 0) {
        sc.wallRect.hitFlashTimer = Math.max(0, sc.wallRect.hitFlashTimer - dt);
      }
      if (secretRelicRendererRef.current) {
        sc.relicAnimState = secretRelicRendererRef.current.getNextState(
          sc.relicAnimState,
          dt,
        );
      }
      const insideChamber =
        (!sc.wallRect || sc.wallRect.broken) &&
        p.x >= sc.x - 10 &&
        p.x <= sc.x + sc.width + 10 &&
        p.y >= sc.y - 10 &&
        p.y <= sc.y + sc.height + 24;
      if (insideChamber && !sc.revealed) {
        sc.revealed = true;
        if (!sc.visitedBannerShown) {
          sc.visitedBannerShown = true;
          w.secretBannerText = 'SECRET FOUND!';
          w.secretBannerTimer = 2.4;
          gameAudio.playSecretFoundChime();
          spawnParticles(w, sc.x + sc.width * 0.5, sc.y + sc.height * 0.5, 22, {
            colors: ['#ffd166', '#5eead4', '#ffffff'],
            speedMin: 80,
            speedMax: 240,
            sizeMin: 4,
            sizeMax: 8,
            gravity: -40,
            ttlMin: 0.3,
            ttlMax: 0.72,
            shape: 'spark',
          });
        }
        if (!sc.coinsSpawned) {
          sc.coinsSpawned = true;
          for (const cx of sc.coinsX) {
            spawnCoins(w, cx, sc.coinsY, 1);
          }
        }
        if (!sc.healthSpawned) {
          sc.healthSpawned = true;
          spawnHealthPack(w, sc.healthX, sc.healthY);
        }
        if (!sc.ammoSpawned) {
          sc.ammoSpawned = true;
          spawnWeaponPickup(w, sc.ammoX, sc.ammoY, sc.ammoWeapon);
          // On revisit after permanent relic was already collected, replace relic with a bonus coin burst!
          if (w.claimedRelicIds.includes(sc.relicId)) {
            spawnCoins(w, sc.relicX, sc.relicY - 22, 5);
            spawnFloatingText(
              w,
              sc.relicX,
              sc.relicY - 62,
              'BONUS COINS!',
              '#ffd166',
              1.1,
            );
          }
        }
      }
      sc.shroudAlpha = approach(sc.shroudAlpha, sc.revealed ? 0 : 1, 6, dt);

      // Collect permanent relic inside chamber (or bonus coins on replay if already claimed!)
      if (
        sc.revealed &&
        !sc.relicCollected &&
        Math.hypot(p.x - sc.relicX, p.y - 52 - (sc.relicY - 26)) < 54
      ) {
        sc.relicCollected = true;
        const meta = RELIC_META[sc.relicId];
        if (!w.claimedRelicIds.includes(sc.relicId)) {
          w.claimedRelicIds = [...w.claimedRelicIds, sc.relicId];
          saveClaimedRelics(w.claimedRelicIds);
          if (sc.relicId === 'relic_l1_sunset') {
            p.maxHp = getMaxHpForLevel(w.upgrades.maxHp, w.claimedRelicIds);
            p.hp = Math.min(p.maxHp, p.hp + 15);
          }
          w.score += 1000;
          w.secretBannerText = `${meta.name.toUpperCase()}: ${meta.bonusLabel}`;
          w.secretBannerTimer = 2.8;
          spawnFloatingText(
            w,
            sc.relicX,
            sc.relicY - 68,
            meta.bonusLabel,
            '#ffd166',
            1.35,
          );
          spawnParticles(w, sc.relicX, sc.relicY - 28, 28, {
            colors: ['#ffffff', '#ffd166', '#5eead4', '#14b8a6'],
            speedMin: 110,
            speedMax: 320,
            sizeMin: 5,
            sizeMax: 10,
            gravity: 160,
            ttlMin: 0.35,
            ttlMax: 0.85,
            shape: 'spark',
          });
          gameAudio.playLevelUpStinger();
          syncHudFromWorld(w, true);
        }
      }
    }

    // --- Auto-Grab Check (walk into a stunned grabbable enemy while grounded & idle/running) ---
    if (
      p.isGrounded &&
      p.hurtTimer <= 0 &&
      p.dashTimer <= 0 &&
      p.attackKind === 'none' &&
      p.grabbedEnemyId === null
    ) {
      for (const g of w.guards) {
        if (
          g.state === 'stunned' &&
          g.grabbable &&
          Math.abs(p.x - g.x) < 54 &&
          Math.abs(p.y - g.y) < 52
        ) {
          p.grabbedEnemyId = g.id;
          p.grabHoldTimer = getConfig('enemyGrabHoldMaxSec');
          p.grabPromptTimer = 1.4;
          p.chargeTimer = 0;
          p.chargeReadyChimed = false;
          p.facing = g.x >= p.x ? 'right' : 'left';
          g.state = 'grabbed';
          g.vx = 0;
          g.vy = 0;
          g.facing = p.facing;
          setGuardAnim(g, 'hurt', true);
          gameAudio.playTone({
            type: 'triangle',
            freq: 200,
            freqTo: 360,
            dur: 0.08,
            gain: 0.14,
          });
          break;
        }
      }
    }

    // --- Check Player Attack Hitbox vs Guards & Crates ---
    const atkBox = getPlayerAttackBox(
      p,
      getPunchDamageMultiplier(w.upgrades.punchDmg, w.claimedRelicIds),
    );
    const activeWindow =
      p.attackKind === 'air_kick' ||
      p.attackKind === 'power_attack' ||
      (p.attackTimer > 0 &&
        p.attackTimer < p.attackDuration * 0.85 &&
        p.attackTimer > p.attackDuration * 0.12);

    if (atkBox && activeWindow) {
      // Hit guards
      for (const g of w.guards) {
        if (
          g.state === 'death' ||
          g.state === 'grabbed' ||
          g.state === 'thrown' ||
          p.attackHitIds.has(g.id)
        ) {
          continue;
        }
        const gx = g.x - g.hitboxW / 2;
        const gy = g.y - g.hitboxH;
        if (rectsOverlap(atkBox.x, atkBox.y, atkBox.w, atkBox.h, gx, gy, g.hitboxW, g.hitboxH)) {
          p.attackHitIds.add(g.id);
          const knockDir =
            p.attackKind === 'power_attack'
              ? g.x >= p.x
                ? 1
                : -1
              : p.x <= g.x
                ? 1
                : -1;
          const hittingFromFront =
            (p.x < g.x && g.facing === 'left') ||
            (p.x > g.x && g.facing === 'right');

          // Shield Guard front riot shield block / break logic
          if (
            g.kind === 'shield_guard' &&
            g.shieldIntact &&
            hittingFromFront &&
            g.state !== 'stunned'
          ) {
            if (p.attackKind === 'power_attack') {
              // SHATTER THE SHIELD!
              g.shieldIntact = false;
              g.hp -= atkBox.dmg;
              g.hitFlashTimer = 0.18;
              g.vx = knockDir * 240;
              g.vy = -180;
              w.comboCount += 1;
              w.comboDisplayTimer = 2.0;
              w.hitStopTimer = 0.13;
              addShake(w, 12, 0.24);
              spawnParticles(w, g.x - knockDir * 16, g.y - 68, 22, {
                colors: ['#cbd5e1', '#94a3b8', '#ffd166', '#ffffff'],
                speedMin: 160,
                speedMax: 420,
                sizeMin: 5,
                sizeMax: 11,
                gravity: 680,
                ttlMin: 0.3,
                ttlMax: 0.65,
                shape: 'rect',
              });
              spawnShockwave(w, g.x, g.y - 60, 120, 42, '#ffd166', 0.32, 6);
              spawnFloatingText(
                w,
                g.x,
                g.y - g.hitboxH - 28,
                'SHIELD BREAK!',
                '#ffd166',
                1.35,
              );
              spawnFloatingText(
                w,
                g.x,
                g.y - g.hitboxH - 4,
                `${atkBox.dmg}!`,
                '#5eead4',
                1.25,
              );
              gameAudio.playChiptuneExplosion();
              gameAudio.playSwordClash();
              if (g.hp <= 0) {
                defeatEnemy(w, g);
              } else {
                enterEnemyStun(w, g, 'STUN!');
              }
              continue;
            } else {
              // BLOCKED!
              g.vx = knockDir * 70;
              p.vx = -knockDir * 150;
              w.hitStopTimer = 0.05;
              addShake(w, 3, 0.07);
              spawnParticles(w, g.x - knockDir * 22, g.y - 68, 9, {
                colors: ['#e2e8f0', '#94a3b8', '#ffffff'],
                speedMin: 140,
                speedMax: 280,
                sizeMin: 3,
                sizeMax: 6,
                gravity: 340,
                ttlMin: 0.14,
                ttlMax: 0.28,
                shape: 'spark',
              });
              spawnFloatingText(
                w,
                g.x,
                g.y - g.hitboxH - 12,
                'BLOCKED',
                '#e2e8f0',
                0.98,
              );
              gameAudio.playSwordClash();
              if (p.attackKind === 'air_kick') {
                p.vy = getConfig('airKickBounceForce');
                p.vx = -knockDir * 190;
                p.attackKind = 'none';
                p.attackTimer = 0;
              }
              continue;
            }
          }

          const armored = isGuardArmored(g);
          const isPower = p.attackKind === 'power_attack';
          const canInterrupt =
            isPower ||
            (g.kind !== 'heavy_enforcer' &&
              (p.attackKind === 'kick' || p.attackKind === 'air_kick'));
          const armorHeld = armored && !canInterrupt;

          // Airborne juggle bonus!
          const isAirJuggleHit =
            !armorHeld &&
            g.y < groundY - 12 &&
            (g.state === 'hurt' || g.isAirborneJuggle);
          const finalDmg =
            atkBox.dmg + (isAirJuggleHit ? getConfig('airJuggleBonusDmg') : 0);

          g.hp -= finalDmg;
          g.hitFlashTimer = armorHeld ? 0.08 : 0.13;
          const backHitMult = !hittingFromFront ? 1.5 : 1;
          if (!armorHeld) {
            g.stunBuildup += atkBox.stunAdd * backHitMult;
          }

          if (armorHeld && g.hp > 0) {
            g.armorHitFlashTimer = 0.16;
          } else {
            g.hasHitPlayer = false;
            g.vx = knockDir * atkBox.knockX;
            if (p.attackKind === 'high_kick') {
              // Launch non-heavy enemies high into the air for juggling!
              g.vy =
                g.kind === 'heavy_enforcer'
                  ? -270
                  : getConfig('highKickLaunchVy');
              g.isAirborneJuggle = g.kind !== 'heavy_enforcer';
            } else if (isAirJuggleHit) {
              g.vy = Math.min(g.vy, getConfig('airJuggleBounceVy'));
              g.vx = knockDir * 145;
              g.isAirborneJuggle = true;
            } else if (atkBox.heavy) {
              g.vy =
                g.kind === 'heavy_enforcer' && !isPower
                  ? 0
                  : g.kind === 'heavy_enforcer'
                    ? -180
                    : atkBox.knockY;
            }
            if (!isAirJuggleHit) {
              g.facing = knockDir === 1 ? 'left' : 'right';
            }
          }

          // Combo & Juice
          w.comboCount += 1;
          w.comboDisplayTimer = 2.0;
          w.hitStopTimer = armorHeld
            ? getConfig('hitStopLightSec') * 0.72
            : isPower
              ? 0.12
              : atkBox.heavy
                ? getConfig('hitStopHeavySec')
                : getConfig('hitStopLightSec');
          addShake(
            w,
            armorHeld ? 3.5 : isPower ? 12 : atkBox.heavy ? 9 : 4,
            armorHeld ? 0.08 : isPower ? 0.24 : atkBox.heavy ? 0.18 : 0.09,
          );

          const hitX = (p.x + g.x) / 2 + knockDir * 10;
          const hitY = g.y - g.hitboxH * 0.58;
          spawnParticles(
            w,
            hitX,
            hitY,
            armorHeld ? 10 : isPower ? 18 : atkBox.heavy ? 14 : 8,
            {
              colors: armorHeld
                ? ['#ffffff', '#ffe066', '#f4a340']
                : isAirJuggleHit
                  ? ['#5eead4', '#ffd166', '#ffffff']
                  : atkBox.heavy
                    ? ['#fff7e0', '#ffd166', '#5eead4', '#f4a340']
                    : ['#fff7e0', '#5eead4', '#ffd166'],
              speedMin: armorHeld ? 160 : 120,
              speedMax: armorHeld ? 340 : atkBox.heavy ? 360 : 240,
              sizeMin: armorHeld ? 4 : 4,
              sizeMax: armorHeld ? 8 : isPower ? 10 : atkBox.heavy ? 9 : 6,
              gravity: armorHeld ? 240 : 300,
              ttlMin: 0.14,
              ttlMax: armorHeld ? 0.28 : 0.34,
              shape: 'spark',
            },
          );
          spawnFloatingText(
            w,
            g.x + (Math.random() - 0.5) * 18,
            g.y - g.hitboxH - 8,
            isAirJuggleHit
              ? `AIR ${finalDmg}!`
              : atkBox.heavy
                ? `${finalDmg}!`
                : `${finalDmg}`,
            armorHeld
              ? '#ffe066'
              : isAirJuggleHit
                ? '#5eead4'
                : isPower
                  ? '#ffd166'
                  : atkBox.heavy
                    ? '#ffd166'
                    : '#fff7e0',
            isPower ? 1.45 : isAirJuggleHit ? 1.25 : atkBox.heavy ? 1.32 : 1.0,
          );

          if (armorHeld && g.hp > 0) {
            gameAudio.playSwordClash();
          } else if (isAirJuggleHit) {
            gameAudio.playTone({
              type: 'triangle',
              freq: 520 + Math.min(280, w.comboCount * 40),
              freqTo: 780,
              dur: 0.1,
              gain: 0.11,
            });
            gameAudio.playMeleePunch();
          } else if (isPower || atkBox.heavy) {
            gameAudio.playShieldBlock();
          } else {
            gameAudio.playMeleePunch();
          }

          // Air kick pogo bounce!
          if (p.attackKind === 'air_kick') {
            p.vy = getConfig('airKickBounceForce');
            p.vx = -knockDir * 160;
            p.attackKind = 'none';
            p.attackTimer = 0;
          }

          if (g.hp <= 0) {
            defeatEnemy(w, g);
          } else if (!armorHeld) {
            g.armorHitFlashTimer = 0;
            // Grounded enemies hitting stun threshold immediately enter stunned state
            if (
              g.y >= groundY - 6 &&
              p.attackKind !== 'high_kick' &&
              p.attackKind !== 'kick' &&
              g.stunBuildup >= 100
            ) {
              enterEnemyStun(w, g);
            } else {
              g.state = 'hurt';
              g.stateTimer =
                p.attackKind === 'high_kick'
                  ? 0.72
                  : isAirJuggleHit
                    ? 0.56
                    : atkBox.heavy
                      ? 0.44
                      : 0.3;
              g.stateDuration = g.stateTimer;
              setGuardAnim(g, 'hurt', true);
            }
          }
        }
      }

      // Hit wooden crates
      for (const c of w.crates) {
        if (c.broken || p.attackHitIds.has(c.id)) continue;
        const cx = c.x - c.size / 2;
        const cy = c.y - c.size;
        if (rectsOverlap(atkBox.x, atkBox.y, atkBox.w, atkBox.h, cx, cy, c.size, c.size)) {
          p.attackHitIds.add(c.id);
          const dmgHits = atkBox.heavy ? 2 : 1;
          c.hitsRemaining -= dmgHits;
          c.hitFlashTimer = 0.12;
          c.shakeTimer = 0.22;

          // Air kick bounce off crate too
          if (p.attackKind === 'air_kick') {
            p.vy = getConfig('airKickBounceForce') * 0.92;
            p.attackKind = 'none';
            p.attackTimer = 0;
          }

          if (c.hitsRemaining <= 0) {
            w.hitStopTimer = getConfig('hitStopLightSec');
            breakCrate(w, c);
          } else {
            spawnParticles(w, c.x, c.y - c.size * 0.5, 7, {
              colors: ['#c87d44', '#8f5228', '#f4a340'],
              speedMin: 80,
              speedMax: 210,
              sizeMin: 4,
              sizeMax: 9,
              gravity: 720,
              ttlMin: 0.22,
              ttlMax: 0.45,
              shape: 'rect',
            });
            gameAudio.playMeleePunch();
          }
        }
      }

      // Hit Boss 1: Water Warden
      if (
        w.warden &&
        w.warden.active &&
        !w.warden.defeated &&
        !p.attackHitIds.has('boss_warden')
      ) {
        const wd = w.warden;
        if (
          rectsOverlap(
            atkBox.x,
            atkBox.y,
            atkBox.w,
            atkBox.h,
            wd.x - wd.hitboxW / 2,
            wd.y - wd.hitboxH,
            wd.hitboxW,
            wd.hitboxH,
          )
        ) {
          p.attackHitIds.add('boss_warden');
          applyDamageToWarden(w, atkBox.dmg, atkBox.heavy);
          if (p.attackKind === 'air_kick') {
            p.vy = getConfig('airKickBounceForce');
            p.vx = (p.x <= wd.x ? -1 : 1) * 180;
            p.attackKind = 'none';
            p.attackTimer = 0;
          }
        }
      }

      // Hit Boss 2: Band Leader
      if (
        w.bandLeader &&
        w.bandLeader.active &&
        !w.bandLeader.defeated &&
        !p.attackHitIds.has('boss_band_leader')
      ) {
        const bl = w.bandLeader;
        if (
          rectsOverlap(
            atkBox.x,
            atkBox.y,
            atkBox.w,
            atkBox.h,
            bl.x - bl.hitboxW / 2,
            bl.y - bl.hitboxH,
            bl.hitboxW,
            bl.hitboxH,
          )
        ) {
          p.attackHitIds.add('boss_band_leader');
          const kDir: 1 | -1 = bl.x >= p.x ? 1 : -1;
          const canStagger =
            p.attackKind === 'power_attack' ||
            p.attackKind === 'kick' ||
            p.attackKind === 'air_kick' ||
            p.attackKind === 'high_kick';
          applyDamageToBandLeader(w, atkBox.dmg, kDir, canStagger);
          if (p.attackKind === 'air_kick') {
            p.vy = getConfig('airKickBounceForce');
            p.vx = -kDir * 170;
            p.attackKind = 'none';
            p.attackTimer = 0;
          }
        }
      }

      // Hit secret breakable wall panel
      const scWall = w.secretChamber.wallRect;
      if (
        scWall &&
        !scWall.broken &&
        !p.attackHitIds.has('secret_wall') &&
        rectsOverlap(
          atkBox.x,
          atkBox.y,
          atkBox.w,
          atkBox.h,
          scWall.x,
          scWall.y,
          scWall.w,
          scWall.h,
        )
      ) {
        p.attackHitIds.add('secret_wall');
        scWall.hp -= atkBox.heavy ? 2 : 1;
        scWall.hitFlashTimer = 0.14;
        if (scWall.hp <= 0) {
          scWall.broken = true;
          addShake(w, 8, 0.18);
          spawnParticles(
            w,
            scWall.x + scWall.w * 0.5,
            scWall.y + scWall.h * 0.5,
            22,
            {
              colors: ['#9e4736', '#e2a86b', '#5eead4', '#ffd166'],
              speedMin: 100,
              speedMax: 320,
              sizeMin: 5,
              sizeMax: 12,
              gravity: 780,
              ttlMin: 0.35,
              ttlMax: 0.72,
              shape: 'rect',
            },
          );
          spawnFloatingText(
            w,
            scWall.x + scWall.w * 0.5,
            scWall.y - 12,
            'SECRET OPEN!',
            '#5eead4',
            1.2,
          );
          gameAudio.playSecretFoundChime();
        } else {
          spawnParticles(
            w,
            scWall.x + scWall.w * 0.5,
            scWall.y + scWall.h * 0.5,
            8,
            {
              colors: ['#9e4736', '#e2a86b', '#ffd166'],
              speedMin: 60,
              speedMax: 180,
              sizeMin: 4,
              sizeMax: 8,
              gravity: 720,
              ttlMin: 0.2,
              ttlMax: 0.45,
              shape: 'rect',
            },
          );
          gameAudio.playCrumbleCreak();
        }
      }
    }

    const currentLevelDef = LEVELS[w.levelIndex] ?? LEVELS[0];
    // --- Level 5: Control Room Boss Triggers ---
    if (currentLevelDef.isBossLevel) {
      if (!w.boss1Defeated && !w.warden && p.x >= B1_TRIGGER_X) {
        if (!w.checkpointSnapshot) {
          w.checkpointSnapshot = {
            levelIndex: w.levelIndex,
            waveIndex: 0,
            checkpointX: 370,
            clearedWaves: 0,
            bossStage: 1,
            boss1Defeated: false,
            upgrades: {...w.upgrades},
            coins: w.coinsCollected,
            ammo: {...w.ammo},
            equippedWeapon: w.equippedWeapon,
            maxHp: p.maxHp,
            score: w.score,
            elapsedSec: w.elapsedSec,
            brokenCrateIds: w.crates.filter((c) => c.broken).map((c) => c.id),
            claimedRelicIds: [...w.claimedRelicIds],
          };
        }
        w.warden = createWardenBoss(groundY);
        w.bossStage = 1;
        w.waveLocked = true;
        w.showGoArrow = false;
        w.cameraMinX = B1_ARENA_MIN_X;
        w.cameraMaxX = B1_ARENA_MAX_X;
        w.waveBannerText = 'BOSS 1: WATER WARDEN';
        w.waveBannerTimer = 2.0;
        showTaraTipRef.current(currentLevelDef.taraTipStart);
        gameAudio.playBossPhaseHorn();
        syncHudFromWorld(w, true);
      } else if (
        w.boss1Defeated &&
        !w.boss2Defeated &&
        !w.bandLeader &&
        p.x >= B2_TRIGGER_X
      ) {
        if (!w.checkpointSnapshot || (w.checkpointSnapshot.bossStage ?? 1) < 2) {
          w.checkpointSnapshot = {
            levelIndex: w.levelIndex,
            waveIndex: 1,
            checkpointX: 2040,
            clearedWaves: 1,
            bossStage: 2,
            boss1Defeated: true,
            upgrades: {...w.upgrades},
            coins: w.coinsCollected,
            ammo: {...w.ammo},
            equippedWeapon: w.equippedWeapon,
            maxHp: p.maxHp,
            score: w.score,
            elapsedSec: w.elapsedSec,
            brokenCrateIds: w.crates.filter((c) => c.broken).map((c) => c.id),
            claimedRelicIds: [...w.claimedRelicIds],
          };
        }
        w.bandLeader = createBandLeaderBoss(groundY);
        w.bossStage = 2;
        w.waveLocked = true;
        w.showGoArrow = false;
        w.cameraMinX = B2_ARENA_MIN_X;
        w.cameraMaxX = B2_ARENA_MAX_X;
        w.waveBannerText = 'BOSS 2: BAND LEADER';
        w.waveBannerTimer = 2.0;
        showTaraTipRef.current(currentLevelDef.taraTipHazard);
        gameAudio.playBossPhaseHorn();
        syncHudFromWorld(w, true);
      }
    }

    if (
      !currentLevelDef.isBossLevel &&
      !w.waveActive &&
      w.waveIndex >= w.clearedWaves &&
      w.waveIndex < currentLevelDef.waves.length
    ) {
      const nextWave = currentLevelDef.waves[w.waveIndex];
      if (nextWave && p.x >= nextWave.triggerX) {
        triggerWaveLock(w, w.waveIndex);
        if (w.waveIndex === 1 && !w.hazardTipShown) {
          w.hazardTipShown = true;
          showTaraTipRef.current(currentLevelDef.taraTipHazard);
        }
        syncHudFromWorld(w, true);
        setGameState((prev) => ({
          ...prev,
          level: w.levelIndex + 1,
          score: w.score,
        }));
      }
    }

    if (w.waveActive) {
      for (let i = w.pendingSpawns.length - 1; i >= 0; i--) {
        w.pendingSpawns[i].delayLeft -= dt;
        if (w.pendingSpawns[i].delayLeft <= 0) {
          const sp = w.pendingSpawns.splice(i, 1)[0];
          spawnGuard(w, sp.x, sp.kind, sp.isCaptain);
        }
      }

      const aliveGuards = w.guards.filter((g) => g.state !== 'death').length;
      if (w.pendingSpawns.length === 0 && aliveGuards === 0) {
        w.waveActive = false;
        w.waveLocked = false;
        w.projectiles = [];
        w.clearedWaves = w.waveIndex + 1;
        const bonus = getConfig('waveClearBonus');
        w.score += bonus;
        spawnFloatingText(
          w,
          p.x,
          p.y - 140,
          `WAVE CLEAR +${bonus}`,
          '#ffd166',
          1.25,
        );

        if (w.waveIndex >= currentLevelDef.waves.length - 1) {
          // Unlock walkout runway to the end-of-level Exit Gate before Outro cutscene!
          w.waveIndex = currentLevelDef.waves.length;
          w.levelExitUnlocked = true;
          w.cameraMinX = 0;
          w.cameraMaxX = w.worldWidth;
          w.waveBannerText = `${currentLevelDef.clearBannerText}`;
          w.waveBannerTimer = 2.6;
          w.showGoArrow = true;
          w.windPhase = 'calm';
          showTaraTipRef.current(currentLevelDef.taraTipExit);
          gameAudio.playLevelUpStinger();
        } else {
          w.playerProjectiles = [];
          w.waveIndex += 1;
          w.cameraMinX = currentLevelDef.waves[w.waveIndex - 1]?.arenaMinX ?? 0;
          w.cameraMaxX = w.worldWidth;
          w.waveBannerText = 'WAVE CLEAR!';
          w.waveBannerTimer = 1.1;
          w.showGoArrow = false;
          w.shopDelayTimer = 0.8;
          const heal = Math.min(getConfig('waveClearHeal'), p.maxHp - p.hp);
          if (heal > 0) {
            p.hp += heal;
            spawnFloatingText(w, p.x, p.y - 110, `+${heal} HP`, '#22c55e', 1.05);
          }
          gameAudio.playLevelUpStinger();
        }
      }
    }

    // End-of-Level Exit Gate Trigger (Level 5 Dam Console opens Final Choice!)
    if (
      w.levelExitUnlocked &&
      !w.exitTriggered &&
      w.outroCutsceneTimer <= 0 &&
      w.deathDelayTimer <= 0 &&
      p.x >= currentLevelDef.exitX
    ) {
      w.exitTriggered = true;
      w.showGoArrow = false;
      w.playerProjectiles = [];
      w.waveBannerText = '';
      w.waveBannerTimer = 0;
      setPlayerAnim(p, 'idle');

      if (currentLevelDef.isBossLevel) {
        w.choiceTriggered = true;
        spawnParticles(w, currentLevelDef.exitX, groundY - 82, 26, {
          colors: ['#ffffff', '#5eead4', '#ffd166', '#14b8a6'],
          speedMin: 100,
          speedMax: 300,
          sizeMin: 5,
          sizeMax: 10,
          gravity: 140,
          ttlMin: 0.28,
          ttlMax: 0.65,
          shape: 'spark',
        });
        setClearedLevels((prev) => {
          const nc = Array.from(new Set([...prev, 5]));
          saveClearedLevels(nc);
          return nc;
        });
        syncHudFromWorld(w, true);
        setIsChoiceOpen(true);
        gameAudio.playLevelUpStinger();
      } else {
        w.outroCutsceneTimer = 0.52;

        // Persist level unlock & carry-over loadout immediately upon reaching the exit
        const clearedId = currentLevelDef.id;
        const nextLevelId = Math.min(TOTAL_LEVELS, clearedId + 1);
        if (clearedId < TOTAL_LEVELS) {
          const maxHp = getMaxHpForLevel(w.upgrades.maxHp, w.claimedRelicIds);
          const respiteHeal = getConfig('levelTransitionHeal');
          saveLevelEntryLoadout(nextLevelId, {
            coins: w.coinsCollected,
            upgrades: {...w.upgrades},
            ammo: {...w.ammo},
            equippedWeapon: w.equippedWeapon,
            maxHp,
            hp: clamp(Math.ceil(p.hp) + respiteHeal, 1, maxHp),
            score: w.score,
          });
          setUnlockedLevel((prev) => {
            const nu = Math.max(prev, nextLevelId);
            saveUnlockedLevel(nu);
            return nu;
          });
        }
        setClearedLevels((prev) => {
          const nc = Array.from(new Set([...prev, clearedId]));
          saveClearedLevels(nc);
          return nc;
        });
        spawnParticles(w, currentLevelDef.exitX, groundY - 76, 22, {
          colors: ['#ffffff', '#ffd166', '#5eead4', '#14b8a6'],
          speedMin: 120,
          speedMax: 340,
          sizeMin: 5,
          sizeMax: 10,
          gravity: 220,
          ttlMin: 0.28,
          ttlMax: 0.58,
          shape: 'spark',
        });
        spawnFloatingText(
          w,
          currentLevelDef.exitX,
          groundY - 156,
          clearedId === 4 ? 'TARA!' : 'EXIT!',
          '#ffd166',
          1.35,
        );
        gameAudio.playConfirmSelect();
      }
    }

    // Helper to apply damage to Veer consistently from melee, pebble, or slam
    const damagePlayer = (
      rawDmg: number,
      knockDir: 1 | -1,
      knockX = 240,
      knockY = -170,
    ) => {
      if (
        p.hp <= 0 ||
        w.deathDelayTimer > 0 ||
        w.victoryDelayTimer > 0 ||
        p.invulnTimer > 0
      ) {
        return;
      }
      const dmg = assistOnRef.current
        ? Math.max(4, Math.round(rawDmg * 0.72))
        : rawDmg;
      p.hp = Math.max(0, p.hp - dmg);
      p.hurtTimer = 0.28;
      p.invulnTimer = getConfig('playerInvulnSec');
      p.hitFlashTimer = 0.14;
      p.attackKind = 'none';
      p.attackTimer = 0;
      p.chargeTimer = 0;
      p.chargeReadyChimed = false;
      p.vx = knockDir * knockX;
      p.vy = knockY;
      p.isGrounded = false;
      if (p.grabbedEnemyId !== null) {
        const held = w.guards.find((eg) => eg.id === p.grabbedEnemyId);
        if (held && held.state === 'grabbed') {
          held.state = 'approach';
          held.y = groundY;
          held.stunBuildup = 0;
        }
        p.grabbedEnemyId = null;
      }
      w.comboCount = 0;
      w.comboDisplayTimer = 0;
      w.hitStopTimer = 0.06;
      addShake(w, 8, 0.18);
      setPlayerAnim(p, 'hurt', true);
      spawnParticles(w, p.x, p.y - 68, 10, {
        colors: ['#ef4444', '#ffd166', '#fff7e0'],
        speedMin: 100,
        speedMax: 260,
        sizeMin: 4,
        sizeMax: 8,
        gravity: 340,
        ttlMin: 0.16,
        ttlMax: 0.34,
        shape: 'spark',
      });
      spawnFloatingText(w, p.x, p.y - 118, `-${dmg}`, '#ef4444', 1.2);
      gameAudio.playGeneralDamage();

      if (p.hp <= 0) {
        w.deathDelayTimer = 1.05;
        setPlayerAnim(p, 'death', true);
      }
    };

    // --- BOSS 1: Water Warden (Giant Pump Machine) AI & Hazards ---
    if (w.warden && w.warden.active) {
      const wd = w.warden;
      if (wd.hitFlashTimer > 0) wd.hitFlashTimer = Math.max(0, wd.hitFlashTimer - dt);
      if (wd.armorClinkTimer > 0) {
        wd.armorClinkTimer = Math.max(0, wd.armorClinkTimer - dt);
      }
      // Smooth delayed drain trail on boss health bar
      wd.displayHp = wd.displayHp > wd.hp ? Math.max(wd.hp, wd.displayHp - 135 * dt) : wd.hp;

      // Subtle shoulder steam wisps
      wd.steamTimer -= dt;
      if (wd.steamTimer <= 0 && !wd.defeated) {
        wd.steamTimer = wd.state === 'exposed' ? 0.08 : 0.22;
        spawnParticles(w, wd.x + (Math.random() < 0.5 ? -56 : 56), wd.y - 178, 1, {
          colors: wd.state === 'exposed' ? ['#67e8f9', '#ffffff'] : ['#e2e8f0', '#94a3b8'],
          speedMin: 30,
          speedMax: 75,
          sizeMin: 5,
          sizeMax: 11,
          gravity: -90,
          ttlMin: 0.35,
          ttlMax: 0.65,
          angleCenter: -Math.PI / 2,
          spread: 0.6,
          shape: 'circle',
        });
      }

      if (wd.state === 'death') {
        wd.deathTimer -= dt;
        wd.explosionTick -= dt;
        if (wd.explosionTick <= 0 && wd.deathTimer > 0.15) {
          wd.explosionTick = 0.24;
          spawnParticles(
            w,
            wd.x + (Math.random() - 0.5) * 140,
            wd.y - 50 - Math.random() * 110,
            14,
            {
              colors: ['#ffffff', '#ffd166', '#f97316', '#5eead4'],
              speedMin: 90,
              speedMax: 300,
              sizeMin: 5,
              sizeMax: 12,
              gravity: 280,
              ttlMin: 0.24,
              ttlMax: 0.52,
              shape: 'spark',
            },
          );
          addShake(w, 8, 0.16);
          gameAudio.playChiptuneExplosion();
        }
        if (wd.deathTimer <= 0 && !wd.defeated) {
          wd.defeated = true;
          wd.active = false;
          w.boss1Defeated = true;
          w.bossStage = 2;
          w.waveLocked = false;
          w.cameraMinX = 0;
          w.cameraMaxX = w.worldWidth;
          w.showGoArrow = true;
          spawnCoins(w, wd.x, wd.y - 36, 35);
          spawnHealthPack(w, wd.x - 56, wd.y - 42);
          spawnWeaponPickup(
            w,
            wd.x + 56,
            wd.y - 42,
            WEAPON_ORDER[Math.floor(Math.random() * WEAPON_ORDER.length)],
          );
          w.waveBannerText = 'WATER WARDEN DEFEATED!';
          w.waveBannerTimer = 2.0;
          w.shopDelayTimer = 1.65;
          showTaraTipRef.current(currentLevelDef.taraTipHazard);
          gameAudio.playLevelUpStinger();
          syncHudFromWorld(w, true);
        }
      } else {
        const isP2 = wd.phase === 2;
        wd.stateTimer -= dt;
        const speedMult = isP2 ? 1.18 : 1.0;

        if (wd.state === 'idle' || wd.state === 'walk') {
          wd.facing = p.x >= wd.x ? 'right' : 'left';
          const dist = Math.abs(p.x - wd.x);
          if (dist > 290 && wd.nextAttack === 'slam') {
            wd.state = 'walk';
            wd.vx = (p.x >= wd.x ? 1 : -1) * 115 * speedMult;
            wd.x = clamp(wd.x + wd.vx * dt, B1_ARENA_MIN_X + 120, B1_ARENA_MAX_X - 120);
            wd.animState = {
              ...wd.animState,
              currentAction: 'walk',
            };
          } else {
            wd.vx = 0;
            wd.animState = {...wd.animState, currentAction: 'idle'};
          }

          if (wd.stateTimer <= 0) {
            wd.state = 'wind_up';
            wd.slamExecuted = false;
            wd.waveLaunched = false;
            wd.waveSecondLaunched = false;
            wd.pipesDropped = false;
            wd.facing = p.x >= wd.x ? 'right' : 'left';
            if (wd.nextAttack === 'slam') {
              wd.stateDuration = isP2 ? 0.8 : 0.95;
              wd.slamZoneMinX = Math.max(B1_ARENA_MIN_X + 20, wd.x - 245);
              wd.slamZoneMaxX = Math.min(B1_ARENA_MAX_X - 20, wd.x + 245);
              gameAudio.playTone({
                type: 'sawtooth',
                freq: 160,
                freqTo: 75,
                dur: 0.25,
                gain: 0.1,
              });
            } else if (wd.nextAttack === 'wave') {
              wd.stateDuration = isP2 ? 0.72 : 0.85;
              gameAudio.playTone({
                type: 'sine',
                freq: 220,
                freqTo: 480,
                dur: 0.35,
                gain: 0.08,
              });
            } else {
              wd.stateDuration = isP2 ? 0.78 : 0.92;
              // Always leave generous horizontal gaps across the arena!
              const baseSlots = [
                B1_ARENA_MIN_X + 150,
                B1_ARENA_MIN_X + 430,
                B1_ARENA_MIN_X + 710,
                B1_ARENA_MIN_X + 990,
                B1_ARENA_MIN_X + 1140,
              ];
              const offset = Math.round((Math.random() - 0.5) * 90);
              const picks = [baseSlots[0], baseSlots[2], baseSlots[4]];
              wd.pipeDropXs = picks.map((sx) =>
                clamp(sx + offset, B1_ARENA_MIN_X + 80, B1_ARENA_MAX_X - 80),
              );
              gameAudio.playPipeWarning();
            }
            wd.stateTimer = wd.stateDuration;
            wd.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
          }
        } else if (wd.state === 'wind_up') {
          if (wd.stateTimer <= 0) {
            if (wd.nextAttack === 'slam') {
              wd.state = 'slam';
              wd.stateDuration = 0.62;
              wd.stateTimer = wd.stateDuration;
              wd.animState = {currentAction: 'slam', currentFrame: 0, timer: 0};
            } else if (wd.nextAttack === 'wave') {
              wd.state = 'wave_attack';
              wd.stateDuration = isP2 ? 0.95 : 0.68;
              wd.stateTimer = wd.stateDuration;
              wd.animState = {currentAction: 'wave_attack', currentFrame: 0, timer: 0};
            } else {
              wd.state = 'pipe_drop';
              wd.stateDuration = 0.75;
              wd.stateTimer = wd.stateDuration;
              wd.animState = {currentAction: 'slam', currentFrame: 0, timer: 0};
            }
          }
        } else if (wd.state === 'slam') {
          if (!wd.slamExecuted && wd.stateTimer <= 0.34) {
            wd.slamExecuted = true;
            addShake(w, 13, 0.3);
            gameAudio.playPistonSlam();
            spawnShockwave(w, wd.x, groundY - 2, 260, 32, '#f97316', 0.44, 8);
            spawnShockwave(w, wd.x, groundY - 2, 180, 22, '#ffd166', 0.32, 6);
            spawnParticles(w, wd.x, groundY - 8, 26, {
              colors: ['#ffd166', '#f97316', '#cbd5e1', '#140b18'],
              speedMin: 120,
              speedMax: 360,
              sizeMin: 6,
              sizeMax: 14,
              gravity: 580,
              ttlMin: 0.25,
              ttlMax: 0.6,
              angleCenter: -Math.PI / 2,
              spread: 2.5,
              shape: 'circle',
            });
            if (
              p.y >= groundY - 38 &&
              p.x >= wd.slamZoneMinX &&
              p.x <= wd.slamZoneMaxX
            ) {
              const dir: 1 | -1 = p.x >= wd.x ? 1 : -1;
              damagePlayer(getConfig('bossWardenSlamDamage'), dir, 300, -280);
            }
          }
          if (wd.stateTimer <= 0) {
            wd.state = 'exposed';
            wd.stateDuration = isP2 ? 2.4 : 3.0;
            wd.stateTimer = wd.stateDuration;
            wd.animState = {currentAction: 'exposed', currentFrame: 0, timer: 0};
            gameAudio.playCoreExposeVent();
          }
        } else if (wd.state === 'wave_attack') {
          const dir: 1 | -1 = wd.facing === 'right' ? 1 : -1;
          const waveH = getConfig('assetWaterWaveHeight');
          const waveW = Math.round(waveH * getConfig('assetWaterWaveAspectRatio'));
          if (!wd.waveLaunched && wd.stateTimer <= wd.stateDuration - 0.14) {
            wd.waveLaunched = true;
            w.waterWaves.push({
              id: `wave_${w.bossHazIdCounter++}`,
              x: wd.x + dir * 82,
              y: groundY,
              vx: dir * (isP2 ? 415 : 350),
              width: waveW,
              height: waveH,
              dmg: getConfig('bossWardenWaveDamage'),
              hitPlayer: false,
              ttl: 3.4,
              animState: {currentAction: 'other', currentFrame: 0, timer: 0},
            });
            gameAudio.playWaterWaveRoar();
            addShake(w, 6, 0.18);
          }
          if (
            isP2 &&
            !wd.waveSecondLaunched &&
            wd.stateTimer <= wd.stateDuration - 0.62
          ) {
            wd.waveSecondLaunched = true;
            w.waterWaves.push({
              id: `wave_${w.bossHazIdCounter++}`,
              x: wd.x + dir * 82,
              y: groundY,
              vx: dir * 425,
              width: waveW,
              height: waveH,
              dmg: getConfig('bossWardenWaveDamage'),
              hitPlayer: false,
              ttl: 3.4,
              animState: {currentAction: 'other', currentFrame: 0, timer: 0},
            });
            gameAudio.playWaterWaveRoar();
          }
          if (wd.stateTimer <= 0) {
            wd.state = 'exposed';
            wd.stateDuration = isP2 ? 2.4 : 3.0;
            wd.stateTimer = wd.stateDuration;
            wd.animState = {currentAction: 'exposed', currentFrame: 0, timer: 0};
            gameAudio.playCoreExposeVent();
          }
        } else if (wd.state === 'pipe_drop') {
          if (!wd.pipesDropped) {
            wd.pipesDropped = true;
            const pipeW = getConfig('assetFallingPipeWidth');
            const pipeH = Math.round(pipeW / getConfig('assetFallingPipeAspectRatio'));
            wd.pipeDropXs.forEach((px, i) => {
              w.fallingPipes.push({
                id: `pipe_${w.bossHazIdCounter++}`,
                x: px,
                y: -60,
                vy: 0,
                rot: (i % 2 === 0 ? -1 : 1) * 0.25,
                vRot: (i % 2 === 0 ? 1 : -1) * 4.5,
                width: pipeW,
                height: pipeH,
                dmg: getConfig('bossWardenPipeDamage'),
                warningTimer: 0.72 + i * 0.14,
                maxWarning: 0.72 + i * 0.14,
                dropped: false,
                shattered: false,
                animState: {currentAction: 'other', currentFrame: i * 3, timer: 0},
              });
            });
            addShake(w, 6, 0.2);
          }
          if (wd.stateTimer <= 0) {
            wd.state = 'exposed';
            wd.stateDuration = isP2 ? 2.4 : 3.0;
            wd.stateTimer = wd.stateDuration;
            wd.animState = {currentAction: 'exposed', currentFrame: 0, timer: 0};
            gameAudio.playCoreExposeVent();
          }
        } else if (wd.state === 'exposed') {
          if (wd.stateTimer <= 0) {
            const cycle: Array<'slam' | 'wave' | 'pipes'> = ['slam', 'wave', 'pipes'];
            wd.attackCycleIdx = (wd.attackCycleIdx + 1) % cycle.length;
            wd.nextAttack = cycle[wd.attackCycleIdx];
            wd.state = 'idle';
            wd.stateDuration = isP2 ? 0.55 : 0.85;
            wd.stateTimer = wd.stateDuration;
            wd.animState = {currentAction: 'idle', currentFrame: 0, timer: 0};
          }
        }
      }

      if (wardenMechRendererRef.current) {
        wd.animState = wardenMechRendererRef.current.getNextState(
          wd.animState,
          dt,
        );
      }
    }

    // Update Rolling Water Wave Hazards
    for (let i = w.waterWaves.length - 1; i >= 0; i--) {
      const wv = w.waterWaves[i];
      wv.ttl -= dt;
      wv.x += wv.vx * dt;
      if (waterWaveRendererRef.current) {
        wv.animState = waterWaveRendererRef.current.getNextState(wv.animState, dt);
      }
      if (Math.random() < 0.5) {
        spawnParticles(w, wv.x - Math.sign(wv.vx) * 32, wv.y - 26, 1, {
          colors: ['#ecfeff', '#67e8f9', '#14b8a6'],
          speedMin: 40,
          speedMax: 110,
          sizeMin: 4,
          sizeMax: 8,
          gravity: 340,
          ttlMin: 0.2,
          ttlMax: 0.36,
          shape: 'circle',
        });
      }
      if (
        !wv.hitPlayer &&
        p.invulnTimer <= 0 &&
        p.dashTimer <= 0 &&
        rectsOverlap(
          wv.x - wv.width * 0.38,
          wv.y - wv.height * 0.72,
          wv.width * 0.76,
          wv.height * 0.72,
          p.x - p.hitboxW * 0.4,
          p.y - p.hitboxH,
          p.hitboxW * 0.8,
          p.hitboxH,
        )
      ) {
        wv.hitPlayer = true;
        damagePlayer(wv.dmg, wv.vx >= 0 ? 1 : -1, 280, -250);
      }
      if (
        wv.ttl <= 0 ||
        wv.x < B1_ARENA_MIN_X - 100 ||
        wv.x > B1_ARENA_MAX_X + 100
      ) {
        w.waterWaves.splice(i, 1);
      }
    }

    // Update Falling Overhead Steel Pipe Hazards
    for (let i = w.fallingPipes.length - 1; i >= 0; i--) {
      const fp = w.fallingPipes[i];
      if (!fp.dropped) {
        fp.warningTimer -= dt;
        if (Math.random() < 0.25) {
          spawnParticles(w, fp.x + (Math.random() - 0.5) * 44, 48, 1, {
            colors: ['#cbd5e1', '#ffd166', '#94a3b8'],
            speedMin: 15,
            speedMax: 60,
            sizeMin: 3,
            sizeMax: 6,
            gravity: 520,
            ttlMin: 0.3,
            ttlMax: 0.6,
            angleCenter: Math.PI / 2,
            spread: 0.4,
            shape: 'rect',
          });
        }
        if (fp.warningTimer <= 0) {
          fp.dropped = true;
          fp.y = 30;
          fp.vy = 220;
        }
      } else {
        fp.vy += 1480 * dt;
        fp.y += fp.vy * dt;
        fp.rot += fp.vRot * dt;
        if (fallingPipeRendererRef.current) {
          fp.animState = fallingPipeRendererRef.current.getNextState(
            fp.animState,
            dt,
          );
        }
        if (
          p.invulnTimer <= 0 &&
          p.dashTimer <= 0 &&
          rectsOverlap(
            fp.x - fp.width * 0.4,
            fp.y - fp.height * 0.5,
            fp.width * 0.8,
            fp.height,
            p.x - p.hitboxW * 0.4,
            p.y - p.hitboxH,
            p.hitboxW * 0.8,
            p.hitboxH,
          )
        ) {
          damagePlayer(fp.dmg, p.x >= fp.x ? 1 : -1, 220, -180);
          fp.shattered = true;
        }
        if (fp.y >= groundY - 12 || fp.shattered) {
          spawnParticles(w, fp.x, Math.min(groundY - 10, fp.y), 14, {
            colors: ['#94a3b8', '#f59e0b', '#cbd5e1', '#ffd166'],
            speedMin: 90,
            speedMax: 280,
            sizeMin: 4,
            sizeMax: 9,
            gravity: 680,
            ttlMin: 0.22,
            ttlMax: 0.48,
            angleCenter: -Math.PI / 2,
            spread: 2.3,
            shape: 'rect',
          });
          gameAudio.playPipeShatter();
          addShake(w, 5, 0.14);
          w.fallingPipes.splice(i, 1);
        }
      }
    }

    // --- BOSS 2: Dry Well Band Leader AI & Hazards ---
    if (w.bandLeader && w.bandLeader.active) {
      const bl = w.bandLeader;
      if (bl.hitFlashTimer > 0) bl.hitFlashTimer = Math.max(0, bl.hitFlashTimer - dt);
      bl.displayHp = bl.displayHp > bl.hp ? Math.max(bl.hp, bl.displayHp - 135 * dt) : bl.hp;
      for (let i = bl.afterimages.length - 1; i >= 0; i--) {
        bl.afterimages[i].ttl -= dt;
        if (bl.afterimages[i].ttl <= 0) bl.afterimages.splice(i, 1);
      }

      if (bl.state === 'death') {
        bl.deathTimer -= dt;
        if (bl.deathTimer <= 0 && !bl.defeated) {
          bl.defeated = true;
          bl.active = false;
          w.boss2Defeated = true;
          w.bossStage = 3;
          w.waveLocked = false;
          w.levelExitUnlocked = true;
          w.cameraMinX = 0;
          w.cameraMaxX = w.worldWidth;
          w.showGoArrow = true;
          spawnCoins(w, bl.x, bl.y - 36, 45);
          w.waveBannerText = 'BAND LEADER DEFEATED!';
          w.waveBannerTimer = 2.4;
          showTaraTipRef.current(currentLevelDef.taraTipExit);
          gameAudio.playLevelUpStinger();
          syncHudFromWorld(w, true);
        }
      } else {
        const isP2 = bl.phase === 2;
        bl.stateTimer -= dt;

        if (bl.state === 'hurt') {
          bl.vx = approach(bl.vx, 0, 10, dt);
          bl.x = clamp(bl.x + bl.vx * dt, B2_ARENA_MIN_X + 70, B2_ARENA_MAX_X - 70);
          if (bl.stateTimer <= 0) {
            bl.state = 'recover';
            bl.stateDuration = 0.25;
            bl.stateTimer = 0.25;
            bl.animState = {currentAction: 'idle', currentFrame: 0, timer: 0};
          }
        } else if (bl.state === 'idle' || bl.state === 'run') {
          bl.facing = p.x >= bl.x ? 'right' : 'left';
          if (bl.state === 'run') {
            const dx = bl.repositionTargetX - bl.x;
            bl.facing = dx >= 0 ? 'right' : 'left';
            bl.x += Math.sign(dx) * (isP2 ? 330 : 250) * dt;
            if (Math.abs(dx) < 28 || bl.stateTimer <= 0) {
              bl.state = 'idle';
              bl.stateTimer = 0.2;
              bl.animState = {currentAction: 'idle', currentFrame: 0, timer: 0};
            }
          } else if (bl.stateTimer <= 0) {
            const cycle: Array<'dash' | 'throw' | 'summon'> = [
              'dash',
              'throw',
              'dash',
              'summon',
            ];
            const choice = cycle[bl.attackCycleIdx % cycle.length];
            bl.attackCycleIdx += 1;

            if (choice === 'dash') {
              bl.facing = p.x >= bl.x ? 'right' : 'left';
              bl.dashesLeft = isP2 ? 2 : 1;
              bl.state = 'wind_up_dash';
              bl.stateDuration = isP2 ? 0.42 : 0.55;
              bl.stateTimer = bl.stateDuration;
              bl.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
              gameAudio.playTone({
                type: 'sawtooth',
                freq: 380,
                freqTo: 760,
                dur: 0.16,
                gain: 0.1,
              });
            } else if (choice === 'throw') {
              bl.facing = p.x >= bl.x ? 'right' : 'left';
              bl.bombsThrown = false;
              bl.state = 'wind_up_throw';
              bl.stateDuration = 0.36;
              bl.stateTimer = bl.stateDuration;
              bl.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
            } else {
              const aliveMinions = w.guards.filter(
                (g) => g.kind === 'band_fighter' && g.state !== 'death',
              ).length;
              if (aliveMinions >= 2) {
                // Already at strict minion cap — dash strike instead!
                bl.facing = p.x >= bl.x ? 'right' : 'left';
                bl.dashesLeft = isP2 ? 2 : 1;
                bl.state = 'wind_up_dash';
                bl.stateDuration = isP2 ? 0.42 : 0.55;
                bl.stateTimer = bl.stateDuration;
                bl.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
              } else {
                bl.summonDone = false;
                bl.state = 'wind_up_summon';
                bl.stateDuration = 0.85;
                bl.stateTimer = bl.stateDuration;
                bl.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
                gameAudio.playTone({
                  type: 'triangle',
                  freq: 740,
                  freqTo: 1180,
                  dur: 0.25,
                  gain: 0.12,
                });
              }
            }
          }
        } else if (bl.state === 'wind_up_dash') {
          if (bl.stateTimer <= 0) {
            const dir: 1 | -1 = bl.facing === 'right' ? 1 : -1;
            bl.state = 'dash';
            bl.stateDuration = 0.34;
            bl.stateTimer = bl.stateDuration;
            bl.vx = dir * (isP2 ? 780 : 690);
            bl.hasHitPlayer = false;
            bl.animState = {currentAction: 'dash', currentFrame: 0, timer: 0};
            gameAudio.playBandDashSwoosh();
          }
        } else if (bl.state === 'dash') {
          bl.x = clamp(bl.x + bl.vx * dt, B2_ARENA_MIN_X + 66, B2_ARENA_MAX_X - 66);
          if (Math.random() < 0.78) {
            bl.afterimages.push({
              x: bl.x,
              y: bl.y,
              facing: bl.facing,
              action: bl.animState.currentAction,
              frame: bl.animState.currentFrame,
              ttl: 0.2,
              maxTtl: 0.2,
            });
          }
          if (
            !bl.hasHitPlayer &&
            p.invulnTimer <= 0 &&
            p.dashTimer <= 0 &&
            Math.abs(p.x - bl.x) < 62 &&
            Math.abs(p.y - bl.y) < 110
          ) {
            bl.hasHitPlayer = true;
            damagePlayer(
              getConfig('bossBandLeaderDashDamage'),
              bl.vx >= 0 ? 1 : -1,
              270,
              -200,
            );
          }
          if (bl.stateTimer <= 0 || Math.abs(p.x - bl.x) < 76) {
            bl.state = 'attack';
            bl.stateDuration = 0.28;
            bl.stateTimer = bl.stateDuration;
            bl.vx = (bl.facing === 'right' ? 1 : -1) * 180;
            bl.animState = {currentAction: 'attack', currentFrame: 0, timer: 0};
          }
        } else if (bl.state === 'attack') {
          bl.x = clamp(bl.x + bl.vx * dt, B2_ARENA_MIN_X + 66, B2_ARENA_MAX_X - 66);
          bl.vx = approach(bl.vx, 0, 12, dt);
          if (
            !bl.hasHitPlayer &&
            bl.stateTimer < 0.22 &&
            bl.stateTimer > 0.05 &&
            p.invulnTimer <= 0 &&
            Math.abs(p.x - bl.x) < 92 &&
            Math.abs(p.y - bl.y) < 110
          ) {
            bl.hasHitPlayer = true;
            damagePlayer(
              getConfig('bossBandLeaderDashDamage'),
              bl.facing === 'right' ? 1 : -1,
              260,
              -190,
            );
          }
          if (bl.stateTimer <= 0) {
            bl.dashesLeft -= 1;
            if (bl.dashesLeft > 0) {
              // Phase 2 double-dash chain!
              bl.facing = p.x >= bl.x ? 'right' : 'left';
              bl.state = 'wind_up_dash';
              bl.stateDuration = 0.34;
              bl.stateTimer = bl.stateDuration;
              bl.animState = {currentAction: 'wind_up', currentFrame: 0, timer: 0};
              spawnFloatingText(w, bl.x, bl.y - bl.hitboxH - 22, '!', '#fb7185', 1.25);
            } else {
              bl.state = 'recover';
              bl.stateDuration = isP2 ? 0.6 : 0.85;
              bl.stateTimer = bl.stateDuration;
              bl.animState = {currentAction: 'idle', currentFrame: 0, timer: 0};
            }
          }
        } else if (bl.state === 'wind_up_throw') {
          if (bl.stateTimer <= 0) {
            bl.state = 'throw';
            bl.stateDuration = 0.45;
            bl.stateTimer = bl.stateDuration;
            bl.animState = {currentAction: 'throw', currentFrame: 0, timer: 0};
            const targets = isP2
              ? [clamp(p.x - 115, B2_ARENA_MIN_X + 120, B2_ARENA_MAX_X - 120), clamp(p.x + 135, B2_ARENA_MIN_X + 120, B2_ARENA_MAX_X - 120)]
              : [clamp(p.x, B2_ARENA_MIN_X + 120, B2_ARENA_MAX_X - 120)];
            targets.forEach((tx, idx) => {
              const flightSec = 0.72 + idx * 0.12;
              const startX = bl.x;
              const startY = bl.y - 94;
              const g = 1150;
              const vx = (tx - startX) / flightSec;
              const vy = (groundY - 22 - startY - 0.5 * g * flightSec * flightSec) / flightSec;
              w.smokeBombs.push({
                id: `sb_${w.bossHazIdCounter++}`,
                x: startX,
                y: startY,
                vx,
                vy,
                targetX: tx,
                rot: 0,
                ttl: 2.0,
                animState: {currentAction: 'other', currentFrame: idx * 4, timer: 0},
              });
            });
            bl.bombsThrown = true;
            gameAudio.playTone({
              type: 'triangle',
              freq: 300,
              freqTo: 180,
              dur: 0.12,
              gain: 0.1,
            });
          }
        } else if (bl.state === 'throw') {
          if (bl.stateTimer <= 0) {
            bl.state = 'run';
            bl.repositionTargetX =
              p.x > (B2_ARENA_MIN_X + B2_ARENA_MAX_X) / 2
                ? B2_ARENA_MIN_X + 200
                : B2_ARENA_MAX_X - 200;
            bl.stateDuration = 0.7;
            bl.stateTimer = 0.7;
            bl.animState = {currentAction: 'run', currentFrame: 0, timer: 0};
          }
        } else if (bl.state === 'wind_up_summon') {
          if (!bl.summonDone && bl.stateTimer <= 0.35) {
            bl.summonDone = true;
            const aliveMinions = w.guards.filter(
              (g) => g.kind === 'band_fighter' && g.state !== 'death',
            ).length;
            const toSpawn = Math.max(0, 2 - aliveMinions);
            for (let s = 0; s < toSpawn; s++) {
              const edgeX = s === 0 ? B2_ARENA_MIN_X - 45 : B2_ARENA_MAX_X + 45;
              spawnGuard(w, edgeX, 'band_fighter', false);
            }
            spawnShockwave(w, bl.x, bl.y - 90, 110, 32, '#ffd166', 0.36, 5);
            spawnFloatingText(w, bl.x, bl.y - bl.hitboxH - 26, 'RALLY!', '#ffd166', 1.25);
          }
          if (bl.stateTimer <= 0) {
            bl.state = 'recover';
            bl.stateDuration = 0.6;
            bl.stateTimer = 0.6;
            bl.animState = {currentAction: 'idle', currentFrame: 0, timer: 0};
          }
        } else if (bl.state === 'recover') {
          if (bl.stateTimer <= 0) {
            bl.state = 'run';
            bl.repositionTargetX = clamp(
              p.x + (p.x > (B2_ARENA_MIN_X + B2_ARENA_MAX_X) / 2 ? -280 : 280),
              B2_ARENA_MIN_X + 120,
              B2_ARENA_MAX_X - 120,
            );
            bl.stateDuration = isP2 ? 0.55 : 0.72;
            bl.stateTimer = bl.stateDuration;
            bl.animState = {currentAction: 'run', currentFrame: 0, timer: 0};
          }
        }
      }

      if (bossBandLeaderRendererRef.current) {
        bl.animState = bossBandLeaderRendererRef.current.getNextState(
          bl.animState,
          dt,
        );
      }
    }

    // Update Smoke Bomb Projectiles & Dusty-Crimson Lingering Smoke Clouds
    for (let i = w.smokeBombs.length - 1; i >= 0; i--) {
      const sb = w.smokeBombs[i];
      sb.ttl -= dt;
      sb.vy += 1150 * dt;
      sb.x += sb.vx * dt;
      sb.y += sb.vy * dt;
      sb.rot += 12 * dt;
      if (smokeBombRendererRef.current) {
        sb.animState = smokeBombRendererRef.current.getNextState(sb.animState, dt);
      }
      if (sb.y >= groundY - 14 || sb.ttl <= 0) {
        w.smokeClouds.push({
          id: `sc_${w.bossHazIdCounter++}`,
          x: clamp(sb.x, B2_ARENA_MIN_X + 60, B2_ARENA_MAX_X - 60),
          y: groundY - 46,
          radius: 92,
          ttl: 3.2,
          maxTtl: 3.2,
          tickCooldown: 0.15,
          dmg: getConfig('bossBandLeaderSmokeDamage'),
        });
        spawnParticles(w, sb.x, groundY - 26, 18, {
          colors: ['#9f1239', '#be123c', '#fda4af', '#3f3f46'],
          speedMin: 70,
          speedMax: 210,
          sizeMin: 8,
          sizeMax: 16,
          gravity: -60,
          ttlMin: 0.35,
          ttlMax: 0.72,
          shape: 'circle',
        });
        gameAudio.playSmokeBombPop();
        addShake(w, 4, 0.1);
        w.smokeBombs.splice(i, 1);
      }
    }

    for (let i = w.smokeClouds.length - 1; i >= 0; i--) {
      const cl = w.smokeClouds[i];
      cl.ttl -= dt;
      if (cl.tickCooldown > 0) cl.tickCooldown -= dt;
      if (Math.random() < 0.28) {
        spawnParticles(
          w,
          cl.x + (Math.random() - 0.5) * cl.radius * 1.1,
          cl.y + (Math.random() - 0.5) * 44,
          1,
          {
            colors: ['#881337', '#be123c', '#52525b'],
            speedMin: 18,
            speedMax: 52,
            sizeMin: 10,
            sizeMax: 18,
            gravity: -35,
            ttlMin: 0.35,
            ttlMax: 0.6,
            shape: 'circle',
          },
        );
      }
      if (
        cl.tickCooldown <= 0 &&
        p.invulnTimer <= 0 &&
        p.dashTimer <= 0 &&
        Math.hypot(p.x - cl.x, p.y - 46 - cl.y) < cl.radius * 0.85
      ) {
        cl.tickCooldown = 0.75;
        damagePlayer(cl.dmg, p.x >= cl.x ? 1 : -1, 180, -140);
      }
      if (cl.ttl <= 0) {
        w.smokeClouds.splice(i, 1);
      }
    }

    // --- Campfire Touch Hazard (Level 3 Dry Well Camp) ---
    if (
      w.campfires.length > 0 &&
      w.deathDelayTimer <= 0 &&
      w.outroCutsceneTimer <= 0 &&
      (p.campfireCooldownTimer ?? 0) <= 0
    ) {
      for (const cf of w.campfires) {
        if (
          Math.abs(p.x - cf.x) < cf.hitboxHalfW + p.hitboxW * 0.3 &&
          p.y > cf.y - cf.hitboxH
        ) {
          const knockDir: 1 | -1 = p.x >= cf.x ? 1 : -1;
          p.campfireCooldownTimer = getConfig('campfireTouchCooldownSec');
          damagePlayer(getConfig('campfireDamage'), knockDir, 260, -320);
          spawnParticles(w, p.x, p.y - 36, 12, {
            colors: ['#ffffff', '#ffd166', '#f97316', '#ef4444'],
            speedMin: 110,
            speedMax: 260,
            sizeMin: 4,
            sizeMax: 8,
            gravity: 260,
            ttlMin: 0.2,
            ttlMax: 0.42,
            shape: 'spark',
          });
          gameAudio.playFireSizzle();
          break;
        }
      }
    }

    // --- Timed Hazards Between Fights (Steam / Geyser / Ember / Exhaust) ---
    for (const hz of w.timedHazards) {
      hz.timer -= dt;
      if (hz.timer <= 0) {
        if (hz.phase === 'idle' || hz.phase === 'cooldown') {
          hz.phase = 'warning';
          hz.timer = getConfig('timedHazardWarnSec');
          hz.warnPlayed = false;
        } else if (hz.phase === 'warning') {
          hz.phase = 'active';
          hz.timer = getConfig('timedHazardActiveSec');
          hz.activePlayed = false;
        } else {
          hz.phase = 'cooldown';
          hz.timer = getConfig('timedHazardCooldownSec');
        }
      }
      const onScreen =
        hz.x > w.cameraX - 80 && hz.x < w.cameraX + canvasWidth + 80;
      if (hz.phase === 'warning' && onScreen && !hz.warnPlayed) {
        hz.warnPlayed = true;
        gameAudio.playTone({
          type: 'sine',
          freq: 260,
          freqTo: 420,
          dur: 0.14,
          gain: 0.04,
        });
      }
      if (hz.phase === 'active' && onScreen) {
        if (!hz.activePlayed) {
          hz.activePlayed = true;
          gameAudio.playFireSizzle();
        }
        if (Math.random() < 0.55) {
          const colors =
            hz.style === 'geyser'
              ? ['#67e8f9', '#ecfeff', '#0e7490']
              : hz.style === 'ember'
                ? ['#ffd166', '#f97316', '#ef4444']
                : hz.style === 'exhaust'
                  ? ['#e0f2fe', '#38bdf8', '#ffd166']
                  : ['#ffffff', '#fef3c7', '#cbd5e1'];
          spawnParticles(
            w,
            hz.x + (Math.random() - 0.5) * hz.width * 0.7,
            hz.y - 12,
            1,
            {
              colors,
              speedMin: 200,
              speedMax: 360,
              sizeMin: 5,
              sizeMax: 10,
              gravity: -60,
              ttlMin: 0.25,
              ttlMax: 0.45,
              angleCenter: -Math.PI / 2,
              spread: 0.35,
              shape: 'circle',
            },
          );
        }
        // Fair hit check against Veer (brief i-frames prevent stunlock)
        if (
          w.deathDelayTimer <= 0 &&
          p.invulnTimer <= 0 &&
          rectsOverlap(
            hz.x - hz.width * 0.42,
            hz.y - hz.jetHeight,
            hz.width * 0.84,
            hz.jetHeight,
            p.x - p.hitboxW * 0.4,
            p.y - p.hitboxH,
            p.hitboxW * 0.8,
            p.hitboxH,
          )
        ) {
          const knockDir: 1 | -1 = p.x >= hz.x ? 1 : -1;
          damagePlayer(getConfig('timedHazardDamage'), knockDir, 220, -280);
        }
      }
    }

    // --- Update Guards & New Enemies AI ---
    const activeAttackers = w.guards.filter(
      (g) => g.state === 'wind_up' || g.state === 'dash' || g.state === 'attack',
    ).length;
    let attackTokens = Math.max(0, 2 - activeAttackers);

    for (const g of w.guards) {
      if (g.deadRemoved) continue;
      if (g.hitFlashTimer > 0) g.hitFlashTimer = Math.max(0, g.hitFlashTimer - dt);
      if (g.armorHitFlashTimer > 0) {
        g.armorHitFlashTimer = Math.max(0, g.armorHitFlashTimer - dt);
      }
      if (g.attackCooldown > 0) g.attackCooldown = Math.max(0, g.attackCooldown - dt);

      // Subtle Level 4 Wind Gust nudge on active grounded/airborne enemies
      if (
        activeLevelDef.hasWindGusts &&
        w.windPhase === 'active' &&
        g.state !== 'grabbed' &&
        g.state !== 'death' &&
        g.state !== 'dash'
      ) {
        const enemyWindScale =
          g.kind === 'heavy_enforcer' ? 0.35 : g.kind === 'band_fighter' ? 0.78 : 1.0;
        g.x += w.windDir * getConfig('windPushSpeedEnemy') * enemyWindScale * dt;
      }

      // Bonus campfire burn when enemies are knocked/thrown/pushed into flames!
      if (
        w.campfires.length > 0 &&
        (g.state === 'hurt' || g.state === 'thrown')
      ) {
        let burnedToDeath = false;
        for (const cf of w.campfires) {
          if (
            Math.abs(g.x - cf.x) < cf.hitboxHalfW + g.hitboxW * 0.25 &&
            g.y > cf.y - cf.hitboxH - 12
          ) {
            const burnDir: 1 | -1 = g.x >= cf.x ? 1 : -1;
            const burnDmg = getConfig('campfireEnemyDamage');
            g.hp -= burnDmg;
            g.hitFlashTimer = 0.14;
            g.vx = burnDir * 240;
            g.vy = -260;
            spawnParticles(w, g.x, g.y - 42, 12, {
              colors: ['#ffffff', '#ffd166', '#f97316', '#ef4444'],
              speedMin: 110,
              speedMax: 280,
              sizeMin: 4,
              sizeMax: 9,
              gravity: 220,
              ttlMin: 0.2,
              ttlMax: 0.42,
              shape: 'spark',
            });
            spawnFloatingText(
              w,
              g.x,
              g.y - g.hitboxH - 22,
              `BURN -${burnDmg}`,
              '#f97316',
              1.1,
            );
            gameAudio.playFireSizzle();
            if (g.hp <= 0) {
              defeatEnemy(w, g);
              burnedToDeath = true;
            } else {
              g.state = 'hurt';
              g.stateTimer = 0.36;
              g.stateDuration = 0.36;
              setGuardAnim(g, 'hurt', true);
            }
            break;
          }
        }
        if (burnedToDeath) continue;
      }

      const moveSpeedBase =
        g.kind === 'shield_guard'
          ? getConfig('shieldGuardMoveSpeed')
          : g.kind === 'slingshot_scout'
            ? getConfig('slingshotScoutMoveSpeed')
            : g.kind === 'heavy_enforcer'
              ? getConfig('heavyEnforcerMoveSpeed')
              : g.kind === 'band_fighter'
                ? getConfig('bandFighterMoveSpeed')
                : getConfig('guardMoveSpeed');
      const guardSpeed = assistOnRef.current ? moveSpeedBase * 0.86 : moveSpeedBase;
      const windUpBase =
        g.kind === 'shield_guard'
          ? getConfig('shieldGuardWindUpSec')
          : g.kind === 'slingshot_scout'
            ? getConfig('slingshotScoutWindUpSec')
            : g.kind === 'heavy_enforcer'
              ? getConfig('heavyEnforcerWindUpSec')
              : g.kind === 'band_fighter'
                ? getConfig('bandFighterWindUpSec')
                : getConfig('guardWindUpSec');
      const windUpDur = assistOnRef.current ? windUpBase + 0.16 : windUpBase;

      const gOverGap = isOverWaterGap(g.x, w.waterGaps);
      let justLanded = false;
      if (
        g.state !== 'grabbed' &&
        (g.y < groundY || g.vy < 0 || (gOverGap && g.state !== 'death'))
      ) {
        const gravScale = g.isAirborneJuggle && g.vy > -120 ? 0.78 : 1.0;
        g.vy += getConfig('gravityFalling') * gravScale * dt;
        g.y += g.vy * dt;
        if (!gOverGap && g.y >= groundY) {
          g.y = groundY;
          g.vy = 0;
          justLanded = true;
        }
      }

      if (gOverGap && g.y >= groundY + 42 && g.state !== 'death') {
        const sx = g.x;
        spawnParticles(w, sx, groundY + 26, 16, {
          colors: ['#ffffff', '#99f6e4', '#14b8a6', '#0e7490'],
          speedMin: 110,
          speedMax: 300,
          sizeMin: 5,
          sizeMax: 10,
          gravity: 640,
          ttlMin: 0.22,
          ttlMax: 0.48,
          angleCenter: -Math.PI / 2,
          spread: 1.4,
          shape: 'circle',
        });
        gameAudio.playWaterSplash();
        const fallDmg = getConfig('waterGapEnemyDamage');
        g.hp -= fallDmg;
        spawnFloatingText(w, sx, groundY - 26, `-${fallDmg}!`, '#67e8f9', 1.2);
        const safeLedgeX = findNearestSafeGroundX(
          sx,
          w.waterGaps,
          w.cameraMinX + 48,
          w.cameraMaxX - 48,
        );
        g.x = safeLedgeX;
        g.y = groundY;
        g.vy = -260;
        g.vx = 0;
        g.isAirborneJuggle = false;
        if (g.hp <= 0) {
          g.y = groundY;
          defeatEnemy(w, g);
        } else {
          g.state = 'hurt';
          g.stateTimer = 0.45;
          g.stateDuration = 0.45;
          setGuardAnim(g, 'hurt', true);
        }
        continue;
      }

      if (g.state === 'grabbed') {
        // Position maintained by player grab logic
        const r = getEnemyRenderer(g.kind);
        if (r) g.animState = r.getNextState(g.animState, dt);
        continue;
      }

      if (g.state === 'thrown') {
        g.x += g.vx * dt;
        g.stateTimer -= dt;
        if (Math.random() < 0.7) {
          spawnParticles(w, g.x, g.y - 36, 1, {
            colors: ['#e2a86b', '#ffd166', '#5eead4'],
            speedMin: 20,
            speedMax: 70,
            sizeMin: 5,
            sizeMax: 10,
            gravity: 60,
            ttlMin: 0.16,
            ttlMax: 0.28,
            shape: 'circle',
          });
        }

        const throwDir: 1 | -1 = g.vx >= 0 ? 1 : -1;
        const throwDmg = getConfig('throwDamage');

        // Bowling collision against every other enemy along the path!
        const gx = g.x - g.hitboxW / 2;
        const gy = g.y - g.hitboxH;
        for (const other of w.guards) {
          if (
            other.id === g.id ||
            other.state === 'death' ||
            other.state === 'grabbed' ||
            g.thrownHitIds.has(other.id)
          ) {
            continue;
          }
          const ox = other.x - other.hitboxW / 2;
          const oy = other.y - other.hitboxH;
          if (
            rectsOverlap(gx, gy, g.hitboxW, g.hitboxH, ox, oy, other.hitboxW, other.hitboxH)
          ) {
            g.thrownHitIds.add(other.id);
            other.hp -= throwDmg;
            other.hitFlashTimer = 0.15;
            other.armorHitFlashTimer = 0;
            other.hasHitPlayer = false;
            other.vx = throwDir * 340;
            other.vy = -270;
            other.stunBuildup += 55;
            w.comboCount += 1;
            w.comboDisplayTimer = 2.0;
            w.hitStopTimer = 0.08;
            addShake(w, 10, 0.18);
            spawnParticles(w, (g.x + other.x) / 2, other.y - 60, 14, {
              colors: ['#ffd166', '#fff7e0', '#5eead4', '#f4a340'],
              speedMin: 140,
              speedMax: 340,
              sizeMin: 5,
              sizeMax: 10,
              gravity: 340,
              ttlMin: 0.18,
              ttlMax: 0.36,
              shape: 'spark',
            });
            spawnFloatingText(
              w,
              other.x,
              other.y - other.hitboxH - 22,
              `BOWL ${throwDmg}!`,
              '#ffd166',
              1.28,
            );
            gameAudio.playShieldBlock();
            gameAudio.playMeleePunch();

            if (other.hp <= 0) {
              defeatEnemy(w, other);
            } else {
              other.state = 'hurt';
              other.stateTimer = 0.56;
              other.stateDuration = 0.56;
              setGuardAnim(other, 'hurt', true);
            }
          }
        }

        // Thrown enemy also smashes crates!
        for (const c of w.crates) {
          if (c.broken) continue;
          const cx = c.x - c.size / 2;
          const cy = c.y - c.size;
          if (rectsOverlap(gx, gy, g.hitboxW, g.hitboxH, cx, cy, c.size, c.size)) {
            breakCrate(w, c);
          }
        }

        const hitWall =
          g.x <= w.cameraMinX + 46 || g.x >= w.cameraMaxX - 46;
        if (hitWall || justLanded || g.stateTimer <= 0) {
          g.x = clamp(g.x, w.cameraMinX + 46, w.cameraMaxX - 46);
          g.hp -= throwDmg;
          g.hitFlashTimer = 0.15;
          spawnParticles(w, g.x, g.y - 10, 12, {
            colors: ['#e2a86b', '#d96b52', '#ffd166'],
            speedMin: 80,
            speedMax: 240,
            sizeMin: 5,
            sizeMax: 10,
            gravity: 260,
            ttlMin: 0.2,
            ttlMax: 0.4,
            angleCenter: -Math.PI / 2,
            spread: 2.2,
            shape: 'circle',
          });
          spawnFloatingText(
            w,
            g.x,
            g.y - g.hitboxH - 12,
            `${throwDmg}!`,
            '#ffd166',
            1.28,
          );
          addShake(w, 9, 0.18);
          gameAudio.playJumpLandingThud();
          if (g.hp <= 0) {
            defeatEnemy(w, g);
          } else {
            g.state = 'hurt';
            g.stateTimer = 0.45;
            g.stateDuration = 0.45;
            g.vx = throwDir * 140;
            g.vy = -140;
            setGuardAnim(g, 'hurt', true);
          }
        }
      } else if (g.state === 'death') {
        g.vx = approach(g.vx, 0, 8, dt);
        g.x += g.vx * dt;
        g.stateTimer -= dt;
        if (g.stateTimer <= 0) {
          g.fadeTimer -= dt;
          if (g.fadeTimer <= 0) g.deadRemoved = true;
        }
      } else if (g.state === 'stunned') {
        g.vx = approach(g.vx, 0, 12, dt);
        g.x += g.vx * dt;
        g.stateTimer -= dt;
        setGuardAnim(g, 'idle');
        if (g.stateTimer <= 0) {
          g.state = 'approach';
          g.attackCooldown = 0.55;
          setGuardAnim(g, 'walk');
        }
      } else if (g.state === 'hurt') {
        g.vx = approach(g.vx, 0, g.y < groundY - 6 ? 2.8 : 9, dt);
        g.x += g.vx * dt;
        g.stateTimer -= dt;
        if (justLanded) {
          g.isAirborneJuggle = false;
          spawnParticles(w, g.x, groundY - 4, 5, {
            colors: ['#e2a86b', '#d96b52'],
            speedMin: 30,
            speedMax: 110,
            sizeMin: 4,
            sizeMax: 8,
            gravity: 160,
            ttlMin: 0.14,
            ttlMax: 0.28,
            shape: 'circle',
          });
          if (g.stunBuildup >= 75) {
            enterEnemyStun(w, g);
            continue;
          }
        }
        if (g.stateTimer <= 0 && g.y >= groundY - 2) {
          if (g.stunBuildup >= 100) {
            enterEnemyStun(w, g);
          } else {
            g.isAirborneJuggle = false;
            g.state = 'approach';
            g.stateDuration = 0;
            g.attackCooldown = Math.max(g.attackCooldown, 0.35);
            setGuardAnim(g, 'walk');
          }
        }
      } else if (g.state === 'entering') {
        const entryTargetX =
          g.x < w.cameraMinX + 60
            ? w.cameraMinX + 120
            : g.x > w.cameraMaxX - 60
              ? w.cameraMaxX - 120
              : g.x;
        const dx = entryTargetX - g.x;
        g.facing = dx >= 0 ? 'right' : 'left';
        g.vx = (dx >= 0 ? 1 : -1) * guardSpeed * 1.15;
        g.x += g.vx * dt;
        setGuardAnim(g, 'walk');
        if (Math.abs(dx) < 16 || g.stateTimer <= 0) {
          g.state = 'approach';
          g.stateDuration = 0;
        }
        g.stateTimer -= dt;
      } else if (g.state === 'approach') {
        const dxToPlayer = p.x - g.x;
        const dist = Math.abs(dxToPlayer);
        g.facing = dxToPlayer >= 0 ? 'right' : 'left';

        const insideViewport =
          g.x > w.cameraX + 42 && g.x < w.cameraX + canvasWidth - 42;

        if (g.kind === 'slingshot_scout') {
          // Keep horizontal distance! Retreat when Veer gets too close.
          const minComfort = 270;
          const maxComfort = 470;
          let moveDir = 0;
          if (dist < minComfort) {
            // Back away; if cornered near arena wall, dash past Veer toward open side!
            const retreatDir = dxToPlayer >= 0 ? -1 : 1;
            const nearLeftWall = g.x < w.cameraMinX + 95;
            const nearRightWall = g.x > w.cameraMaxX - 95;
            if ((retreatDir === -1 && nearLeftWall) || (retreatDir === 1 && nearRightWall)) {
              moveDir = -retreatDir;
            } else {
              moveDir = retreatDir;
            }
          } else if (dist > maxComfort) {
            moveDir = dxToPlayer >= 0 ? 1 : -1;
          }

          if (
            insideViewport &&
            dist >= 200 &&
            dist <= 560 &&
            g.attackCooldown <= 0 &&
            attackTokens > 0
          ) {
            attackTokens -= 1;
            g.state = 'wind_up';
            g.stateTimer = windUpDur;
            g.stateDuration = windUpDur;
            g.vx = 0;
            g.hasHitPlayer = false;
            setGuardAnim(g, 'wind_up', true);
            gameAudio.playTone({
              type: 'sine',
              freq: 340,
              freqTo: 560,
              dur: 0.16,
              gain: 0.08,
            });
          } else {
            g.vx = approach(g.vx, moveDir * guardSpeed, 10, dt);
            g.x += g.vx * dt;
            setGuardAnim(g, Math.abs(g.vx) > 18 ? 'walk' : 'idle');
          }
        } else if (g.kind === 'band_fighter') {
          // Agile Dry Well Band flanker: paces at medium range, then telegraphs a quick dash lunge!
          const minComfort = 155;
          const maxComfort = 315;
          let moveDir = 0;
          if (dist < minComfort) {
            const retreatDir = dxToPlayer >= 0 ? -1 : 1;
            const nearLeft = g.x < w.cameraMinX + 90;
            const nearRight = g.x > w.cameraMaxX - 90;
            moveDir =
              (retreatDir === -1 && nearLeft) || (retreatDir === 1 && nearRight)
                ? -retreatDir
                : retreatDir;
          } else if (dist > maxComfort) {
            moveDir = dxToPlayer >= 0 ? 1 : -1;
          } else {
            // Brisk slight weaving pace before dash
            moveDir = Math.sin(w.timeAccum * 4.5 + g.x * 0.02) * 0.45;
          }

          if (
            insideViewport &&
            dist >= 115 &&
            dist <= 390 &&
            Math.abs(p.y - g.y) < 120 &&
            g.attackCooldown <= 0 &&
            attackTokens > 0
          ) {
            attackTokens -= 1;
            g.facing = dxToPlayer >= 0 ? 'right' : 'left';
            g.state = 'wind_up';
            g.stateTimer = windUpDur;
            g.stateDuration = windUpDur;
            g.vx = 0;
            g.hasHitPlayer = false;
            setGuardAnim(g, 'wind_up', true);
            gameAudio.playTone({
              type: 'sawtooth',
              freq: 360,
              freqTo: 720,
              dur: 0.14,
              gain: 0.09,
            });
          } else {
            g.vx = approach(g.vx, moveDir * guardSpeed, 12, dt);
            g.x += g.vx * dt;
            setGuardAnim(g, Math.abs(g.vx) > 22 ? 'walk' : 'idle');
          }
        } else {
          // Melee enemies: Dam Guard, Shield Guard, Heavy Enforcer
          const desiredX =
            g.kind === 'shield_guard' || g.kind === 'heavy_enforcer'
              ? p.x + (g.x >= p.x ? 1 : -1) * g.preferredDist
              : p.x + g.preferredSide * g.preferredDist;
          let moveDir =
            Math.abs(desiredX - g.x) > 18 ? (desiredX > g.x ? 1 : -1) : 0;

          // Soft separation from sibling guards
          for (const other of w.guards) {
            if (other.id === g.id || other.state === 'death') continue;
            const sep = g.x - other.x;
            if (Math.abs(sep) < 62) {
              moveDir += sep >= 0 ? 0.85 : -0.85;
            }
          }
          moveDir = clamp(moveDir, -1, 1);

          const strikeDist =
            g.kind === 'heavy_enforcer' ? 185 : g.kind === 'shield_guard' ? 116 : 118;
          const inStrikeRange = dist < strikeDist && Math.abs(p.y - g.y) < 120;

          if (
            insideViewport &&
            inStrikeRange &&
            g.attackCooldown <= 0 &&
            attackTokens > 0
          ) {
            attackTokens -= 1;
            g.state = 'wind_up';
            g.stateTimer = windUpDur;
            g.stateDuration = windUpDur;
            g.vx = 0;
            g.hasHitPlayer = false;
            g.slamShockwaveDone = false;
            setGuardAnim(g, 'wind_up', true);
            if (g.kind === 'heavy_enforcer') {
              gameAudio.playTone({
                type: 'sawtooth',
                freq: 140,
                freqTo: 70,
                dur: 0.25,
                gain: 0.11,
              });
            }
          } else {
            g.vx = approach(g.vx, moveDir * guardSpeed, 10, dt);
            g.x += g.vx * dt;
            setGuardAnim(g, Math.abs(g.vx) > 18 ? 'walk' : 'idle');
          }
        }
      } else if (g.state === 'wind_up') {
        g.vx = 0;
        // Band Fighter locks direction on wind-up so player can jump/dash behind cleanly!
        if (g.kind === 'dam_guard' || g.kind === 'slingshot_scout') {
          g.facing = p.x >= g.x ? 'right' : 'left';
        }
        g.stateTimer -= dt;
        if (g.stateTimer <= 0) {
          if (g.kind === 'band_fighter') {
            const dashDir: 1 | -1 = g.facing === 'right' ? 1 : -1;
            g.state = 'dash';
            g.stateTimer = getConfig('bandFighterDashDuration');
            g.stateDuration = g.stateTimer;
            g.vx = dashDir * getConfig('bandFighterDashSpeed');
            g.hasHitPlayer = false;
            setGuardAnim(g, 'dash', true);
            spawnParticles(w, g.x - dashDir * 16, g.y - 16, 8, {
              colors: ['#be123c', '#f59e0b', '#e2a86b'],
              speedMin: 60,
              speedMax: 180,
              sizeMin: 5,
              sizeMax: 10,
              gravity: 120,
              ttlMin: 0.18,
              ttlMax: 0.34,
              angleCenter: dashDir === 1 ? Math.PI : 0,
              spread: 0.75,
              shape: 'circle',
            });
            gameAudio.playBandDashSwoosh();
          } else {
            g.state = 'attack';
            if (g.kind === 'slingshot_scout') {
              g.stateTimer = 0.42;
              g.stateDuration = 0.42;
              setGuardAnim(g, 'shoot', true);
              const dir: 1 | -1 = g.facing === 'right' ? 1 : -1;
              spawnPebble(w, g.x + dir * 28, groundY - 46, dir);
              gameAudio.playTone({
                type: 'square',
                freq: 520,
                freqTo: 180,
                dur: 0.09,
                gain: 0.11,
              });
            } else if (g.kind === 'heavy_enforcer') {
              g.stateTimer = 0.72;
              g.stateDuration = 0.72;
              g.slamShockwaveDone = false;
              setGuardAnim(g, 'slam', true);
            } else {
              g.stateTimer = 0.36;
              g.stateDuration = 0.36;
              g.vx = (g.facing === 'right' ? 1 : -1) * 140;
              setGuardAnim(g, 'attack', true);
              gameAudio.playTone({
                type: 'triangle',
                freq: 200,
                freqTo: 75,
                dur: 0.12,
                gain: 0.11,
              });
            }
          }
        }
      } else if (g.state === 'dash') {
        // Rapid horizontal Band Fighter dash lunge into quick strike!
        g.stateTimer -= dt;
        g.x += g.vx * dt;
        if (Math.random() < 0.78) {
          w.particles.push({
            x: g.x - Math.sign(g.vx) * 20,
            y: g.y - 38 - Math.random() * 44,
            vx: -Math.sign(g.vx) * 40,
            vy: (Math.random() - 0.5) * 30,
            size: 6 + Math.random() * 6,
            color: Math.random() < 0.6 ? '#be123c' : '#fb923c',
            alpha: 0.72,
            ttl: 0.18,
            maxTtl: 0.18,
            gravity: 0,
            shape: 'rect',
            rot: 0,
            vRot: 0,
          });
        }
        const closeToVeer =
          Math.abs(p.x - g.x) < 92 && Math.abs(p.y - g.y) < 110;
        const nearGap = isOverWaterGap(g.x, w.waterGaps, -28);
        if (closeToVeer || nearGap || g.stateTimer <= 0) {
          if (nearGap) g.vx = 0;
          g.state = 'attack';
          g.stateTimer = 0.32;
          g.stateDuration = 0.32;
          g.vx = (g.facing === 'right' ? 1 : -1) * 190;
          setGuardAnim(g, 'attack', true);
          gameAudio.playTone({
            type: 'triangle',
            freq: 250,
            freqTo: 90,
            dur: 0.1,
            gain: 0.12,
          });
        }
      } else if (g.state === 'attack') {
        g.stateTimer -= dt;
        g.vx = approach(g.vx, 0, 10, dt);
        g.x += g.vx * dt;

        if (g.kind === 'heavy_enforcer') {
          // Ground Slam impact synced to slam drop frame (~frame 9-10)
          if (!g.slamShockwaveDone && g.stateTimer <= 0.34) {
            g.slamShockwaveDone = true;
            const radius = getConfig('heavyEnforcerSlamRadius');
            spawnShockwave(w, g.x, groundY - 2, radius + 16, 30, '#f4a340', 0.42, 8);
            spawnShockwave(w, g.x, groundY - 2, radius * 0.72, 22, '#ffd166', 0.32, 6);
            spawnParticles(w, g.x, groundY - 6, 24, {
              colors: ['#e2a86b', '#d96b52', '#ffd166', '#6b3a1d'],
              speedMin: 120,
              speedMax: 340,
              sizeMin: 7,
              sizeMax: 15,
              gravity: 560,
              ttlMin: 0.28,
              ttlMax: 0.62,
              angleCenter: -Math.PI / 2,
              spread: 2.5,
              shape: 'circle',
            });
            addShake(w, 13, 0.3);
            gameAudio.playChiptuneExplosion();
            gameAudio.playJumpLandingThud();

            // Damage Veer if standing on ground inside warning zone!
            if (
              p.y >= groundY - 38 &&
              Math.abs(p.x - g.x) <= radius
            ) {
              const dir: 1 | -1 = p.x >= g.x ? 1 : -1;
              damagePlayer(getConfig('heavyEnforcerDamage'), dir, 340, -290);
            }
          }
        } else if (g.kind !== 'slingshot_scout') {
          // Active baton / shield bash / Band Fighter lunge-strike hitbox window
          if (!g.hasHitPlayer && g.stateTimer < 0.25 && g.stateTimer > 0.06) {
            const dir: 1 | -1 = g.facing === 'right' ? 1 : -1;
            const bx = dir === 1 ? g.x + 6 : g.x - 108;
            const by = g.y - 104;
            const bw = 102;
            const bh = 78;
            const px = p.x - p.hitboxW / 2;
            const py = p.y - p.hitboxH;
            if (rectsOverlap(bx, by, bw, bh, px, py, p.hitboxW, p.hitboxH)) {
              g.hasHitPlayer = true;
              const rawDmg =
                g.kind === 'shield_guard'
                  ? getConfig('shieldGuardDamage')
                  : g.kind === 'band_fighter'
                    ? getConfig('bandFighterDamage')
                    : g.isCaptain
                      ? Math.round(getConfig('guardDamage') * 1.25)
                      : getConfig('guardDamage');
              damagePlayer(rawDmg, dir);
            }
          }
        }

        if (g.stateTimer <= 0) {
          g.state = 'recover';
          g.stateTimer =
            g.kind === 'heavy_enforcer'
              ? 0.52
              : g.kind === 'band_fighter'
                ? 0.42
                : 0.28;
          g.stateDuration = g.stateTimer;
          g.attackCooldown =
            g.kind === 'slingshot_scout'
              ? 1.5 + Math.random() * 0.55
              : g.kind === 'heavy_enforcer'
                ? 1.45 + Math.random() * 0.45
                : g.kind === 'band_fighter'
                  ? getConfig('bandFighterCooldownSec') + Math.random() * 0.45
                  : getConfig('guardAttackCooldownSec') + Math.random() * 0.45;
          setGuardAnim(g, 'idle');
        }
      } else if (g.state === 'recover') {
        g.vx = approach(g.vx, 0, 12, dt);
        g.stateTimer -= dt;
        if (g.stateTimer <= 0) {
          g.state = 'approach';
          g.stateDuration = 0;
          g.preferredSide =
            Math.random() < 0.5 ? g.preferredSide : g.preferredSide === 1 ? -1 : 1;
          setGuardAnim(g, 'walk');
        }
      }

      if (g.state !== 'entering' && g.state !== 'death' && g.state !== 'thrown') {
        g.x = clamp(g.x, w.cameraMinX + 42, w.cameraMaxX - 42);
        if (
          (g.state === 'approach' || g.state === 'recover') &&
          g.y >= groundY - 4
        ) {
          const hitGap = isOverWaterGap(g.x, w.waterGaps, -24);
          if (hitGap) {
            const distLeft = Math.abs(g.x - hitGap.xStart);
            const distRight = Math.abs(hitGap.xEnd - g.x);
            g.x =
              distLeft <= distRight ? hitGap.xStart - 24 : hitGap.xEnd + 24;
            g.vx = 0;
          }
        }
      }

      const renderer = getEnemyRenderer(g.kind);
      if (renderer) {
        g.animState = renderer.getNextState(g.animState, dt);
      }
    }

    // Prune fully faded dead guards
    w.guards = w.guards.filter((g) => !g.deadRemoved);

    // --- Update Scout Pebble Projectiles ---
    for (let i = w.projectiles.length - 1; i >= 0; i--) {
      const proj = w.projectiles[i];
      proj.ttl -= dt;
      proj.x += proj.vx * dt;
      proj.y += proj.vy * dt;
      if (pebbleRendererRef.current) {
        proj.animState = pebbleRendererRef.current.getNextState(
          proj.animState,
          dt,
        );
      }
      // Subtle dust trail behind pebble
      if (Math.random() < 0.35) {
        w.particles.push({
          x: proj.x - Math.sign(proj.vx) * 10,
          y: proj.y + (Math.random() - 0.5) * 6,
          vx: -Math.sign(proj.vx) * 20,
          vy: -10 + Math.random() * 20,
          size: 4,
          color: '#e2a86b',
          alpha: 0.65,
          ttl: 0.16,
          maxTtl: 0.16,
          gravity: 0,
          shape: 'circle',
          rot: 0,
          vRot: 0,
        });
      }

      // Hit Veer check (jumpable waist/knee height!)
      const px = p.x - p.hitboxW * 0.45;
      const py = p.y - p.hitboxH;
      if (
        p.invulnTimer <= 0 &&
        p.dashTimer <= 0 &&
        rectsOverlap(
          proj.x - proj.radius,
          proj.y - proj.radius,
          proj.radius * 2,
          proj.radius * 2,
          px,
          py,
          p.hitboxW * 0.9,
          p.hitboxH,
        )
      ) {
        const knockDir: 1 | -1 = proj.vx >= 0 ? 1 : -1;
        damagePlayer(proj.dmg, knockDir, 180, -140);
        spawnParticles(w, proj.x, proj.y, 7, {
          colors: ['#a8a29e', '#ffd166', '#e2a86b'],
          speedMin: 60,
          speedMax: 180,
          sizeMin: 3,
          sizeMax: 6,
          gravity: 400,
          ttlMin: 0.15,
          ttlMax: 0.28,
          shape: 'rect',
        });
        w.projectiles.splice(i, 1);
        continue;
      }

      if (
        proj.ttl <= 0 ||
        proj.x < w.cameraMinX - 80 ||
        proj.x > w.cameraMaxX + 80
      ) {
        w.projectiles.splice(i, 1);
      }
    }

    // --- Update Player Weapon Projectiles (Wrench boomerang, Nail Gun, Flare Launcher) ---
    for (let i = w.playerProjectiles.length - 1; i >= 0; i--) {
      const proj = w.playerProjectiles[i];
      proj.ttl -= dt;
      if (proj.weaponId === 'wrench') {
        proj.spinAngle += proj.dir * 19 * dt;
        if (wrenchRendererRef.current) {
          proj.animState = wrenchRendererRef.current.getNextState(
            proj.animState,
            dt,
          );
        }
        if (proj.returning) {
          // Fly smoothly back toward Veer's chest
          const tx = p.x;
          const ty = p.y - 62;
          const dx = tx - proj.x;
          const dy = ty - proj.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 46) {
            // CAUGHT! Refund +1 ammo with crisp clink + glint!
            const maxCap = getWeaponMaxAmmo('wrench', w.upgrades.weaponPower);
            if (w.ammo.wrench < maxCap) {
              w.ammo.wrench += 1;
            }
            spawnParticles(w, p.x, p.y - 62, 8, {
              colors: ['#ffffff', '#5eead4', '#ffd166'],
              speedMin: 80,
              speedMax: 190,
              sizeMin: 3,
              sizeMax: 6,
              gravity: -20,
              ttlMin: 0.14,
              ttlMax: 0.28,
              shape: 'spark',
            });
            spawnFloatingText(w, p.x, p.y - 122, 'CAUGHT +1', '#5eead4', 0.96);
            gameAudio.playSwordClash();
            syncHudFromWorld(w, true);
            w.playerProjectiles.splice(i, 1);
            continue;
          }
          const rSpd = getConfig('wrenchReturnSpeed');
          proj.vx = (dx / Math.max(1, dist)) * rSpd;
          proj.vy = (dy / Math.max(1, dist)) * rSpd;
          proj.x += proj.vx * dt;
          proj.y += proj.vy * dt;
          if (proj.ttl <= 0) {
            w.playerProjectiles.splice(i, 1);
          }
          continue;
        }
        proj.x += proj.vx * dt;
        const traveled = Math.abs(proj.x - proj.originX);
        const hitEdge =
          proj.x <= w.cameraMinX + 26 || proj.x >= w.cameraMaxX - 26;
        if (
          (traveled >= getConfig('wrenchMaxRange') || hitEdge) &&
          proj.hitNothing
        ) {
          proj.returning = true;
          proj.ttl = 2.0;
          gameAudio.playTone({
            type: 'sine',
            freq: 520,
            freqTo: 720,
            dur: 0.08,
            gain: 0.08,
          });
          continue;
        }
      } else if (proj.weaponId === 'nailGun') {
        proj.x += proj.vx * dt;
        if (nailRendererRef.current) {
          proj.animState = nailRendererRef.current.getNextState(
            proj.animState,
            dt,
          );
        }
        if (
          proj.ttl <= 0 ||
          proj.x < w.cameraMinX - 40 ||
          proj.x > w.cameraMaxX + 40
        ) {
          w.playerProjectiles.splice(i, 1);
          continue;
        }
      } else {
        // Flare Launcher: burning smoke & spark trail
        proj.x += proj.vx * dt;
        if (flareRendererRef.current) {
          proj.animState = flareRendererRef.current.getNextState(
            proj.animState,
            dt,
          );
        }
        w.particles.push({
          x: proj.x - proj.dir * 18,
          y: proj.y + (Math.random() - 0.5) * 8,
          vx: -proj.dir * 35 + (Math.random() - 0.5) * 20,
          vy: -25 - Math.random() * 25,
          size: 5 + Math.random() * 5,
          color: Math.random() < 0.55 ? '#f97316' : '#ffd166',
          alpha: 0.85,
          ttl: 0.24,
          maxTtl: 0.24,
          gravity: -40,
          shape: 'circle',
          rot: 0,
          vRot: 0,
        });
        const hitEdge =
          proj.x <= w.cameraMinX + 20 || proj.x >= w.cameraMaxX - 20;
        if (hitEdge || proj.ttl <= 0) {
          detonateFlare(w, proj.x, proj.y, proj.dmg);
          w.playerProjectiles.splice(i, 1);
          continue;
        }
      }

      // Collision vs Enemies
      let removed = false;
      for (const g of w.guards) {
        if (g.state === 'death' || g.state === 'grabbed') continue;
        const gx = g.x - g.hitboxW / 2;
        const gy = g.y - g.hitboxH;
        if (
          rectsOverlap(
            proj.x - proj.radius,
            proj.y - proj.radius,
            proj.radius * 2,
            proj.radius * 2,
            gx,
            gy,
            g.hitboxW,
            g.hitboxH,
          )
        ) {
          if (proj.weaponId === 'flare') {
            detonateFlare(w, proj.x, proj.y, proj.dmg);
            w.playerProjectiles.splice(i, 1);
            removed = true;
            break;
          }

          proj.hitNothing = false;
          const hittingFromFront =
            (proj.vx > 0 && g.facing === 'left') ||
            (proj.vx < 0 && g.facing === 'right');

          if (
            g.kind === 'shield_guard' &&
            g.shieldIntact &&
            hittingFromFront &&
            g.state !== 'stunned'
          ) {
            spawnParticles(w, proj.x, proj.y, 8, {
              colors: ['#e2e8f0', '#ffd166', '#ffffff'],
              speedMin: 120,
              speedMax: 260,
              sizeMin: 3,
              sizeMax: 6,
              gravity: 340,
              ttlMin: 0.14,
              ttlMax: 0.28,
              shape: 'spark',
            });
            spawnFloatingText(
              w,
              g.x,
              g.y - g.hitboxH - 12,
              'BLOCKED',
              '#e2e8f0',
              0.92,
            );
            gameAudio.playSwordClash();
            w.playerProjectiles.splice(i, 1);
            removed = true;
            break;
          }

          const armored = isGuardArmored(g);
          const knockDir: 1 | -1 = proj.vx >= 0 ? 1 : -1;
          g.hp -= proj.dmg;
          g.hitFlashTimer = armored ? 0.08 : 0.12;
          if (armored) {
            g.armorHitFlashTimer = 0.14;
          } else {
            g.hasHitPlayer = false;
            if (proj.weaponId === 'wrench') {
              g.vx = knockDir * 240;
              g.stunBuildup += 42;
            } else {
              // Nail gun lightly juggles airborne enemies!
              if (g.y < groundY - 12) {
                g.vy = Math.min(g.vy, -240);
                g.isAirborneJuggle = true;
              }
              g.vx = knockDir * 95;
              g.stunBuildup += 14;
            }
          }
          w.comboCount += 1;
          w.comboDisplayTimer = 2.0;
          addShake(w, proj.weaponId === 'wrench' ? 5 : 2.5, 0.09);
          spawnParticles(w, proj.x, proj.y, proj.weaponId === 'wrench' ? 10 : 5, {
            colors:
              proj.weaponId === 'wrench'
                ? ['#5eead4', '#ffd166', '#ffffff']
                : ['#ffd166', '#fff7e0'],
            speedMin: 100,
            speedMax: 240,
            sizeMin: 3,
            sizeMax: 6,
            gravity: 260,
            ttlMin: 0.14,
            ttlMax: 0.28,
            shape: 'spark',
          });
          spawnFloatingText(
            w,
            g.x + (Math.random() - 0.5) * 14,
            g.y - g.hitboxH - 8,
            `${proj.dmg}`,
            proj.weaponId === 'wrench' ? '#5eead4' : '#ffd166',
            proj.weaponId === 'wrench' ? 1.15 : 0.95,
          );
          gameAudio.playMeleePunch();
          if (g.hp <= 0) {
            defeatEnemy(w, g);
          } else if (!armored && g.stunBuildup >= 100 && g.y >= groundY - 6) {
            enterEnemyStun(w, g);
          } else if (!armored && proj.weaponId === 'wrench') {
            g.state = 'hurt';
            g.stateTimer = 0.34;
            g.stateDuration = 0.34;
            setGuardAnim(g, 'hurt', true);
          }
          w.playerProjectiles.splice(i, 1);
          removed = true;
          break;
        }
      }
      if (removed) continue;

      // Collision vs Boss 1 (Water Warden) & Boss 2 (Band Leader)
      if (!removed && w.warden && w.warden.active && !w.warden.defeated) {
        const wd = w.warden;
        if (
          rectsOverlap(
            proj.x - proj.radius,
            proj.y - proj.radius,
            proj.radius * 2,
            proj.radius * 2,
            wd.x - wd.hitboxW / 2,
            wd.y - wd.hitboxH,
            wd.hitboxW,
            wd.hitboxH,
          )
        ) {
          if (proj.weaponId === 'flare') {
            detonateFlare(w, proj.x, proj.y, proj.dmg);
          } else {
            proj.hitNothing = false;
            applyDamageToWarden(w, proj.dmg, proj.weaponId === 'wrench');
          }
          w.playerProjectiles.splice(i, 1);
          continue;
        }
      }
      if (!removed && w.bandLeader && w.bandLeader.active && !w.bandLeader.defeated) {
        const bl = w.bandLeader;
        if (
          rectsOverlap(
            proj.x - proj.radius,
            proj.y - proj.radius,
            proj.radius * 2,
            proj.radius * 2,
            bl.x - bl.hitboxW / 2,
            bl.y - bl.hitboxH,
            bl.hitboxW,
            bl.hitboxH,
          )
        ) {
          if (proj.weaponId === 'flare') {
            detonateFlare(w, proj.x, proj.y, proj.dmg);
          } else {
            proj.hitNothing = false;
            applyDamageToBandLeader(
              w,
              proj.dmg,
              proj.vx >= 0 ? 1 : -1,
              proj.weaponId === 'wrench',
            );
          }
          w.playerProjectiles.splice(i, 1);
          continue;
        }
      }

      // Collision vs Breakable Crates
      let hitCrateOrWall = false;
      for (const c of w.crates) {
        if (c.broken) continue;
        const cx = c.x - c.size / 2;
        const cy = c.y - c.size;
        if (
          rectsOverlap(
            proj.x - proj.radius,
            proj.y - proj.radius,
            proj.radius * 2,
            proj.radius * 2,
            cx,
            cy,
            c.size,
            c.size,
          )
        ) {
          if (proj.weaponId === 'flare') {
            detonateFlare(w, proj.x, proj.y, proj.dmg);
          } else {
            proj.hitNothing = false;
            c.hitsRemaining -= proj.weaponId === 'wrench' ? 2 : 1;
            c.hitFlashTimer = 0.12;
            c.shakeTimer = 0.18;
            if (c.hitsRemaining <= 0) {
              breakCrate(w, c);
            } else {
              gameAudio.playMeleePunch();
            }
          }
          w.playerProjectiles.splice(i, 1);
          hitCrateOrWall = true;
          break;
        }
      }
      if (hitCrateOrWall) continue;

      // Collision vs Secret Chamber breakable wall
      const scWall = w.secretChamber.wallRect;
      if (
        scWall &&
        !scWall.broken &&
        rectsOverlap(
          proj.x - proj.radius,
          proj.y - proj.radius,
          proj.radius * 2,
          proj.radius * 2,
          scWall.x,
          scWall.y,
          scWall.w,
          scWall.h,
        )
      ) {
        if (proj.weaponId === 'flare') {
          detonateFlare(w, proj.x, proj.y, proj.dmg);
          scWall.hp = 0;
        } else {
          proj.hitNothing = false;
          scWall.hp -= proj.weaponId === 'wrench' ? 2 : 1;
        }
        scWall.hitFlashTimer = 0.14;
        if (scWall.hp <= 0) {
          scWall.broken = true;
          spawnParticles(
            w,
            scWall.x + scWall.w * 0.5,
            scWall.y + scWall.h * 0.5,
            20,
            {
              colors: ['#9e4736', '#e2a86b', '#5eead4', '#ffd166'],
              speedMin: 100,
              speedMax: 300,
              sizeMin: 5,
              sizeMax: 11,
              gravity: 780,
              ttlMin: 0.35,
              ttlMax: 0.7,
              shape: 'rect',
            },
          );
          gameAudio.playSecretFoundChime();
        } else {
          gameAudio.playCrumbleCreak();
        }
        w.playerProjectiles.splice(i, 1);
        continue;
      }
    }

    // --- Update Expanding Shockwaves ---
    for (let i = w.shockwaves.length - 1; i >= 0; i--) {
      const sw = w.shockwaves[i];
      sw.ttl -= dt;
      if (sw.ttl <= 0) {
        w.shockwaves.splice(i, 1);
        continue;
      }
      const prog = 1 - sw.ttl / sw.maxTtl;
      const startRx = sw.pixelStyle ? 10 : 16;
      sw.radiusX = startRx + (sw.maxRadiusX - startRx) * (1 - Math.pow(1 - prog, 2));
    }

    // Update crates animation & wobble
    for (const c of w.crates) {
      if (c.broken) continue;
      if (c.hitFlashTimer > 0) c.hitFlashTimer = Math.max(0, c.hitFlashTimer - dt);
      if (c.shakeTimer > 0) c.shakeTimer = Math.max(0, c.shakeTimer - dt);
      if (crateRendererRef.current) {
        c.animState = crateRendererRef.current.getNextState(c.animState, dt);
      }
    }

    // Update coins, weapon pickups & health packs
    updateCoins(w, dt);
    updateWeaponPickups(w, dt);
    updateHealthPacks(w, dt);

    // Update particles & floating texts
    updateParticlesAndTexts(w, dt);

    const lookAhead = p.facing === 'right' ? 120 : -40;
    const rawTargetCam = p.x + lookAhead - canvasWidth * 0.45;
    const maxCamForWave = w.waveLocked
      ? Math.max(w.cameraMinX, w.cameraMaxX - canvasWidth)
      : Math.max(0, w.worldWidth - canvasWidth);
    const minCamForWave = w.waveLocked ? w.cameraMinX : 0;
    const clampedTargetCam = clamp(rawTargetCam, minCamForWave, maxCamForWave);
    w.cameraX = approach(w.cameraX, clampedTargetCam, w.waveLocked ? 7 : 5.5, dt);

    // Direct DOM sync for silky Boss Health Bar + delayed drain trail (zero React re-renders!)
    if (bossHudWrapRef.current) {
      const activeWarden =
        w.warden && w.warden.active && !w.warden.defeated ? w.warden : null;
      const activeLeader =
        !activeWarden &&
        w.bandLeader &&
        w.bandLeader.active &&
        !w.bandLeader.defeated
          ? w.bandLeader
          : null;
      const showBoss =
        Boolean(activeWarden || activeLeader) &&
        gameStateRef.current.status === 'PLAYING' &&
        !isGameMenuOpenRef.current &&
        !isShopOpenRef.current;

      bossHudWrapRef.current.style.display = showBoss ? 'flex' : 'none';
      if (showBoss) {
        const isW = Boolean(activeWarden);
        const curHp = isW ? activeWarden!.hp : activeLeader!.hp;
        const maxHp = isW ? activeWarden!.maxHp : activeLeader!.maxHp;
        const trailHp = isW ? activeWarden!.displayHp : activeLeader!.displayHp;
        const pct = clamp((curHp / Math.max(1, maxHp)) * 100, 0, 100);
        const trailPct = clamp((trailHp / Math.max(1, maxHp)) * 100, 0, 100);

        if (bossHudTitleRef.current) {
          bossHudTitleRef.current.textContent = isW
            ? 'WATER WARDEN — PUMP MACHINE'
            : 'DRY WELL BAND LEADER';
        }
        if (bossHudHpRef.current) {
          bossHudHpRef.current.textContent = `${Math.max(0, Math.ceil(curHp))} / ${maxHp}`;
        }
        if (bossHudFillRef.current) {
          bossHudFillRef.current.style.width = `${pct}%`;
          bossHudFillRef.current.style.backgroundColor = isW
            ? activeWarden!.state === 'exposed'
              ? '#5eead4'
              : '#f59e0b'
            : activeLeader!.phase === 2
              ? '#fb7185'
              : '#dc2626';
        }
        if (bossHudTrailRef.current) {
          bossHudTrailRef.current.style.width = `${trailPct}%`;
        }
        if (bossHudBadgeRef.current) {
          if (isW && activeWarden!.state === 'exposed') {
            bossHudBadgeRef.current.style.display = 'inline-flex';
            bossHudBadgeRef.current.textContent = 'CORE OPEN!';
            bossHudBadgeRef.current.style.backgroundColor = '#0f766e';
            bossHudBadgeRef.current.style.borderColor = '#5eead4';
          } else if (!isW && activeLeader!.phase === 2) {
            bossHudBadgeRef.current.style.display = 'inline-flex';
            bossHudBadgeRef.current.textContent = 'PHASE 2';
            bossHudBadgeRef.current.style.backgroundColor = '#881337';
            bossHudBadgeRef.current.style.borderColor = '#fb7185';
          } else if (isW && activeWarden!.phase === 2) {
            bossHudBadgeRef.current.style.display = 'inline-flex';
            bossHudBadgeRef.current.textContent = 'OVERDRIVE';
            bossHudBadgeRef.current.style.backgroundColor = '#92400e';
            bossHudBadgeRef.current.style.borderColor = '#ffd166';
          } else {
            bossHudBadgeRef.current.style.display = 'none';
          }
        }
      }
    }

    // Sync HUD + SDK score
    syncHudFromWorld(w);
    if (w.score !== gameStateRef.current.score) {
      setGameState((prev) => ({
        ...prev,
        score: w.score,
        timer: w.elapsedSec,
      }));
    }
  };

  const updateCoins = (w: WorldSim, dt: number) => {
    const p = w.player;
    const magnetRadius = assistOnRef.current
      ? getConfig('coinMagnetRadius') * 1.5
      : getConfig('coinMagnetRadius');
    const coinScore = getConfig('coinValue');

    for (const coin of w.coins) {
      if (coin.collected) continue;
      coin.age += dt;
      if (coinRendererRef.current) {
        coin.animState = coinRendererRef.current.getNextState(
          coin.animState,
          dt,
        );
      }

      const dx = p.x - coin.x;
      const dy = p.y - 52 - coin.y;
      const dist = Math.hypot(dx, dy);

      if (coin.age > 0.25 && dist < magnetRadius) {
        const pull = 460 * dt;
        const k = Math.max(1, dist);
        coin.x += (dx / k) * pull;
        coin.y += (dy / k) * pull;
        coin.grounded = false;
      } else {
        const prevY = coin.y;
        coin.vy += 1250 * dt;
        coin.x += coin.vx * dt;
        coin.y += coin.vy * dt;
        coin.vx *= coin.grounded ? 0.85 : 0.985;

        // Platform landing
        for (const plat of w.platforms) {
          if (
            coin.vy >= 0 &&
            coin.x > plat.x + 8 &&
            coin.x < plat.x + plat.width - 8 &&
            prevY <= plat.y + 8 &&
            coin.y >= plat.y
          ) {
            coin.y = plat.y;
            if (Math.abs(coin.vy) > 150) {
              coin.vy *= -0.45;
            } else {
              coin.vy = 0;
              coin.grounded = true;
            }
          }
        }
        if (coin.y >= groundY) {
          if (isOverWaterGap(coin.x, w.waterGaps)) {
            coin.x = findNearestSafeGroundX(
              coin.x,
              w.waterGaps,
              24,
              w.worldWidth - 24,
            );
          }
          coin.y = groundY;
          if (Math.abs(coin.vy) > 150) {
            coin.vy *= -0.48;
          } else {
            coin.vy = 0;
            coin.grounded = true;
          }
        }
        coin.x = clamp(coin.x, 24, w.worldWidth - 24);
      }

      // Pickup check
      if (coin.age > 0.14 && Math.hypot(p.x - coin.x, p.y - 52 - coin.y) < 46) {
        coin.collected = true;
        w.coinsCollected += 1;
        w.score += coinScore;
        spawnParticles(w, coin.x, coin.y - 16, 7, {
          colors: ['#ffd166', '#fff7e0', '#f4a340'],
          speedMin: 60,
          speedMax: 160,
          sizeMin: 3,
          sizeMax: 6,
          gravity: 100,
          ttlMin: 0.18,
          ttlMax: 0.36,
          shape: 'spark',
        });
        spawnFloatingText(w, coin.x, coin.y - 34, `+${coinScore}`, '#ffd166', 0.88);
        gameAudio.playCoinPickup();
      }
    }
    w.coins = w.coins.filter((c) => !c.collected);
  };

  const updateWeaponPickups = (w: WorldSim, dt: number) => {
    const p = w.player;
    const magnetRadius = assistOnRef.current
      ? getConfig('coinMagnetRadius') * 1.5
      : getConfig('coinMagnetRadius');

    for (const pk of w.weaponPickups) {
      if (pk.collected) continue;
      pk.age += dt;
      const dx = p.x - pk.x;
      const dy = p.y - 52 - pk.y;
      const dist = Math.hypot(dx, dy);

      if (pk.age > 0.3 && dist < magnetRadius) {
        const pull = 440 * dt;
        const k = Math.max(1, dist);
        pk.x += (dx / k) * pull;
        pk.y += (dy / k) * pull;
        pk.grounded = false;
      } else {
        const prevY = pk.y;
        pk.vy += 1200 * dt;
        pk.x += pk.vx * dt;
        pk.y += pk.vy * dt;
        pk.vx *= pk.grounded ? 0.85 : 0.985;

        for (const plat of w.platforms) {
          if (
            pk.vy >= 0 &&
            pk.x > plat.x + 8 &&
            pk.x < plat.x + plat.width - 8 &&
            prevY <= plat.y + 8 &&
            pk.y >= plat.y
          ) {
            pk.y = plat.y;
            if (Math.abs(pk.vy) > 150) {
              pk.vy *= -0.4;
            } else {
              pk.vy = 0;
              pk.grounded = true;
            }
          }
        }
        if (pk.y >= groundY) {
          if (isOverWaterGap(pk.x, w.waterGaps)) {
            pk.x = findNearestSafeGroundX(
              pk.x,
              w.waterGaps,
              30,
              w.worldWidth - 30,
            );
          }
          pk.y = groundY;
          if (Math.abs(pk.vy) > 150) {
            pk.vy *= -0.44;
          } else {
            pk.vy = 0;
            pk.grounded = true;
          }
        }
        pk.x = clamp(pk.x, 30, w.worldWidth - 30);
      }

      if (pk.age > 0.18 && Math.hypot(p.x - pk.x, p.y - 52 - pk.y) < 52) {
        pk.collected = true;
        const meta = WEAPON_META[pk.weaponId];
        const maxCap = getWeaponMaxAmmo(pk.weaponId, w.upgrades.weaponPower);
        const before = w.ammo[pk.weaponId];
        const nextVal = Math.min(maxCap, before + pk.amount);
        const added = nextVal - before;
        w.ammo[pk.weaponId] = nextVal;
        // Auto-equip if currently equipped weapon is empty!
        if (w.ammo[w.equippedWeapon] <= 0 && nextVal > 0) {
          w.equippedWeapon = pk.weaponId;
        }
        spawnParticles(w, pk.x, pk.y - 22, 10, {
          colors: ['#ffffff', meta.accentColor, '#ffd166'],
          speedMin: 80,
          speedMax: 200,
          sizeMin: 4,
          sizeMax: 7,
          gravity: 80,
          ttlMin: 0.18,
          ttlMax: 0.36,
          shape: 'spark',
        });
        const label =
          added > 0
            ? `+${added} ${meta.name.toUpperCase()}`
            : `${meta.name.toUpperCase()} FULL`;
        spawnFloatingText(w, pk.x, pk.y - 44, label, '#5eead4', 1.0);
        gameAudio.playConfirmSelect();
        syncHudFromWorld(w, true);
      }
    }
    w.weaponPickups = w.weaponPickups.filter((pk) => !pk.collected);
  };

  const updateHealthPacks = (w: WorldSim, dt: number) => {
    const p = w.player;
    const needsHeal = p.hp < p.maxHp && p.hp > 0;
    const magnetRadius = assistOnRef.current
      ? getConfig('coinMagnetRadius') * 1.5
      : getConfig('coinMagnetRadius');

    for (const pack of w.healthPacks) {
      if (pack.collected) continue;
      pack.age += dt;
      if (healthPackRendererRef.current) {
        pack.animState = healthPackRendererRef.current.getNextState(
          pack.animState,
          dt,
        );
      }

      const dx = p.x - pack.x;
      const dy = p.y - 52 - pack.y;
      const dist = Math.hypot(dx, dy);

      if (needsHeal && pack.age > 0.3 && dist < magnetRadius) {
        const pull = 440 * dt;
        const k = Math.max(1, dist);
        pack.x += (dx / k) * pull;
        pack.y += (dy / k) * pull;
        pack.grounded = false;
      } else {
        const prevY = pack.y;
        pack.vy += 1200 * dt;
        pack.x += pack.vx * dt;
        pack.y += pack.vy * dt;
        pack.vx *= pack.grounded ? 0.85 : 0.985;

        for (const plat of w.platforms) {
          if (
            pack.vy >= 0 &&
            pack.x > plat.x + 8 &&
            pack.x < plat.x + plat.width - 8 &&
            prevY <= plat.y + 8 &&
            pack.y >= plat.y
          ) {
            pack.y = plat.y;
            if (Math.abs(pack.vy) > 150) {
              pack.vy *= -0.4;
            } else {
              pack.vy = 0;
              pack.grounded = true;
            }
          }
        }
        if (pack.y >= groundY) {
          if (isOverWaterGap(pack.x, w.waterGaps)) {
            pack.x = findNearestSafeGroundX(
              pack.x,
              w.waterGaps,
              30,
              w.worldWidth - 30,
            );
          }
          pack.y = groundY;
          if (Math.abs(pack.vy) > 150) {
            pack.vy *= -0.42;
          } else {
            pack.vy = 0;
            pack.grounded = true;
          }
        }
        pack.x = clamp(pack.x, 30, w.worldWidth - 30);
      }

      // Keep on ground when Veer is at full HP so it is never wasted!
      if (
        needsHeal &&
        pack.age > 0.18 &&
        Math.hypot(p.x - pack.x, p.y - 52 - pack.y) < 52
      ) {
        pack.collected = true;
        const before = Math.ceil(p.hp);
        p.hp = Math.min(p.maxHp, p.hp + pack.healAmount);
        const healed = Math.max(0, Math.ceil(p.hp) - before);
        spawnParticles(w, pack.x, pack.y - 22, 14, {
          colors: ['#ffffff', '#4ade80', '#10b981', '#ffd166'],
          speedMin: 80,
          speedMax: 220,
          sizeMin: 4,
          sizeMax: 8,
          gravity: -40,
          ttlMin: 0.24,
          ttlMax: 0.48,
          shape: 'spark',
        });
        spawnFloatingText(
          w,
          pack.x,
          pack.y - 46,
          `+${healed > 0 ? healed : pack.healAmount} HP`,
          '#4ade80',
          1.18,
        );
        gameAudio.playHealChime();
        syncHudFromWorld(w, true);
      }
    }
    w.healthPacks = w.healthPacks.filter((pack) => !pack.collected);
  };

  const updateParticlesAndTexts = (w: WorldSim, dt: number) => {
    for (let i = w.particles.length - 1; i >= 0; i--) {
      const pt = w.particles[i];
      pt.ttl -= dt;
      if (pt.ttl <= 0) {
        w.particles.splice(i, 1);
        continue;
      }
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vRot * dt;
      pt.alpha = Math.max(0, pt.ttl / pt.maxTtl);
    }
    for (let i = w.floatingTexts.length - 1; i >= 0; i--) {
      const ft = w.floatingTexts[i];
      ft.ttl -= dt;
      if (ft.ttl <= 0) {
        w.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
      ft.vy *= 0.94;
    }
  };

  const drawContactShadow = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radiusX: number,
    radiusY: number,
    alpha = 0.35,
  ) => {
    ctx.save();
    ctx.fillStyle = `rgba(20, 11, 24, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, radiusX), Math.max(0, radiusY), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    prepareCanvas(ctx, canvasWidth, canvasHeight);
    ctx.imageSmoothingEnabled = false; // Crisp pixel art style

    const w = worldRef.current;
    if (!w) return;
    const p = w.player;
    const levelDef = LEVELS[w.levelIndex] ?? LEVELS[0];
    const isCanal = levelDef.atmosphere === 'canal';
    const isCamp = levelDef.atmosphere === 'camp';
    const isDamTop = levelDef.atmosphere === 'dam_top';
    const isControlRoom = levelDef.atmosphere === 'control_room';

    // 1. Level Background with smooth mirrored ping-pong parallax
    drawBackground(
      ctx,
      assets[levelDef.bgKey],
      canvasWidth,
      canvasHeight,
      isCanal
        ? '#111827'
        : isCamp
          ? '#131129'
          : isDamTop || isControlRoom
            ? '#1e293b'
            : THEME.colors.skyDeepPlum,
      w.cameraX * 0.35,
      0,
    );

    // Atmospheric lighting wash per level
    if (isCanal) {
      const moodGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
      moodGrad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
      moodGrad.addColorStop(0.65, 'rgba(15, 23, 42, 0.14)');
      moodGrad.addColorStop(1, 'rgba(10, 38, 48, 0.32)');
      ctx.fillStyle = moodGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      const lanternPulse = 0.85 + Math.sin(w.timeAccum * 5.2) * 0.15;
      for (const lx of [150, 640, 1130]) {
        const lGrad = ctx.createRadialGradient(lx, 310, 10, lx, 310, 165);
        lGrad.addColorStop(
          0,
          `rgba(251, 191, 36, ${(0.18 * lanternPulse).toFixed(3)})`,
        );
        lGrad.addColorStop(
          0.55,
          `rgba(217, 119, 6, ${(0.07 * lanternPulse).toFixed(3)})`,
        );
        lGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
        ctx.fillStyle = lGrad;
        ctx.beginPath();
        ctx.arc(lx, 310, 165, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isCamp) {
      const campGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
      campGrad.addColorStop(0, 'rgba(15, 16, 42, 0.24)');
      campGrad.addColorStop(0.65, 'rgba(15, 16, 42, 0.12)');
      campGrad.addColorStop(1, 'rgba(30, 18, 22, 0.34)');
      ctx.fillStyle = campGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } else if (isDamTop) {
      const dtGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
      dtGrad.addColorStop(0, 'rgba(30, 41, 59, 0.18)');
      dtGrad.addColorStop(0.55, 'rgba(251, 191, 36, 0.06)');
      dtGrad.addColorStop(1, 'rgba(15, 23, 42, 0.26)');
      ctx.fillStyle = dtGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } else if (isControlRoom) {
      const crGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
      crGrad.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
      crGrad.addColorStop(0.55, 'rgba(244, 163, 64, 0.08)');
      crGrad.addColorStop(1, 'rgba(15, 23, 42, 0.3)');
      ctx.fillStyle = crGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } else {
      const horizonGrad = ctx.createLinearGradient(
        0,
        groundY - 220,
        0,
        groundY + 12,
      );
      horizonGrad.addColorStop(0, 'rgba(38, 20, 44, 0)');
      horizonGrad.addColorStop(1, 'rgba(38, 20, 44, 0.22)');
      ctx.fillStyle = horizonGrad;
      ctx.fillRect(0, groundY - 220, canvasWidth, 232);
    }

    // Ambient dust / cool canal mist / golden camp ember motes
    for (const m of w.dustMotes) {
      ctx.fillStyle = isCanal
        ? `rgba(153, 246, 228, ${(m.alpha * 0.72).toFixed(2)})`
        : isCamp
          ? `rgba(251, 191, 36, ${(m.alpha * 0.85).toFixed(2)})`
          : isDamTop
            ? `rgba(226, 232, 240, ${(m.alpha * 0.68).toFixed(2)})`
            : `rgba(255, 224, 150, ${m.alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(m.x), Math.round(m.y), m.size, m.size);
    }

    const shakeX =
      w.shakeTimer > 0 ? (Math.random() - 0.5) * 2 * w.shakeIntensity : 0;
    const shakeY =
      w.shakeTimer > 0 ? (Math.random() - 0.5) * 1.6 * w.shakeIntensity : 0;

    ctx.save();
    ctx.translate(Math.round(-w.cameraX + shakeX), Math.round(shakeY));

    // 2. Animated Canal Water Gaps (drawn behind stone curb embankments!)
    for (const gap of w.waterGaps) {
      if (gap.xEnd < w.cameraX - 40 || gap.xStart > w.cameraX + canvasWidth + 40) {
        continue;
      }
      const gw = gap.xEnd - gap.xStart;
      const waterTopY = groundY + 26;
      const waterH = canvasHeight - waterTopY + 40;

      ctx.fillStyle = '#091521';
      ctx.fillRect(gap.xStart, groundY - 4, gw, canvasHeight - groundY + 44);

      const wGrad = ctx.createLinearGradient(0, waterTopY, 0, canvasHeight);
      wGrad.addColorStop(0, '#0e7490');
      wGrad.addColorStop(0.28, '#0f4c5c');
      wGrad.addColorStop(1, '#082032');
      ctx.fillStyle = wGrad;
      ctx.fillRect(gap.xStart, waterTopY, gw, waterH);

      const step = 16;
      for (let wx = gap.xStart; wx < gap.xEnd; wx += step) {
        const wave = Math.sin(w.timeAccum * 4.5 + wx * 0.06) * 4;
        const wWidth = Math.min(step + 2, gap.xEnd - wx);
        ctx.fillStyle = '#67e8f9';
        ctx.fillRect(wx, Math.round(waterTopY + wave - 2), wWidth, 5);
        ctx.fillStyle = '#ecfeff';
        if ((Math.floor(wx / step) + Math.floor(w.timeAccum * 4)) % 3 === 0) {
          ctx.fillRect(
            wx + 2,
            Math.round(waterTopY + wave - 4),
            Math.max(4, wWidth - 4),
            3,
          );
        }
        const wave2 = Math.cos(w.timeAccum * 3.2 + wx * 0.05) * 3;
        ctx.fillStyle = 'rgba(94, 234, 212, 0.28)';
        ctx.fillRect(
          wx + 2,
          Math.round(waterTopY + 28 + wave2),
          Math.max(4, wWidth - 6),
          3,
        );
      }
    }

    // 2.5 Repeated Ground Stone Strip (clipped cleanly around water gaps!)
    const tileW = isCanal
      ? getConfig('assetCanalTileWidth')
      : isCamp
        ? getConfig('assetCampTileWidth')
        : isControlRoom
          ? getConfig('assetControlRoomTileWidth')
          : isDamTop
            ? getConfig('assetDamTopTileWidth')
            : getConfig('assetStreetTileWidth');
    const tileH = isCanal
      ? getConfig('assetCanalTileHeight')
      : isCamp
        ? getConfig('assetCampTileHeight')
        : isControlRoom
          ? getConfig('assetControlRoomTileHeight')
          : isDamTop
            ? getConfig('assetDamTopTileHeight')
            : getConfig('assetStreetTileHeight');
    const tileImg = assets[levelDef.groundTileKey];
    const startTile = Math.max(0, Math.floor(w.cameraX / tileW) - 1);
    const endTile = Math.min(
      Math.ceil(w.worldWidth / tileW) + 1,
      Math.ceil((w.cameraX + canvasWidth) / tileW) + 1,
    );

    if (w.waterGaps.length === 0) {
      if (isDamTop || isControlRoom) {
        // Dark steel apron below the deck tile on Levels 4 & 5 so bottom edge stays solid
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(w.cameraX - 20, groundY + tileH - 18, canvasWidth + 40, canvasHeight - groundY);
      }
      for (let i = startTile; i <= endTile; i++) {
        const tx = i * tileW;
        const ty = groundY - 8;
        drawAsset(ctx, tileImg, tx, ty, tileW + 1, tileH, (c) => {
          c.fillStyle = isDamTop
            ? '#64748b'
            : isCamp
              ? '#475569'
              : THEME.colors.sandstone;
          c.fillRect(tx, ty, tileW + 1, 22);
          c.fillStyle = isDamTop
            ? '#334155'
            : isCamp
              ? '#27272a'
              : THEME.colors.terracotta;
          c.fillRect(tx, ty + 22, tileW + 1, tileH - 22);
          c.strokeStyle = THEME.colors.inkDark;
          c.lineWidth = 3;
          c.strokeRect(tx, ty, tileW, tileH);
        });
      }
    } else {
      const segments: Array<{x1: number; x2: number}> = [];
      let cursor = 0;
      const sortedGaps = [...w.waterGaps].sort((a, b) => a.xStart - b.xStart);
      for (const gap of sortedGaps) {
        if (gap.xStart > cursor) {
          segments.push({x1: cursor, x2: gap.xStart});
        }
        cursor = gap.xEnd;
      }
      if (cursor < w.worldWidth + tileW) {
        segments.push({x1: cursor, x2: w.worldWidth + tileW});
      }
      for (const seg of segments) {
        if (seg.x2 < w.cameraX - 40 || seg.x1 > w.cameraX + canvasWidth + 40) {
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(seg.x1, groundY - 16, seg.x2 - seg.x1, tileH + 36);
        ctx.clip();
        const segStart = Math.max(0, Math.floor(seg.x1 / tileW));
        const segEnd = Math.ceil(seg.x2 / tileW);
        for (let i = segStart; i <= segEnd; i++) {
          const tx = i * tileW;
          const ty = groundY - 8;
          drawAsset(ctx, tileImg, tx, ty, tileW + 1, tileH, (c) => {
            c.fillStyle = '#334155';
            c.fillRect(tx, ty, tileW + 1, 22);
            c.fillStyle = '#1e293b';
            c.fillRect(tx, ty + 22, tileW + 1, tileH - 22);
            c.strokeStyle = THEME.colors.inkDark;
            c.lineWidth = 3;
            c.strokeRect(tx, ty, tileW, tileH);
          });
        }
        ctx.restore();

        if (seg.x1 > 0) {
          ctx.fillStyle = '#64748b';
          ctx.fillRect(seg.x1, groundY - 6, 6, 22);
          ctx.fillStyle = '#140b18';
          ctx.fillRect(seg.x1 - 2, groundY - 6, 3, canvasHeight - groundY + 30);
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(seg.x1 + 1, groundY - 10, 10, 4);
        }
        if (seg.x2 < w.worldWidth) {
          ctx.fillStyle = '#64748b';
          ctx.fillRect(seg.x2 - 6, groundY - 6, 6, 22);
          ctx.fillStyle = '#140b18';
          ctx.fillRect(seg.x2 - 1, groundY - 6, 3, canvasHeight - groundY + 30);
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(seg.x2 - 11, groundY - 10, 10, 4);
        }
      }
    }

    // 3. Platforms (+ subtle dashed brass guide rail tracks for moving platforms!)
    for (const plat of w.platforms) {
      const isMoving =
        (plat.moveSpeed ?? 0) > 0 &&
        ((plat.moveAmpX ?? 0) > 0 || (plat.moveAmpY ?? 0) > 0);
      if (isMoving) {
        const ampX = plat.moveAmpX ?? 0;
        const ampY = plat.moveAmpY ?? 0;
        const x1 = plat.baseX + plat.width / 2 - ampX;
        const y1 = plat.baseY + 24 - ampY;
        const x2 = plat.baseX + plat.width / 2 + ampX;
        const y2 = plat.baseY + 24 + ampY;
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 163, 64, 0.48)';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x1, y1, 5, 0, Math.PI * 2);
        ctx.arc(x2, y2, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (
        plat.x + plat.width < w.cameraX - 40 ||
        plat.x > w.cameraX + canvasWidth + 40
      ) {
        continue;
      }
      // Grounded masonry/timber support pillars beneath tall stepped ledges
      if (plat.showPillars && plat.y < groundY - 24) {
        ctx.save();
        const pillarW = 20;
        const pillarH = Math.max(0, groundY - plat.y - 12);
        for (const px of [plat.x + 18, plat.x + plat.width - 38]) {
          ctx.fillStyle = isCanal || isDamTop ? '#1e293b' : '#3d2116';
          ctx.fillRect(px, plat.y + 12, pillarW, pillarH);
          ctx.fillStyle = isCanal || isDamTop ? '#334155' : '#593122';
          ctx.fillRect(px + 3, plat.y + 12, 6, pillarH);
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 2;
          ctx.strokeRect(px, plat.y + 12, pillarW, pillarH);
        }
        ctx.restore();
      }
      const pKey = plat.spriteKey ?? levelDef.platformKey;
      const drawPlatY = plat.isRopeBridge ? plat.y - 48 : plat.y - 6;
      drawAsset(
        ctx,
        assets[pKey],
        plat.x,
        drawPlatY,
        plat.width,
        plat.height,
        (c) => {
          c.fillStyle = isCanal || isDamTop ? '#475569' : THEME.colors.woodLight;
          c.fillRect(plat.x, plat.y, plat.width, 20);
          c.fillStyle = isCanal || isDamTop ? '#1e293b' : THEME.colors.woodDark;
          c.fillRect(plat.x, plat.y + 20, plat.width, plat.height - 20);
          c.strokeStyle = THEME.colors.inkDark;
          c.lineWidth = 3;
          c.strokeRect(plat.x, plat.y, plat.width, 22);
        },
      );
    }

    // 3.1 Hidden Secret Chamber Alcove, Subtle Clue & Permanent Upgrade Relic
    {
      const sc = w.secretChamber;
      if (sc.x + sc.width > w.cameraX - 80 && sc.x < w.cameraX + canvasWidth + 80) {
        ctx.save();
        // Warm cozy alcove interior backdrop
        const roomGrad = ctx.createLinearGradient(sc.x, sc.y, sc.x, sc.y + sc.height);
        roomGrad.addColorStop(0, '#1e1124');
        roomGrad.addColorStop(1, '#3b2136');
        ctx.fillStyle = roomGrad;
        ctx.fillRect(sc.x, sc.y, sc.width, sc.height);
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 3;
        ctx.strokeRect(sc.x, sc.y, sc.width, sc.height);

        // Soft golden treasure shimmer inside revealed chamber
        if (sc.revealed) {
          const glow = ctx.createRadialGradient(
            sc.relicX,
            sc.relicY - 34,
            8,
            sc.relicX,
            sc.relicY - 34,
            130,
          );
          glow.addColorStop(0, 'rgba(255, 209, 102, 0.34)');
          glow.addColorStop(0.6, 'rgba(94, 234, 212, 0.14)');
          glow.addColorStop(1, 'rgba(20, 184, 166, 0)');
          ctx.fillStyle = glow;
          ctx.fillRect(sc.x, sc.y, sc.width, sc.height);
        }

        // Permanent Upgrade Relic spritesheet (or subtle dimmed pedestal if already owned!)
        if (!sc.relicCollected) {
          const rSize = getConfig('assetSecretRelicSize');
          const rBob = Math.sin(w.timeAccum * 4.5) * 6;
          const rg = ctx.createRadialGradient(
            sc.relicX,
            sc.relicY - 28 - rBob,
            4,
            sc.relicX,
            sc.relicY - 28 - rBob,
            42,
          );
          rg.addColorStop(0, 'rgba(94, 234, 212, 0.55)');
          rg.addColorStop(0.55, 'rgba(255, 209, 102, 0.3)');
          rg.addColorStop(1, 'rgba(255, 209, 102, 0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(sc.relicX, sc.relicY - 28 - rBob, 42, 0, Math.PI * 2);
          ctx.fill();

          secretRelicRendererRef.current?.draw(
            ctx,
            sc.relicAnimState,
            sc.relicX - rSize / 2,
            sc.relicY - rSize - rBob,
            rSize,
            rSize,
            assets,
            false,
          );
        }

        // Dark foreground shroud smoothly fades away once Veer steps inside!
        if (sc.shroudAlpha > 0.02) {
          ctx.fillStyle = `rgba(18, 10, 22, ${(0.88 * sc.shroudAlpha).toFixed(3)})`;
          ctx.fillRect(sc.x, sc.y, sc.width, sc.height);
        }

        // Breakable Secret Wall Panel + subtle environmental clue!
        if (sc.wallRect && !sc.wallRect.broken) {
          const wr = sc.wallRect;
          ctx.fillStyle =
            wr.hitFlashTimer > 0
              ? '#fff7e0'
              : sc.clueKind === 'steam_hatch'
                ? '#475569'
                : '#7c3628';
          ctx.fillRect(wr.x, wr.y, wr.w, wr.h);
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 3;
          ctx.strokeRect(wr.x, wr.y, wr.w, wr.h);
          // Subtle fracture crack lines
          ctx.strokeStyle = sc.clueKind === 'steam_hatch' ? '#67e8f9' : '#26142c';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(wr.x + 8, wr.y + 18);
          ctx.lineTo(wr.x + 22, wr.y + 48);
          ctx.lineTo(wr.x + 12, wr.y + 84);
          ctx.lineTo(wr.x + 28, wr.y + 118);
          ctx.stroke();
          // Subtle environmental clue glint / fluttering teal ribbon
          const glint = 0.45 + Math.sin(w.timeAccum * 5.2) * 0.35;
          if (sc.clueKind === 'ribbon_crack') {
            ctx.fillStyle = '#14b8a6';
            const sway = Math.sin(w.timeAccum * 6) * 5;
            ctx.fillRect(wr.x - 10 + sway * 0.4, wr.y + 34, 12, 5);
            ctx.fillRect(wr.x - 12 + sway, wr.y + 39, 10, 14);
          } else if (sc.clueKind === 'steam_hatch') {
            ctx.fillStyle = `rgba(103, 232, 249, ${glint.toFixed(2)})`;
            ctx.fillRect(wr.x + 4, wr.y + 24, 6, 12);
            ctx.fillRect(wr.x - 6, wr.y + 62 + Math.sin(w.timeAccum * 8) * 6, 5, 5);
          }
          ctx.fillStyle = `rgba(255, 209, 102, ${(glint * 0.85).toFixed(2)})`;
          ctx.fillRect(wr.x - 4, wr.y + 52, 4, 4);
        } else if (!sc.revealed) {
          // Subtle clue for ladder / climb-wall hidden chambers
          const glint = 0.55 + Math.sin(w.timeAccum * 4.5) * 0.35;
          ctx.fillStyle =
            sc.clueKind === 'amber_lantern'
              ? `rgba(251, 191, 36, ${glint.toFixed(2)})`
              : `rgba(94, 234, 212, ${glint.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sc.x + 20, sc.y + sc.height - 26, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 3.2 Climbable Walls (unmistakable horizontal grip-notches + teal/amber chalk-glint edge strip!)
    for (const cw of w.climbWalls) {
      if (cw.x + cw.width < w.cameraX - 40 || cw.x > w.cameraX + canvasWidth + 40) {
        continue;
      }
      ctx.save();
      const baseColor =
        cw.style === 'terracotta'
          ? '#6e3428'
          : cw.style === 'canal'
            ? '#334155'
            : cw.style === 'camp'
              ? '#4a3728'
              : '#475569';
      const trimColor = cw.style === 'terracotta' ? '#f4a340' : '#5eead4';
      ctx.fillStyle = baseColor;
      ctx.fillRect(cw.x, cw.y, cw.width, cw.height);
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.lineWidth = 3;
      ctx.strokeRect(cw.x, cw.y, cw.width, cw.height);
      // Walkable top cap
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cw.x - 2, cw.y, cw.width + 4, 12);
      ctx.strokeRect(cw.x - 2, cw.y, cw.width + 4, 12);
      // Chalk-glint grip notches along BOTH climbable vertical faces
      for (let ny = cw.y + 24; ny < cw.y + cw.height - 12; ny += 24) {
        ctx.fillStyle = trimColor;
        ctx.fillRect(cw.x - 3, ny, 9, 5);
        ctx.fillRect(cw.x + cw.width - 6, ny, 9, 5);
        ctx.fillStyle = 'rgba(20, 11, 24, 0.55)';
        ctx.fillRect(cw.x + 12, ny + 2, cw.width - 24, 3);
      }
      ctx.restore();
    }

    // 3.25 Vertically Tiled Climbable Ladders (aspect-ratio preserved, brass top cap!)
    const ladAspect = getConfig('assetLadderAspectRatio');
    for (const lad of w.ladders) {
      if (lad.x < w.cameraX - 80 || lad.x > w.cameraX + canvasWidth + 80) {
        continue;
      }
      const totalH = Math.max(20, lad.bottomY - lad.topY);
      const tileH = Math.round(lad.width / ladAspect);
      const lx = Math.round(lad.x - lad.width / 2);
      ctx.save();
      ctx.beginPath();
      ctx.rect(lx - 4, lad.topY, lad.width + 8, totalH);
      ctx.clip();
      for (let ty = lad.topY; ty < lad.bottomY; ty += tileH) {
        drawAsset(ctx, assets['climb_ladder'], lx, ty, lad.width, tileH, (c) => {
          c.fillStyle = '#78350f';
          c.fillRect(lx, ty, 8, tileH);
          c.fillRect(lx + lad.width - 8, ty, 8, tileH);
          for (let ry = ty + 14; ry < ty + tileH; ry += 26) {
            c.fillStyle = '#f59e0b';
            c.fillRect(lx + 4, ry, lad.width - 8, 6);
          }
        });
      }
      ctx.restore();
      // Glowing brass top cap for instant climb readability
      ctx.save();
      ctx.fillStyle = '#ffd166';
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.lineWidth = 2;
      ctx.fillRect(lx - 3, lad.topY - 3, lad.width + 6, 7);
      ctx.strokeRect(lx - 3, lad.topY - 3, lad.width + 6, 7);
      ctx.restore();
    }

    // 3.3 Crumbling Platforms (solid -> shaking -> gone -> respawning)
    for (const cp of w.crumblingPlatforms) {
      if (cp.state === 'gone') continue;
      if (cp.x + cp.width < w.cameraX - 40 || cp.x > w.cameraX + canvasWidth + 40) {
        continue;
      }
      const jx =
        cp.state === 'shaking'
          ? Math.sin(w.timeAccum * 58 + cp.shakeSeed) * 3.2
          : 0;
      const alpha =
        cp.state === 'respawning'
          ? clamp(1 - cp.timer / getConfig('crumbleRespawnSec'), 0.15, 1)
          : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (cp.state === 'shaking' && Math.floor(w.timeAccum * 20) % 2 === 0) {
        try {
          ctx.filter = 'brightness(1.5) saturate(1.3)';
        } catch {
          // Ignore unsupported filter
        }
      }
      drawAsset(
        ctx,
        assets['crumbling_platform'],
        cp.x + jx,
        cp.y - 4,
        cp.width,
        cp.height,
        (c) => {
          c.fillStyle = cp.state === 'shaking' ? '#f59e0b' : '#b45309';
          c.fillRect(cp.x + jx, cp.y, cp.width, 22);
          c.strokeStyle = THEME.colors.inkDark;
          c.lineWidth = 3;
          c.strokeRect(cp.x + jx, cp.y, cp.width, 22);
        },
      );
      ctx.restore();
    }

    // 3.32 Timed Hazards Between Fights (Steam / Geyser / Ember / Exhaust)
    for (const hz of w.timedHazards) {
      if (hz.x < w.cameraX - 80 || hz.x > w.cameraX + canvasWidth + 80) continue;
      ctx.save();
      const baseColor =
        hz.style === 'geyser'
          ? '#0e7490'
          : hz.style === 'ember'
            ? '#b45309'
            : hz.style === 'exhaust'
              ? '#0284c7'
              : '#64748b';
      const glowColor =
        hz.style === 'geyser'
          ? '#67e8f9'
          : hz.style === 'ember'
            ? '#fb923c'
            : hz.style === 'exhaust'
              ? '#e0f2fe'
              : '#fef3c7';
      // Metal vent grate
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.lineWidth = 3;
      ctx.fillRect(hz.x - hz.width / 2, hz.y - 10, hz.width, 14);
      ctx.strokeRect(hz.x - hz.width / 2, hz.y - 10, hz.width, 14);
      if (hz.phase === 'warning') {
        const blink = 0.55 + Math.sin(w.timeAccum * 28) * 0.4;
        ctx.fillStyle = glowColor;
        ctx.globalAlpha = blink;
        ctx.fillRect(hz.x - hz.width * 0.45, hz.y - 16, hz.width * 0.9, 8);
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = 2;
        ctx.strokeRect(hz.x - hz.width * 0.35, hz.y - 36, hz.width * 0.7, 20);
      } else if (hz.phase === 'active') {
        const jetGrad = ctx.createLinearGradient(hz.x, hz.y, hz.x, hz.y - hz.jetHeight);
        jetGrad.addColorStop(0, glowColor);
        jetGrad.addColorStop(0.55, baseColor);
        jetGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = jetGrad;
        ctx.fillRect(
          hz.x - hz.width * 0.42,
          hz.y - hz.jetHeight,
          hz.width * 0.84,
          hz.jetHeight,
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.fillRect(
          hz.x - hz.width * 0.16,
          hz.y - hz.jetHeight * 0.9,
          hz.width * 0.32,
          hz.jetHeight * 0.9,
        );
      }
      ctx.restore();
    }

    // 3.35 Mid-Level Checkpoint Lantern Posts (muted slate -> bright pulsing teal-gold glow!)
    const cpH = getConfig('assetCheckpointHeight');
    const cpW = Math.round(cpH * getConfig('assetCheckpointAspectRatio')) + 10;
    for (const cp of w.checkpoints) {
      if (cp.x < w.cameraX - 100 || cp.x > w.cameraX + canvasWidth + 100) {
        continue;
      }
      ctx.save();
      if (cp.activated) {
        const pulse = 0.78 + Math.sin(w.timeAccum * 6.5 + cp.x) * 0.22;
        const glow = ctx.createRadialGradient(
          cp.x + 8,
          cp.y - cpH * 0.76,
          8,
          cp.x + 8,
          cp.y - cpH * 0.76,
          88 * pulse,
        );
        glow.addColorStop(0, `rgba(94, 234, 212, ${(0.62 * pulse).toFixed(3)})`);
        glow.addColorStop(0.55, `rgba(255, 209, 102, ${(0.28 * pulse).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(20, 184, 166, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cp.x + 8, cp.y - cpH * 0.76, 88 * pulse, 0, Math.PI * 2);
        ctx.fill();
      } else {
        try {
          ctx.filter = 'saturate(0.18) brightness(0.75)';
        } catch {
          // Ignore unsupported filter
        }
      }
      checkpointRendererRef.current?.draw(
        ctx,
        cp.animState,
        cp.x - cpW / 2,
        cp.y - cpH + 6,
        cpW,
        cpH,
        assets,
        false,
      );
      ctx.restore();
    }

    // 3.4 Animated End-of-Level Exit Gate / Arrow Marker (bright beacon once Wave 3 clears!)
    {
      const ex = levelDef.exitX;
      if (ex > w.cameraX - 220 && ex < w.cameraX + canvasWidth + 220) {
        const unlocked = w.levelExitUnlocked;
        const pulse = 0.72 + Math.sin(w.timeAccum * 9) * 0.28;
        ctx.save();

        // Ground beacon glow ring when unlocked
        if (unlocked) {
          const bgGlow = ctx.createRadialGradient(
            ex,
            groundY - 12,
            10,
            ex,
            groundY - 12,
            110 * pulse,
          );
          bgGlow.addColorStop(0, `rgba(94, 234, 212, ${(0.5 * pulse).toFixed(3)})`);
          bgGlow.addColorStop(0.55, `rgba(255, 209, 102, ${(0.24 * pulse).toFixed(3)})`);
          bgGlow.addColorStop(1, 'rgba(20, 184, 166, 0)');
          ctx.fillStyle = bgGlow;
          ctx.beginPath();
          ctx.ellipse(ex, groundY - 4, 105 * pulse, 28, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 209, 102, ${(0.78 * pulse).toFixed(2)})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(ex, groundY + 2, 58 + 8 * pulse, 12, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Sturdy pixel-art Exit Gate archway frame grounded on groundY
        const gateW = 92;
        const gateH = 162;
        ctx.fillStyle = unlocked ? '#0f766e' : '#334155';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 4;
        // Left & right pillars
        ctx.fillRect(ex - gateW / 2, groundY - gateH, 16, gateH);
        ctx.strokeRect(ex - gateW / 2, groundY - gateH, 16, gateH);
        ctx.fillRect(ex + gateW / 2 - 16, groundY - gateH, 16, gateH);
        ctx.strokeRect(ex + gateW / 2 - 16, groundY - gateH, 16, gateH);
        // Top crossbar header
        ctx.fillStyle = unlocked ? '#ffd166' : '#475569';
        ctx.fillRect(ex - gateW / 2 - 10, groundY - gateH - 18, gateW + 20, 22);
        ctx.strokeRect(ex - gateW / 2 - 10, groundY - gateH - 18, gateW + 20, 22);

        // Illuminated Dam Sluice Console prop on Level 5!
        if (isControlRoom) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(ex - 28, groundY - 72, 56, 72);
          ctx.strokeRect(ex - 28, groundY - 72, 56, 72);
          const blink = Math.floor(w.timeAccum * 6) % 2 === 0;
          ctx.fillStyle = unlocked ? (blink ? '#5eead4' : '#ffd166') : '#475569';
          ctx.fillRect(ex - 18, groundY - 60, 36, 18);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(ex - 16, groundY - 34, 8, 8);
          ctx.fillStyle = '#22c55e';
          ctx.fillRect(ex - 4, groundY - 34, 8, 8);
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(ex + 8, groundY - 34, 8, 8);
        }

        if (unlocked) {
          // Animated glowing chevron arrows (>>>) inside the gate pointing right!
          const shift = (w.timeAccum * 46) % 28;
          for (let ci = 0; ci < 3; ci++) {
            const cx = ex - 28 + ci * 22 + shift * 0.45;
            const cy = groundY - gateH * 0.5;
            const alpha = clamp(1 - Math.abs(cx - ex) / 56, 0.35, 1);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = ci === 2 ? '#ffffff' : '#ffd166';
            ctx.lineWidth = 6;
            ctx.lineCap = 'square';
            ctx.beginPath();
            ctx.moveTo(cx - 10, cy - 18);
            ctx.lineTo(cx + 8, cy);
            ctx.lineTo(cx - 10, cy + 18);
            ctx.stroke();
            ctx.restore();
          }

          // Crisp diegetic label badge directly above the Exit Gate
          const label = levelDef.exitLabel;
          const bobY = Math.sin(w.timeAccum * 7) * 5;
          ctx.font = `900 18px ${THEME.fontFamily}`;
          const tw = Math.max(150, ctx.measureText(label).width + 26);
          const lx = ex - tw / 2;
          const ly = groundY - gateH - 64 + bobY;
          ctx.fillStyle = '#26142c';
          ctx.strokeStyle = '#ffd166';
          ctx.lineWidth = 3;
          ctx.fillRect(lx, ly, tw, 34);
          ctx.strokeRect(lx, ly, tw, 34);
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffd166';
          ctx.fillText(label, ex, ly + 23);
        }

        ctx.restore();
      }
    }

    // 3.5 Campfire Hazards (Level 3 Dry Well Camp) with warm flickering glow pool
    for (const cf of w.campfires) {
      if (cf.x < w.cameraX - 160 || cf.x > w.cameraX + canvasWidth + 160) {
        continue;
      }
      const pulse = 0.85 + Math.sin(w.timeAccum * 11 + cf.x) * 0.15;
      // Wide ambient warm firelight pool
      ctx.save();
      const fireLight = ctx.createRadialGradient(
        cf.x,
        cf.y - 34,
        12,
        cf.x,
        cf.y - 34,
        148 * pulse,
      );
      fireLight.addColorStop(0, `rgba(255, 209, 102, ${(0.38 * pulse).toFixed(3)})`);
      fireLight.addColorStop(0.5, `rgba(249, 115, 22, ${(0.18 * pulse).toFixed(3)})`);
      fireLight.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = fireLight;
      ctx.beginPath();
      ctx.arc(cf.x, cf.y - 34, Math.max(0, 148 * pulse), 0, Math.PI * 2);
      ctx.fill();

      // Clear pulsing danger ring beneath fire showing exact burn hitbox
      ctx.strokeStyle = `rgba(251, 146, 60, ${(0.55 + Math.sin(w.timeAccum * 16) * 0.25).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cf.x, cf.y + 2, cf.hitboxHalfW + 8, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const drawW = Math.round(cf.size * 1.024);
      const drawH = cf.size;
      campfireRendererRef.current?.draw(
        ctx,
        cf.animState,
        cf.x - drawW / 2,
        cf.y - drawH + 14,
        drawW,
        drawH,
        assets,
        false,
      );
    }

    // 4. Breakable wooden crates
    for (const c of w.crates) {
      if (c.broken) continue;
      if (c.x < w.cameraX - 120 || c.x > w.cameraX + canvasWidth + 120) continue;
      drawContactShadow(ctx, c.x, c.y + 2, c.size * 0.44, 9, 0.38);
      const jitterX = c.shakeTimer > 0 ? Math.sin(c.shakeTimer * 70) * 5 : 0;
      const drawW = Math.round(c.size * 1.031);
      const drawH = c.size;
      ctx.save();
      if (c.hitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(2.8) saturate(0.2)';
        } catch {
          // Ignore unsupported filter
        }
      }
      crateRendererRef.current?.draw(
        ctx,
        c.animState,
        c.x - drawW / 2 + jitterX,
        c.y - drawH,
        drawW,
        drawH,
        assets,
        false,
      );
      ctx.restore();
      // Subtle crack indicator if crate already damaged
      if (c.hitsRemaining === 1) {
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(c.x - 16, c.y - c.size * 0.78);
        ctx.lineTo(c.x + 2, c.y - c.size * 0.5);
        ctx.lineTo(c.x + 14, c.y - c.size * 0.22);
        ctx.stroke();
      }
    }

    // 5. Spinning golden coins
    const coinH = getConfig('assetCoinHeight');
    const coinW = Math.round(coinH * 0.86);
    for (const coin of w.coins) {
      if (coin.x < w.cameraX - 60 || coin.x > w.cameraX + canvasWidth + 60) {
        continue;
      }
      const bob = coin.grounded ? Math.sin(w.timeAccum * 6 + coin.x * 0.05) * 4 : 0;
      drawContactShadow(
        ctx,
        coin.x,
        coin.grounded ? coin.y + 2 : Math.min(groundY, coin.y + 18),
        12,
        4,
        0.3,
      );
      coinRendererRef.current?.draw(
        ctx,
        coin.animState,
        coin.x - coinW / 2,
        coin.y - coinH - bob,
        coinW,
        coinH,
        assets,
        false,
      );
    }

    // 5.2 Floating Weapon Pickups (arcade glowing frame + bobbing pixel icon)
    for (const pk of w.weaponPickups) {
      if (pk.x < w.cameraX - 80 || pk.x > w.cameraX + canvasWidth + 80) {
        continue;
      }
      const meta = WEAPON_META[pk.weaponId];
      const bob = Math.sin(w.timeAccum * 5 + pk.x * 0.04) * 5;
      const py = pk.y - 24 - bob;
      drawContactShadow(
        ctx,
        pk.x,
        pk.grounded ? pk.y + 2 : Math.min(groundY, pk.y + 18),
        18,
        5,
        0.35,
      );
      ctx.save();
      ctx.translate(pk.x, py);
      // Warm glowing arcade frame
      const pulse = 0.72 + Math.sin(w.timeAccum * 10 + pk.x) * 0.28;
      ctx.fillStyle = `rgba(38, 20, 44, 0.9)`;
      ctx.strokeStyle = meta.accentColor;
      ctx.lineWidth = 3;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.globalAlpha = 1;
      // Draw exact aspect-ratio weapon icon centered
      const iconW = pk.weaponId === 'flare' ? 32 : pk.weaponId === 'nailGun' ? 28 : 26;
      const iconH = Math.round(iconW / meta.iconAspect);
      drawAsset(
        ctx,
        assets[meta.iconKey],
        -iconW / 2,
        -iconH / 2,
        iconW,
        iconH,
        (c) => {
          c.fillStyle = meta.accentColor;
          c.fillRect(-10, -6, 20, 12);
        },
      );
      ctx.restore();
    }

    // 5.3 Animated Health Pack Pickups (+20 HP, emerald-gold glow pulse)
    const hpPackH = getConfig('assetHealthPackHeight');
    const hpPackW = Math.round(hpPackH * getConfig('assetHealthPackAspectRatio'));
    for (const pack of w.healthPacks) {
      if (pack.x < w.cameraX - 80 || pack.x > w.cameraX + canvasWidth + 80) {
        continue;
      }
      const bob = pack.grounded ? Math.sin(w.timeAccum * 5.4 + pack.x * 0.04) * 5 : 0;
      const py = pack.y - hpPackH * 0.62 - bob;
      const pulse = 0.72 + Math.sin(w.timeAccum * 8.5 + pack.x * 0.05) * 0.28;

      drawContactShadow(
        ctx,
        pack.x,
        pack.grounded ? pack.y + 2 : Math.min(groundY, pack.y + 18),
        22,
        6,
        0.36,
      );

      // Subtle emerald-gold glow pulse beneath the health pack
      ctx.save();
      const glow = ctx.createRadialGradient(pack.x, py, 4, pack.x, py, 36 * pulse);
      glow.addColorStop(0, `rgba(74, 222, 128, ${(0.55 * pulse).toFixed(3)})`);
      glow.addColorStop(0.55, `rgba(255, 209, 102, ${(0.28 * pulse).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pack.x, py, Math.max(0, 36 * pulse), 0, Math.PI * 2);
      ctx.fill();

      if (pack.grounded) {
        ctx.strokeStyle = `rgba(74, 222, 128, ${(0.65 * pulse).toFixed(2)})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(pack.x, pack.y + 1, 22 + 4 * pulse, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      if (healthPackRendererRef.current) {
        healthPackRendererRef.current.draw(
          ctx,
          pack.animState,
          pack.x - hpPackW / 2,
          py - hpPackH / 2,
          hpPackW,
          hpPackH,
          assets,
          false,
        );
      }

      if (pack.grounded) {
        ctx.save();
        ctx.font = `900 10px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = THEME.colors.inkDark;
        const label = p.hp >= p.maxHp ? '+20' : '+20 HP';
        ctx.strokeText(label, pack.x, py - hpPackH / 2 - 6);
        ctx.fillStyle = p.hp >= p.maxHp ? '#ffd166' : '#4ade80';
        ctx.fillText(label, pack.x, py - hpPackH / 2 - 6);
        ctx.restore();
      }
    }

    // 5.5 Ground Slam Warning Zones (drawn flat on the street floor behind enemies!)
    for (const g of w.guards) {
      if (
        g.kind === 'heavy_enforcer' &&
        (g.state === 'wind_up' || (g.state === 'attack' && !g.slamShockwaveDone))
      ) {
        const radius = getConfig('heavyEnforcerSlamRadius');
        const totalWind =
          (assistOnRef.current
            ? getConfig('heavyEnforcerWindUpSec') + 0.16
            : getConfig('heavyEnforcerWindUpSec')) + 0.38;
        const elapsed =
          g.state === 'wind_up'
            ? g.stateDuration - g.stateTimer
            : g.stateDuration - g.stateTimer + (totalWind - 0.38);
        const fillRatio = clamp(elapsed / Math.max(0.2, totalWind), 0.08, 1);
        const pulse = 0.65 + Math.sin(w.timeAccum * 26) * 0.3;

        ctx.save();
        // Base hazard band spanning [-radius, +radius]
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.22 * pulse).toFixed(2)})`;
        ctx.fillRect(g.x - radius, groundY - 12, radius * 2, 26);

        // Filling inner impact bar showing exact slam timing
        const fillW = radius * fillRatio;
        ctx.fillStyle =
          fillRatio > 0.8
            ? 'rgba(255, 255, 255, 0.58)'
            : 'rgba(244, 163, 64, 0.48)';
        ctx.fillRect(g.x - fillW, groundY - 10, fillW * 2, 22);

        // Crisp hazard border + edge ticks
        ctx.strokeStyle = fillRatio > 0.8 ? '#ffffff' : '#ef4444';
        ctx.lineWidth = 3;
        ctx.strokeRect(g.x - radius, groundY - 12, radius * 2, 26);

        ctx.fillStyle = '#ffd166';
        for (let tx = -radius + 16; tx < radius - 8; tx += 36) {
          ctx.fillRect(g.x + tx, groundY - 14, 14, 5);
          ctx.fillRect(g.x + tx, groundY + 11, 14, 5);
        }
        ctx.restore();
      }
    }

    // 5.8 Expanding Ground Shockwave Rings (supports crisp pixel-styled dust rings)
    for (const sw of w.shockwaves) {
      const a = clamp(sw.ttl / sw.maxTtl, 0, 1);
      const ry = Math.max(0, sw.radiusY * (0.65 + 0.35 * (1 - a)));
      ctx.save();
      ctx.globalAlpha = a;
      if (sw.pixelStyle) {
        const pxSize = Math.max(2, Math.round(sw.lineWidth * (0.55 + 0.45 * a)));
        const steps = 16;
        const rx = Math.max(0, sw.radiusX);
        ctx.fillStyle = sw.color;
        for (let i = 0; i < steps; i++) {
          const ang = (i / steps) * Math.PI * 2;
          const dx = Math.round((sw.x + Math.cos(ang) * rx) / 2) * 2;
          const dy = Math.round((sw.y + Math.sin(ang) * ry) / 2) * 2;
          ctx.fillRect(dx - pxSize / 2, dy - pxSize / 2, pxSize, pxSize);
        }
      } else {
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = Math.max(1, sw.lineWidth * a);
        ctx.beginPath();
        ctx.ellipse(
          sw.x,
          sw.y,
          Math.max(0, sw.radiusX),
          ry,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Enemies (Dam Guard, Shield Guard, Slingshot Scout, Heavy Enforcer, Band Fighter)
    const guardBoxH = getConfig('assetGuardHeight');
    const guardBoxW = getConfig('assetGuardBoxWidth');
    const shieldBoxH = getConfig('assetShieldGuardHeight');
    const shieldBoxW = getConfig('assetShieldGuardBoxWidth');
    const scoutBoxH = getConfig('assetScoutHeight');
    const scoutBoxW = getConfig('assetScoutBoxWidth');
    const enforcerBoxH = getConfig('assetEnforcerHeight');
    const enforcerBoxW = getConfig('assetEnforcerBoxWidth');
    const bandBoxH = getConfig('assetBandFighterHeight');
    const bandBoxW = getConfig('assetBandFighterBoxWidth');

    for (const g of w.guards) {
      if (g.deadRemoved) continue;
      if (g.x < w.cameraX - 220 || g.x > w.cameraX + canvasWidth + 220) {
        continue;
      }
      const alpha = g.state === 'death' ? clamp(g.fadeTimer / 0.7, 0, 1) : 1;
      const isEnforcer = g.kind === 'heavy_enforcer';
      const isShield = g.kind === 'shield_guard';
      const isScout = g.kind === 'slingshot_scout';
      const isBand = g.kind === 'band_fighter';

      const baseScaleH = isEnforcer
        ? enforcerBoxH
        : isShield
          ? shieldBoxH
          : isScout
            ? scoutBoxH
            : isBand
              ? bandBoxH
              : g.isCaptain
                ? guardBoxH * 1.12
                : guardBoxH;
      const baseScaleW = isEnforcer
        ? enforcerBoxW
        : isShield
          ? shieldBoxW
          : isScout
            ? scoutBoxW
            : isBand
              ? bandBoxW
              : g.isCaptain
                ? guardBoxW * 1.12
                : guardBoxW;

      const shadowScale = clamp(1 - (groundY - g.y) / 360, 0.45, 1);
      drawContactShadow(
        ctx,
        g.x,
        g.y < groundY && g.state !== 'grabbed' ? groundY + 4 : g.y + 4,
        (isEnforcer ? 54 : 36) * shadowScale,
        (isEnforcer ? 12 : 9) * shadowScale,
        0.42 * alpha,
      );

      const armored = isGuardArmored(g);
      const armorPulse = 0.72 + Math.sin(w.timeAccum * 42) * 0.28;
      const auraCenterY = g.y - (isEnforcer ? 92 : g.isCaptain ? 78 : 70);

      // Early wind-up glow (interruptible by jab/cross; Slingshot pullback glint)
      if (g.state === 'wind_up' && !armored) {
        ctx.save();
        ctx.globalAlpha = 0.35 + Math.sin(w.timeAccum * 20) * 0.12;
        const grad = ctx.createRadialGradient(
          g.x,
          auraCenterY,
          8,
          g.x,
          auraCenterY,
          isScout ? 46 : 56,
        );
        grad.addColorStop(0, 'rgba(255, 224, 102, 0.85)');
        grad.addColorStop(0.6, 'rgba(244, 163, 64, 0.28)');
        grad.addColorStop(1, 'rgba(244, 163, 64, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(g.x, auraCenterY, isScout ? 46 : 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (isScout) {
          // Slingshot glint dot & aim cue
          const dir = g.facing === 'right' ? 1 : -1;
          const glintX = g.x + dir * 24;
          const glintY = g.y - 78;
          const glintR = Math.max(0, 6 + Math.sin(w.timeAccum * 32) * 3);
          ctx.save();
          ctx.fillStyle = '#fff7e0';
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(glintX, glintY, glintR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // Band Fighter dash-lunge dashed warning streak & crimson-amber glint!
      if (isBand && g.state === 'wind_up') {
        const dir = g.facing === 'right' ? 1 : -1;
        ctx.save();
        ctx.strokeStyle =
          Math.floor(w.timeAccum * 24) % 2 === 0 ? '#fb923c' : '#ef4444';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(g.x + dir * 24, g.y - 54);
        ctx.lineTo(g.x + dir * 210, g.y - 54);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff7e0';
        ctx.strokeStyle = '#be123c';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(
          g.x + dir * 18,
          g.y - 76,
          Math.max(0, 7 + Math.sin(w.timeAccum * 36) * 3),
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // High-contrast Super Armor halo + rim outline during late wind-up & active swing
      if (armored) {
        const radius = isEnforcer ? 102 : g.isCaptain ? 80 : 72;
        ctx.save();
        ctx.globalAlpha = armorPulse;
        const grad = ctx.createRadialGradient(
          g.x,
          auraCenterY,
          10,
          g.x,
          auraCenterY,
          radius,
        );
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(
          0.45,
          isEnforcer ? 'rgba(239, 68, 68, 0.6)' : 'rgba(255, 209, 102, 0.65)',
        );
        grad.addColorStop(1, 'rgba(244, 163, 64, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(g.x, auraCenterY, Math.max(0, radius), 0, Math.PI * 2);
        ctx.fill();

        const rimR =
          (isEnforcer ? 74 : g.isCaptain ? 56 : 49) +
          (g.armorHitFlashTimer > 0 ? 8 : 0);
        ctx.lineWidth = g.armorHitFlashTimer > 0 ? 5 : 3;
        ctx.strokeStyle =
          g.armorHitFlashTimer > 0
            ? '#ffffff'
            : Math.floor(w.timeAccum * 20) % 2 === 0
              ? '#ffffff'
              : isEnforcer
                ? '#ef4444'
                : '#ffd166';
        ctx.beginPath();
        ctx.arc(g.x, auraCenterY, Math.max(0, rimR), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      // Slight dizzy sway while stunned, or tilted tumble while thrown!
      if (g.state === 'thrown') {
        ctx.translate(g.x, g.y - 52);
        ctx.rotate((g.vx >= 0 ? 1 : -1) * w.timeAccum * 14);
        ctx.translate(-g.x, -(g.y - 52));
      } else if (g.state === 'stunned') {
        const sway = Math.sin(w.timeAccum * 11 + g.x) * 0.08;
        ctx.translate(g.x, g.y);
        ctx.rotate(sway);
        ctx.translate(-g.x, -g.y);
      }

      if (g.armorHitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(2.4) saturate(0.45) contrast(1.25)';
        } catch {
          // Ignore unsupported filter
        }
      } else if (g.hitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(3.0) saturate(0.15)';
        } catch {
          // Ignore unsupported filter
        }
      } else if (armored) {
        try {
          const boost = armorPulse > 0.78 ? 1.48 : 1.24;
          ctx.filter = `brightness(${boost.toFixed(2)}) contrast(1.16) saturate(1.18)`;
        } catch {
          // Ignore unsupported filter
        }
      } else if (isShield && !g.shieldIntact) {
        // Subtle cool tint once riot shield is shattered
        try {
          ctx.filter = 'saturate(0.68) brightness(0.94)';
        } catch {
          // Ignore unsupported filter
        }
      } else if (g.isCaptain) {
        try {
          ctx.filter = 'contrast(1.12) saturate(1.18)';
        } catch {
          // Ignore unsupported filter
        }
      }

      const flipX = g.facing === 'left';
      getEnemyRenderer(g.kind)?.draw(
        ctx,
        g.animState,
        g.x - baseScaleW / 2,
        g.y - baseScaleH + 6,
        baseScaleW,
        baseScaleH,
        assets,
        flipX,
      );
      ctx.restore();

      // Subtle glowing front-barrier bar on Shield Guard while shieldIntact === true
      if (isShield && g.shieldIntact && g.state !== 'death' && g.state !== 'thrown') {
        const sDir = g.facing === 'right' ? 1 : -1;
        const sx = g.x + sDir * 30;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.8)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sx, g.y - 98);
        ctx.lineTo(sx, g.y - 16);
        ctx.stroke();
        ctx.restore();
      }

      // Expanding white-gold glint flash when armored enemy absorbs a light hit
      if (g.armorHitFlashTimer > 0) {
        const prog = 1 - g.armorHitFlashTimer / 0.16;
        const burstR = Math.max(0, 26 + prog * 38);
        ctx.save();
        ctx.globalAlpha = clamp(1 - prog, 0, 1);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, 5 * (1 - prog * 0.6));
        ctx.beginPath();
        ctx.arc(g.x, auraCenterY, burstR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Dizzy orbiting stars above stunned enemies + subtle "GRAB" cue when Veer approaches!
      if (g.state === 'stunned') {
        const starBaseY = g.y - (isEnforcer ? 174 : 138);
        ctx.save();
        for (let i = 0; i < 3; i++) {
          const ang = w.timeAccum * 6.5 + (i * Math.PI * 2) / 3;
          const sx = g.x + Math.cos(ang) * 26;
          const sy = starBaseY + Math.sin(ang) * 7;
          ctx.fillStyle = i % 2 === 0 ? '#ffd166' : '#5eead4';
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 2;
          ctx.fillRect(sx - 4, sy - 4, 8, 8);
          ctx.strokeRect(sx - 4, sy - 4, 8, 8);
        }
        if (g.grabbable && Math.abs(p.x - g.x) < 170) {
          ctx.font = `900 13px ${THEME.fontFamily}`;
          ctx.textAlign = 'center';
          ctx.fillStyle = '#5eead4';
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 4;
          ctx.strokeText('GRAB', g.x, starBaseY - 18);
          ctx.fillText('GRAB', g.x, starBaseY - 18);
        }
        ctx.restore();
      }

      // Bold '!' telegraph icon during armored wind-up & attack
      if (armored) {
        const blink = Math.floor(w.timeAccum * 22) % 2 === 0;
        const gy = g.y - (isEnforcer ? 204 : g.isCaptain ? 174 : 156);
        const popScale =
          g.armorHitFlashTimer > 0
            ? 1.26
            : 1.05 + Math.sin(w.timeAccum * 28) * 0.08;
        ctx.save();
        ctx.translate(g.x, gy);
        ctx.scale(popScale, popScale);
        ctx.fillStyle = isEnforcer
          ? blink
            ? '#ef4444'
            : '#ffd166'
          : blink
            ? '#ffd166'
            : '#ffffff';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -7, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = `900 22px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = THEME.colors.inkDark;
        ctx.fillText('!', 0, 1);
        ctx.restore();
      }

      // Micro HP bar when damaged, Captain, Shield Guard, Heavy Enforcer, or Band Fighter
      if (
        g.state !== 'death' &&
        (g.hp < g.maxHp || g.isCaptain || isEnforcer || isShield || isBand)
      ) {
        const bw = isEnforcer ? 94 : g.isCaptain ? 66 : 52;
        const bh = isEnforcer ? 9 : 7;
        const bx = g.x - bw / 2;
        const by = g.y - (isEnforcer ? 176 : g.isCaptain ? 142 : 126);
        const ratio = clamp(g.hp / g.maxHp, 0, 1);
        ctx.fillStyle = THEME.colors.inkDark;
        ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
        ctx.fillStyle = '#3b1d2e';
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = isEnforcer
          ? '#dc2626'
          : isBand
            ? '#e11d48'
            : g.isCaptain
              ? '#f59e0b'
              : isShield && g.shieldIntact
                ? '#94a3b8'
                : '#ef4444';
        ctx.fillRect(bx, by, Math.round(bw * ratio), bh);
      }
    }

    // 6.2 Boss 1 Telegraphs, Falling Pipes, Rolling Waves & Water Warden Mech
    if (w.warden && w.warden.active) {
      const wd = w.warden;
      // Piston Slam danger zone
      if (wd.state === 'wind_up' && wd.nextAttack === 'slam') {
        const fillRatio = clamp(1 - wd.stateTimer / Math.max(0.2, wd.stateDuration), 0.1, 1);
        const zw = wd.slamZoneMaxX - wd.slamZoneMinX;
        const midX = (wd.slamZoneMinX + wd.slamZoneMaxX) / 2;
        const pulse = 0.65 + Math.sin(w.timeAccum * 26) * 0.3;
        ctx.save();
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.24 * pulse).toFixed(2)})`;
        ctx.fillRect(wd.slamZoneMinX, groundY - 16, zw, 30);
        const fHalf = (zw * 0.5) * fillRatio;
        ctx.fillStyle = fillRatio > 0.8 ? 'rgba(255,255,255,0.65)' : 'rgba(245,158,11,0.52)';
        ctx.fillRect(midX - fHalf, groundY - 12, fHalf * 2, 22);
        ctx.strokeStyle = fillRatio > 0.8 ? '#ffffff' : '#ef4444';
        ctx.lineWidth = 3;
        ctx.strokeRect(wd.slamZoneMinX, groundY - 16, zw, 30);
        ctx.font = `900 22px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 4;
        ctx.strokeText('!', wd.x, wd.y - 238);
        ctx.fillText('!', wd.x, wd.y - 238);
        ctx.restore();
      }
      // Rolling water wave charge streak
      if (wd.state === 'wind_up' && wd.nextAttack === 'wave') {
        const dir = wd.facing === 'right' ? 1 : -1;
        ctx.save();
        ctx.strokeStyle = Math.floor(w.timeAccum * 22) % 2 === 0 ? '#67e8f9' : '#14b8a6';
        ctx.lineWidth = 5;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.moveTo(wd.x + dir * 70, groundY - 16);
        ctx.lineTo(wd.x + dir * 480, groundY - 16);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      const mechH = getConfig('assetWardenMechHeight');
      const mechW = getConfig('assetWardenMechBoxWidth');
      drawContactShadow(ctx, wd.x, wd.y + 4, 86, 15, 0.48);

      ctx.save();
      if (wd.hitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(2.8) saturate(0.2)';
        } catch {}
      } else if (wd.armorClinkTimer > 0) {
        try {
          ctx.filter = 'brightness(1.6) contrast(1.2) saturate(0.6)';
        } catch {}
      } else if (wd.state === 'exposed') {
        const glowBoost = 1.15 + Math.sin(w.timeAccum * 18) * 0.1;
        try {
          ctx.filter = `brightness(${glowBoost.toFixed(2)}) saturate(1.18)`;
        } catch {}
      }
      wardenMechRendererRef.current?.draw(
        ctx,
        wd.animState,
        wd.x - mechW / 2,
        wd.y - mechH + 8,
        mechW,
        mechH,
        assets,
        wd.facing === 'left',
      );
      ctx.restore();

      // Pulsing cyan-gold weak-point target ring directly over boiler core hatch during EXPOSED!
      if (wd.state === 'exposed') {
        const cx = wd.x + (wd.facing === 'right' ? 14 : -14);
        const cy = wd.y - 96;
        const pulse = 0.8 + Math.sin(w.timeAccum * 16) * 0.2;
        ctx.save();
        const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 48 * pulse);
        cg.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
        cg.addColorStop(0.45, 'rgba(94, 234, 212, 0.55)');
        cg.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0, 48 * pulse), 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = Math.floor(w.timeAccum * 16) % 2 === 0 ? '#ffd166' : '#5eead4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0, 30 * pulse), 0, Math.PI * 2);
        ctx.stroke();

        // Crosshair ticks
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          ctx.beginPath();
          ctx.moveTo(cx + dx * 22, cy + dy * 22);
          ctx.lineTo(cx + dx * 38, cy + dy * 38);
          ctx.stroke();
        }
        ctx.font = `900 13px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.strokeText('CORE!', wd.x, wd.y - mechH - 8);
        ctx.fillStyle = '#5eead4';
        ctx.fillText('CORE!', wd.x, wd.y - mechH - 8);
        ctx.restore();
      }
    }

    // Falling Pipe Warning Beams & Tumbling Pipes
    for (const fp of w.fallingPipes) {
      if (!fp.dropped) {
        const blink = 0.45 + Math.sin(w.timeAccum * 26) * 0.35;
        ctx.save();
        const beam = ctx.createLinearGradient(fp.x, 0, fp.x, groundY);
        beam.addColorStop(0, `rgba(239, 68, 68, ${(0.5 * blink).toFixed(2)})`);
        beam.addColorStop(1, `rgba(255, 209, 102, ${(0.18 * blink).toFixed(2)})`);
        ctx.fillStyle = beam;
        ctx.fillRect(fp.x - 28, 0, 56, groundY);
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 10]);
        ctx.strokeRect(fp.x - 28, 0, 56, groundY);
        ctx.setLineDash([]);
        ctx.font = `900 20px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 4;
        ctx.strokeText('▼', fp.x, 68 + Math.sin(w.timeAccum * 20) * 6);
        ctx.fillText('▼', fp.x, 68 + Math.sin(w.timeAccum * 20) * 6);
        ctx.restore();
      } else {
        ctx.save();
        ctx.translate(fp.x, fp.y);
        ctx.rotate(fp.rot);
        fallingPipeRendererRef.current?.draw(
          ctx,
          fp.animState,
          -fp.width / 2,
          -fp.height / 2,
          fp.width,
          fp.height,
          assets,
          false,
        );
        ctx.restore();
      }
    }

    // Rolling Pressurized Water Waves
    for (const wv of w.waterWaves) {
      drawContactShadow(ctx, wv.x, groundY + 4, wv.width * 0.4, 9, 0.35);
      waterWaveRendererRef.current?.draw(
        ctx,
        wv.animState,
        wv.x - wv.width / 2,
        wv.y - wv.height + 8,
        wv.width,
        wv.height,
        assets,
        wv.vx < 0,
      );
    }

    // 6.3 Boss 2: Band Leader, Dash Afterimages, Smoke Bombs & Smoke Clouds
    for (const cl of w.smokeClouds) {
      const a = clamp(cl.ttl / cl.maxTtl, 0.15, 0.85);
      ctx.save();
      ctx.globalAlpha = a;
      const sg = ctx.createRadialGradient(cl.x, cl.y, 12, cl.x, cl.y, cl.radius);
      sg.addColorStop(0, 'rgba(136, 19, 55, 0.85)');
      sg.addColorStop(0.55, 'rgba(63, 63, 70, 0.72)');
      sg.addColorStop(1, 'rgba(24, 24, 27, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(cl.x, cl.y, cl.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const sb of w.smokeBombs) {
      // Floor landing ring warning
      const pulse = 0.65 + Math.sin(w.timeAccum * 24) * 0.35;
      ctx.save();
      ctx.strokeStyle = `rgba(251, 113, 133, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sb.targetX, groundY + 2, 42, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const bh = getConfig('assetSmokeBombHeight');
      const bw = Math.round(bh * getConfig('assetSmokeBombAspectRatio'));
      ctx.save();
      ctx.translate(sb.x, sb.y);
      ctx.rotate(sb.rot);
      smokeBombRendererRef.current?.draw(
        ctx,
        sb.animState,
        -bw / 2,
        -bh / 2,
        bw,
        bh,
        assets,
        false,
      );
      ctx.restore();
    }

    if (w.bandLeader && w.bandLeader.active) {
      const bl = w.bandLeader;
      const blH = getConfig('assetBossBandLeaderHeight');
      const blW = getConfig('assetBossBandLeaderBoxWidth');

      // Crimson cloak afterimages during dash!
      for (const ai of bl.afterimages) {
        ctx.save();
        ctx.globalAlpha = (ai.ttl / ai.maxTtl) * 0.45;
        try {
          ctx.filter = 'hue-rotate(-15deg) saturate(2.5) brightness(0.95)';
        } catch {}
        bossBandLeaderRendererRef.current?.draw(
          ctx,
          {currentAction: ai.action, currentFrame: ai.frame, timer: 0},
          ai.x - blW / 2,
          ai.y - blH + 8,
          blW,
          blH,
          assets,
          ai.facing === 'left',
        );
        ctx.restore();
      }

      // Sharp dashed crimson streak warning before Dash Strike!
      if (bl.state === 'wind_up_dash') {
        const dir = bl.facing === 'right' ? 1 : -1;
        ctx.save();
        ctx.strokeStyle =
          Math.floor(w.timeAccum * 24) % 2 === 0 ? '#fb7185' : '#ffd166';
        ctx.lineWidth = 5;
        ctx.setLineDash([14, 8]);
        ctx.beginPath();
        ctx.moveTo(bl.x + dir * 24, bl.y - 66);
        ctx.lineTo(bl.x + dir * 280, bl.y - 66);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = `900 22px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = THEME.colors.inkDark;
        ctx.lineWidth = 4;
        ctx.strokeText('!', bl.x, bl.y - blH - 8);
        ctx.fillText('!', bl.x, bl.y - blH - 8);
        ctx.restore();
      }

      drawContactShadow(ctx, bl.x, bl.y + 4, 46, 11, 0.44);
      ctx.save();
      if (bl.hitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(3.0) saturate(0.2)';
        } catch {}
      } else if (bl.phase === 2) {
        try {
          ctx.filter = 'saturate(1.22) contrast(1.08)';
        } catch {}
      }
      bossBandLeaderRendererRef.current?.draw(
        ctx,
        bl.animState,
        bl.x - blW / 2,
        bl.y - blH + 8,
        blW,
        blH,
        assets,
        bl.facing === 'left',
      );
      ctx.restore();
    }

    // 6.5 Spinning Scout Pebble Projectiles
    const pebbleSize = getConfig('scoutPebbleSize');
    for (const proj of w.projectiles) {
      drawContactShadow(ctx, proj.x, groundY + 4, 10, 4, 0.25);
      pebbleRendererRef.current?.draw(
        ctx,
        proj.animState,
        proj.x - pebbleSize / 2,
        proj.y - pebbleSize / 2,
        pebbleSize,
        pebbleSize,
        assets,
        proj.vx < 0,
      );
    }

    // 6.6 Player Weapon Projectiles (Wrench boomerang, Nail Gun, Flare Launcher)
    for (const proj of w.playerProjectiles) {
      if (proj.weaponId === 'wrench') {
        const size = getConfig('wrenchDrawSize');
        drawContactShadow(ctx, proj.x, groundY + 4, 14, 4, 0.24);
        ctx.save();
        ctx.translate(proj.x, proj.y);
        ctx.rotate(proj.spinAngle);
        wrenchRendererRef.current?.draw(
          ctx,
          proj.animState,
          -size / 2,
          -size / 2,
          size,
          size,
          assets,
          false,
        );
        ctx.restore();
      } else if (proj.weaponId === 'nailGun') {
        const nw = getConfig('nailDrawWidth');
        const nh = getConfig('nailDrawHeight');
        nailRendererRef.current?.draw(
          ctx,
          proj.animState,
          proj.x - nw / 2,
          proj.y - nh / 2,
          nw,
          nh,
          assets,
          proj.vx < 0,
        );
      } else {
        const fw = getConfig('flareDrawWidth');
        const fh = getConfig('flareDrawHeight');
        // Warm glow halo around burning flare
        ctx.save();
        const grad = ctx.createRadialGradient(proj.x, proj.y, 4, proj.x, proj.y, 32);
        grad.addColorStop(0, 'rgba(255, 209, 102, 0.8)');
        grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.35)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        flareRendererRef.current?.draw(
          ctx,
          proj.animState,
          proj.x - fw / 2,
          proj.y - fh / 2,
          fw,
          fh,
          assets,
          proj.vx < 0,
        );
      }
    }

    // 7. Veer the Hero (with dash afterimages, charge aura, squash & stretch)
    const veerH = getConfig('assetVeerHeight');
    const veerW = getConfig('assetVeerBoxWidth');

    // Progressive Power Attack charge ring around Veer
    const chargeTarget = getChargeTimeForLevel(w.upgrades.chargeSpeed);
    if (p.chargeTimer > 0.12 && p.grabbedEnemyId === null) {
      const prog = clamp(p.chargeTimer / chargeTarget, 0, 1);
      const ready = prog >= 1;
      const auraR = 46 + prog * 26 + (ready ? Math.sin(w.timeAccum * 36) * 5 : 0);
      const cy = p.y - 58;
      ctx.save();
      const grad = ctx.createRadialGradient(p.x, cy, 12, p.x, cy, auraR);
      if (ready) {
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
        grad.addColorStop(0.55, 'rgba(255, 209, 102, 0.48)');
        grad.addColorStop(1, 'rgba(94, 234, 212, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 209, 102, ${(0.22 + prog * 0.25).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(244, 163, 64, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, cy, Math.max(0, auraR), 0, Math.PI * 2);
      ctx.fill();

      // Circular progress stroke
      ctx.strokeStyle = ready
        ? Math.floor(w.timeAccum * 24) % 2 === 0
          ? '#ffffff'
          : '#5eead4'
        : '#ffd166';
      ctx.lineWidth = ready ? 5 : 3.5;
      ctx.beginPath();
      ctx.arc(
        p.x,
        cy,
        Math.max(0, 42 + prog * 14),
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * prog,
      );
      ctx.stroke();
      ctx.restore();
    }

    // Dash afterimages
    for (const img of p.afterimages) {
      const a = (img.ttl / img.maxTtl) * 0.42;
      ctx.save();
      ctx.globalAlpha = a;
      try {
        ctx.filter = 'hue-rotate(155deg) saturate(2) brightness(1.4)';
      } catch {
        // Ignore unsupported filter
      }
      veerRendererRef.current?.draw(
        ctx,
        {currentAction: img.action, currentFrame: img.frame, timer: 0},
        img.x - veerW / 2,
        img.y - veerH + 6,
        veerW,
        veerH,
        assets,
        img.facing === 'left',
      );
      ctx.restore();
    }

    // Grounded contact shadow under Veer
    const pShadowScale = clamp(1 - (groundY - p.y) / 340, 0.42, 1);
    const pShadowY = p.isGrounded ? p.y + 4 : groundY + 4;
    drawContactShadow(ctx, p.x, pShadowY, 32 * pShadowScale, 8 * pShadowScale, 0.4);

    // Invulnerability blink after being hurt
    const blinkHide =
      p.invulnTimer > 0 &&
      p.dashTimer <= 0 &&
      p.hitFlashTimer <= 0 &&
      p.attackKind !== 'power_attack' &&
      Math.floor(w.timeAccum * 20) % 2 === 0;

    if (!blinkHide) {
      const isPowerSpin = p.attackKind === 'power_attack';
      const isHighKick = p.attackKind === 'high_kick';
      const spinFlip = isPowerSpin
        ? Math.floor(w.timeAccum * 24) % 2 === 0
        : p.facing === 'left';

      ctx.save();
      ctx.translate(p.x, p.y + 6);
      if (isHighKick) {
        const dir = p.facing === 'right' ? 1 : -1;
        ctx.rotate(dir * -0.26);
      }
      ctx.scale(p.squashX, p.squashY);
      if (p.hitFlashTimer > 0) {
        try {
          ctx.filter = 'brightness(3.0) saturate(0.15)';
        } catch {
          // Ignore unsupported filter
        }
      } else if (isPowerSpin) {
        try {
          ctx.filter = 'brightness(1.42) saturate(1.3)';
        } catch {
          // Ignore unsupported filter
        }
      }
      veerRendererRef.current?.draw(
        ctx,
        p.animState,
        -veerW / 2,
        -veerH,
        veerW,
        veerH,
        assets,
        spinFlip,
      );
      ctx.restore();
    }

    // Brief "J / THROW" prompt while holding a grabbed enemy
    if (p.grabbedEnemyId !== null && p.grabPromptTimer > 0) {
      ctx.save();
      ctx.font = `900 13px ${THEME.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.strokeText('J / THROW', p.x, p.y - 134);
      ctx.fillStyle = '#ffd166';
      ctx.fillText('J / THROW', p.x, p.y - 134);
      ctx.restore();
    } else if (
      p.nearClimbable &&
      p.climbingState === 'none' &&
      gameStateRef.current.status === 'PLAYING'
    ) {
      // Tiny discoverable diegetic glyph above Veer when standing beside a ladder/climb wall
      const bob = Math.sin(w.timeAccum * 6) * 3;
      ctx.save();
      ctx.font = `900 14px ${THEME.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.strokeText('▲', p.x, p.y - 132 + bob);
      ctx.fillStyle = '#5eead4';
      ctx.fillText('▲', p.x, p.y - 132 + bob);
      ctx.restore();
    }

    // Dramatic spinning teal-and-gold ring FX on Power Attack
    if (p.attackKind === 'power_attack') {
      const prog = 1 - p.attackTimer / p.attackDuration;
      const spin = w.timeAccum * 28;
      ctx.save();
      ctx.translate(p.x, p.y - 54);
      ctx.strokeStyle = prog < 0.5 ? '#5eead4' : '#ffd166';
      ctx.lineWidth = Math.max(2, 10 * (1 - prog * 0.5));
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(0, 118 + prog * 28), 34, 0, spin, spin + Math.PI * 1.45);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1, 5 * (1 - prog * 0.5));
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        Math.max(0, 96 + prog * 22),
        24,
        0,
        spin + Math.PI,
        spin + Math.PI * 2.35,
      );
      ctx.stroke();
      ctx.restore();
    } else if (
      p.attackKind === 'high_kick' &&
      p.attackTimer > p.attackDuration * 0.12
    ) {
      // Bright teal-gold upward sweeping arc for High Kick launcher
      const dir = p.facing === 'right' ? 1 : -1;
      const prog = 1 - p.attackTimer / p.attackDuration;
      ctx.save();
      ctx.translate(p.x + dir * 28, p.y - 68);
      ctx.scale(dir, 1);
      ctx.strokeStyle = prog < 0.5 ? '#ffd166' : '#5eead4';
      ctx.lineWidth = 8 * (1 - prog * 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, 56, Math.PI * 0.35, -Math.PI * 0.65, true);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 48, Math.PI * 0.25, -Math.PI * 0.55, true);
      ctx.stroke();
      ctx.restore();
    } else if (
      (p.attackKind === 'kick' || p.attackKind === 'air_kick') &&
      p.attackTimer > p.attackDuration * 0.16
    ) {
      // Crisp teal-gold punch/kick slash arc overlay on player finisher / air-kick
      const dir = p.facing === 'right' ? 1 : -1;
      const prog = 1 - p.attackTimer / p.attackDuration;
      ctx.save();
      ctx.translate(p.x + dir * 44, p.y - (p.attackKind === 'air_kick' ? 42 : 68));
      ctx.scale(dir, 1);
      ctx.strokeStyle = prog < 0.5 ? '#fff7e0' : '#5eead4';
      ctx.lineWidth = 7 * (1 - prog * 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, 48, -Math.PI * 0.45, Math.PI * 0.35);
      ctx.stroke();
      ctx.restore();
    }

    // 8. Particles (splinters, dust, hit sparks)
    for (const pt of w.particles) {
      ctx.save();
      ctx.globalAlpha = pt.alpha;
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = pt.color;
      if (pt.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(0, pt.size / 2), 0, Math.PI * 2);
        ctx.fill();
      } else if (pt.shape === 'spark') {
        ctx.fillRect(-pt.size, -pt.size * 0.25, pt.size * 2, pt.size * 0.5);
        ctx.fillRect(-pt.size * 0.25, -pt.size, pt.size * 0.5, pt.size * 2);
      } else {
        ctx.fillRect(-pt.size / 2, -pt.size * 0.3, pt.size, pt.size * 0.6);
      }
      ctx.restore();
    }

    // 9. Floating pixel damage & score numbers
    for (const ft of w.floatingTexts) {
      const alpha = clamp(ft.ttl / ft.maxTtl, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      const fontSize = Math.round(20 * ft.scale);
      ctx.font = `900 ${fontSize}px ${THEME.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = ft.stroke;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    ctx.restore();

    // 9.8 Wind Gust Visuals (Level 4 Dam Top)
    if (isDamTop && gameStateRef.current.status === 'PLAYING') {
      // Slanted rushing white-cyan wind lines
      if (w.windPhase === 'active' || w.windPhase === 'warn') {
        ctx.save();
        for (const st of w.windStreaks) {
          ctx.strokeStyle =
            w.windPhase === 'active'
              ? `rgba(224, 242, 254, ${Math.min(0.85, st.alpha + 0.18).toFixed(2)})`
              : `rgba(186, 230, 253, ${(st.alpha * 0.42).toFixed(2)})`;
          ctx.lineWidth = w.windPhase === 'active' ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(
            st.x + st.len * w.windDir,
            st.y + (w.windPhase === 'active' ? 10 : 4),
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // Directional warning arrows + compact pulsing top badge!
      if (w.windPhase === 'warn' || w.windPhase === 'active') {
        const blink = Math.floor(w.timeAccum * 12) % 2 === 0;
        const badgeText =
          w.windDir === -1 ? '<< WIND GUST!' : 'WIND GUST! >>';
        ctx.save();
        // Top-center compact warning pill
        const bw = 276;
        const bh = 38;
        const bx = canvasWidth / 2 - bw / 2;
        const by = 18;
        ctx.fillStyle =
          w.windPhase === 'active'
            ? 'rgba(14, 116, 144, 0.92)'
            : blink
              ? 'rgba(180, 83, 9, 0.92)'
              : 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle =
          w.windPhase === 'active' ? '#67e8f9' : '#ffd166';
        ctx.lineWidth = 3;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);
        ctx.font = `900 18px ${THEME.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(badgeText, canvasWidth / 2, by + 25);

        if (w.windPhase === 'warn') {
          // Animated chevron arrows across upper/mid playfield pointing push direction
          const shift = ((w.timeAccum * 180) % 120) * w.windDir;
          ctx.fillStyle = 'rgba(255, 209, 102, 0.72)';
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 3;
          for (const ay of [190, 320]) {
            for (const base of [260, 640, 1020]) {
              const ax = base + shift;
              ctx.save();
              ctx.translate(ax, ay);
              ctx.scale(w.windDir, 1);
              ctx.beginPath();
              ctx.moveTo(-24, -14);
              ctx.lineTo(6, -14);
              ctx.lineTo(6, -24);
              ctx.lineTo(30, 0);
              ctx.lineTo(6, 24);
              ctx.lineTo(6, 14);
              ctx.lineTo(-24, 14);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          }
        }
        ctx.restore();
      }
    }

    // 10. Screen-space UI Cues (Wave banner ONLY during active play — never behind Victory/Cutscene!)
    if (
      gameStateRef.current.status === 'PLAYING' &&
      !activeCutsceneIdRef.current &&
      !isShopOpenRef.current &&
      !isGameMenuOpenRef.current &&
      w.waveBannerTimer > 0 &&
      w.waveBannerText
    ) {
      const fade = clamp(w.waveBannerTimer / 0.45, 0, 1);
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.font = `900 32px ${THEME.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 7;
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.strokeText(w.waveBannerText, canvasWidth / 2, 148);
      ctx.fillStyle = THEME.colors.sunGold;
      ctx.fillText(w.waveBannerText, canvasWidth / 2, 148);
      ctx.restore();
    }

    if (
      gameStateRef.current.status === 'PLAYING' &&
      !activeCutsceneIdRef.current &&
      !isShopOpenRef.current &&
      !isGameMenuOpenRef.current &&
      w.secretBannerTimer > 0 &&
      w.secretBannerText
    ) {
      const fade = clamp(w.secretBannerTimer / 0.5, 0, 1);
      ctx.save();
      ctx.globalAlpha = fade;
      const font = `900 24px ${THEME.fontFamily}`;
      ctx.font = font;
      const tw = Math.max(240, ctx.measureText(w.secretBannerText).width + 44);
      const bx = canvasWidth / 2 - tw / 2;
      const by = 186;
      ctx.fillStyle = 'rgba(38, 20, 44, 0.94)';
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 3;
      ctx.fillRect(bx, by, tw, 44);
      ctx.strokeRect(bx, by, tw, 44);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd166';
      ctx.fillText(w.secretBannerText, canvasWidth / 2, by + 30);
      ctx.restore();
    }

    if (w.comboCount >= 2 && w.comboDisplayTimer > 0) {
      const pulse = 1 + Math.sin(w.timeAccum * 18) * 0.06;
      ctx.save();
      ctx.translate(108, 126);
      ctx.scale(pulse, pulse);
      ctx.font = `900 22px ${THEME.fontFamily}`;
      ctx.textAlign = 'left';
      ctx.lineWidth = 5;
      ctx.strokeStyle = THEME.colors.inkDark;
      const label = `${w.comboCount} HIT!`;
      ctx.strokeText(label, 0, 0);
      ctx.fillStyle = w.comboCount >= 5 ? '#ffd166' : '#5eead4';
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }

    if (w.showGoArrow && gameStateRef.current.status === 'PLAYING') {
      const bounce = Math.sin(w.timeAccum * 8) * 10;
      const blink = Math.floor(w.timeAccum * 4) % 2 === 0;
      const isExitGo = w.levelExitUnlocked;
      const arrowLabel = isExitGo
        ? levelDef.isBossLevel
          ? 'CTRL'
          : levelDef.id === 4
            ? 'TARA'
            : 'NEXT'
        : 'GO';
      ctx.save();
      ctx.translate(canvasWidth - (isExitGo ? 148 : 118) + bounce, 200);
      ctx.fillStyle = isExitGo
        ? blink
          ? '#5eead4'
          : '#ffd166'
        : blink
          ? THEME.colors.sunGold
          : THEME.colors.skyAmber;
      ctx.strokeStyle = THEME.colors.inkDark;
      ctx.lineWidth = 5;
      const bodyW = isExitGo ? 76 : 44;
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(bodyW, -20);
      ctx.lineTo(bodyW, -36);
      ctx.lineTo(bodyW + 42, 0);
      ctx.lineTo(bodyW, 36);
      ctx.lineTo(bodyW, 20);
      ctx.lineTo(0, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.font = `900 ${isExitGo ? 16 : 18}px ${THEME.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = THEME.colors.inkDark;
      ctx.fillText(arrowLabel, bodyW / 2 + 10, 6);
      ctx.restore();
    }
  };

  // --- Game Loop ---
  const updateRef = useRef(update);
  const drawRef = useRef(draw);
  updateRef.current = update;
  drawRef.current = draw;

  const drawCanvasFrame = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) drawRef.current(ctx);
  }, []);

  // --- GLOBAL PAUSE LOGIC (Do not remove) ---
  const handleCancelInput = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const cancelPressed = input.actions.cancel;
    // Escape / P pause toggling is handled edge-triggered in onKeyDown.
    // Sync lastCancelRef so no double-toggle occurs.
    lastCancelRef.current = cancelPressed;
  }, [inputRef]);

  useEffect(() => {
    if (!isPageVisible) return;

    stepperRef.current = createFixedStepper(
      getConfig('stepMs'),
      getConfig('maxSubSteps'),
    );
    let raf = 0;
    const loop = (time: number) => {
      handleCancelInput();
      stepperRef.current?.(time, (dt) => updateRef.current(dt));
      drawCanvasFrame();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [assetsReady, drawCanvasFrame, handleCancelInput, isPageVisible]);

  const currentLevelDef = LEVELS[worldRef.current.levelIndex] ?? LEVELS[0];
  const isMusicPlaying =
    gameState.status === 'PLAYING' &&
    !isGameMenuOpen &&
    !isHowToPlayOpen &&
    !isShopOpen &&
    !isLevelSelectOpen &&
    !activeCutsceneId;
  const activeCutsceneBeats = activeCutsceneId
    ? CUTSCENES[activeCutsceneId]
    : null;
  const currentBeat = activeCutsceneBeats
    ? activeCutsceneBeats[
        Math.min(cutsceneBeatIndex, activeCutsceneBeats.length - 1)
      ]
    : null;
  const hpPercent = Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100));
  const hpColor =
    hpPercent > 55
      ? 'bg-emerald-500'
      : hpPercent > 28
        ? 'bg-amber-400'
        : 'bg-red-500';
  const equippedMeta = WEAPON_META[hud.equippedWeapon];
  const equippedAmmo = hud.ammo[hud.equippedWeapon];
  const equippedMaxAmmo = getWeaponMaxAmmo(
    hud.equippedWeapon,
    hud.upgrades.weaponPower,
  );
  const equippedBorderClass =
    hud.equippedWeapon === 'wrench'
      ? 'border-[#14b8a6]'
      : hud.equippedWeapon === 'nailGun'
        ? 'border-[#f59e0b]'
        : 'border-[#ef4444]';
  const hasCheckpointAhead = Boolean(
    worldRef.current.checkpointSnapshot &&
      (!worldRef.current.waveSnapshot ||
        (worldRef.current.checkpointSnapshot.checkpointX ?? 0) >=
          (worldRef.current.waveSnapshot.checkpointX ?? 0) ||
        (worldRef.current.checkpointSnapshot.clearedWaves ?? 0) >=
          (worldRef.current.waveSnapshot.clearedWaves ?? 0)),
  );
  const canRetryWave = Boolean(
    worldRef.current.checkpointSnapshot || worldRef.current.waveSnapshot,
  );
  const retryWaveNum = (worldRef.current.waveSnapshot?.waveIndex ?? 0) + 1;

  return (
    <div
      className="fixed inset-0 overflow-hidden touch-none flex flex-col bg-[#1b0f21] text-[#fff4de]"
      style={{fontFamily: THEME.fontFamily}}>
      {/* Google Fonts import for chunky 16-bit arcade pixel typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&display=swap');
        .pixel-border {
          border: 3px solid #140b18;
          box-shadow: 0 4px 0 #140b18, inset 0 2px 0 rgba(255, 244, 222, 0.28);
        }
        .pixel-btn {
          border: 3px solid #140b18;
          box-shadow: 0 4px 0 #140b18, inset 0 2px 0 rgba(255, 255, 255, 0.35);
          transition: transform 60ms ease, box-shadow 60ms ease, filter 80ms ease;
        }
        .pixel-btn:hover { filter: brightness(1.08); }
        .pixel-btn:active {
          transform: translateY(3px);
          box-shadow: 0 1px 0 #140b18;
        }
      `}</style>

      {!assetsReady && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#26142c] text-[#ffd166] gap-3">
          <div className="text-lg tracking-wider animate-pulse">
            LOADING VILLAGE...
          </div>
        </div>
      )}

      <BackgroundMusic
        url={currentLevelDef.bgmUrl}
        isPlaying={isMusicPlaying}
        isMuted={musicMuted}
        volume={getConfig('defaultMusicVolume')}
      />

      {/* Dedicated Top HUD Bar (fits 360px portrait & short landscape cleanly) */}
      <header className="w-full max-w-full overflow-x-hidden flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1 px-2 sm:px-3 py-1.5 bg-[#26142c] border-b-[3px] border-[#140b18] z-20 shrink-0">
        {/* Top-left group: Health, Coins, Score, Wave */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          {/* Veer Health Bar */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#361f38] border-2 border-[#140b18] whitespace-nowrap">
            <Heart size={13} className="text-red-400 shrink-0" />
            <div className="w-16 sm:w-28 h-3 bg-[#140b18] rounded-sm overflow-hidden border border-[#59314d]">
              <div
                className={`h-full transition-all duration-100 ${hpColor}`}
                style={{width: `${hpPercent}%`}}
              />
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-[#fff4de] tabular-nums">
              {hud.hp}
            </span>
          </div>

          {/* Coin Counter */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#361f38] border-2 border-[#140b18] whitespace-nowrap">
            {assets['ui_coin_icon'] ? (
              <img
                src={ASSETS_MANIFEST.ui_coin_icon}
                alt="Coin"
                className="w-4 h-4 shrink-0"
                style={{imageRendering: 'pixelated'}}
              />
            ) : (
              <Sparkles size={13} className="text-[#ffd166] shrink-0" />
            )}
            <span className="text-[10px] sm:text-xs font-bold text-[#ffd166] tabular-nums">
              {hud.coins}
            </span>
          </div>

          {/* Score */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#361f38] border-2 border-[#140b18] whitespace-nowrap">
            <span className="text-[10px] sm:text-xs text-[#f4a340] max-[400px]:hidden">
              PTS
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-[#fff4de] tabular-nums">
              {hud.score}
            </span>
          </div>

          {/* Prominent Clickable Weapon-Switch Button (Desktop & Touch) */}
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              cycleEquippedWeapon();
            }}
            aria-label={`Switch weapon (currently ${equippedMeta.name}, ${equippedAmmo} of ${equippedMaxAmmo} ammo)`}
            title="Click or tap to switch weapon (Q / Tab / 1-3)"
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#422347] hover:bg-[#562e5c] hover:brightness-110 border-2 ${equippedBorderClass} shadow-[0_2px_0_#140b18,inset_0_1px_0_rgba(255,255,255,0.28)] whitespace-nowrap cursor-pointer active:translate-y-[1px] active:shadow-none transition-all`}>
            {assets[equippedMeta.iconKey] ? (
              <img
                src={ASSETS_MANIFEST[equippedMeta.iconKey]}
                alt={equippedMeta.name}
                className="h-3.5 sm:h-4 w-auto shrink-0 pointer-events-none"
                style={{imageRendering: 'pixelated'}}
              />
            ) : (
              <Zap size={12} className="text-[#ffd166] shrink-0" />
            )}
            <span className="hidden sm:inline text-[11px] font-bold text-[#fff4de]">
              {equippedMeta.name}
            </span>
            <span
              className={`text-[10px] sm:text-xs font-bold tabular-nums ${
                equippedAmmo > 0 ? 'text-[#5eead4]' : 'text-red-400'
              }`}>
              {equippedAmmo}/{equippedMaxAmmo}
            </span>
            <span
              aria-hidden="true"
              className="text-[11px] sm:text-xs font-bold text-[#ffd166] leading-none">
              &#8644;
            </span>
            {!showTouchControls && (
              <kbd className="hidden sm:inline-flex items-center justify-center px-1 py-[1px] rounded bg-[#140b18] border border-[#f4a340]/70 text-[9px] font-bold text-[#ffd166] leading-none">
                Q
              </kbd>
            )}
          </button>

          {/* Level & Wave Indicator (Compact LV 5 · B1 / B2 / FIN badge on Finale!) */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#14b8a6]/25 border-2 border-[#14b8a6] whitespace-nowrap">
            <span className="text-[10px] sm:text-xs font-bold text-[#5eead4] tabular-nums">
              LV {hud.levelId}
            </span>
            <span className="text-[10px] sm:text-xs text-[#fff4de]/70">
              &middot;
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-[#fff4de] tabular-nums">
              {hud.levelId === 5
                ? hud.boss2Defeated || hud.bossStage === 3
                  ? 'FIN'
                  : hud.bossStage === 2
                    ? 'B2'
                    : 'B1'
                : `W ${hud.wave}/${TOTAL_WAVES}`}
            </span>
          </div>
        </div>

        {/* Exclusive Top-Right Menu Trigger */}
        <button
          type="button"
          onClick={() => {
            gameAudio.playCrispClick();
            setIsGameMenuOpen((prev) => !prev);
          }}
          aria-label="Open Game Menu"
          className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded bg-[#f4a340] text-[#140b18] font-bold text-[10px] sm:text-xs border-2 border-[#140b18] shadow-[0_2px_0_#140b18] active:translate-y-[1px] whitespace-nowrap cursor-pointer">
          <Menu size={14} />
          <span className="max-[400px]:hidden">MENU</span>
        </button>
      </header>

      {/* Main Playfield Canvas Container */}
      <div className="flex-1 w-full min-h-0 relative flex items-center justify-center bg-[#1b0f21]">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          style={{
            aspectRatio: `${canvasWidth} / ${canvasHeight}`,
            width: `min(100%, calc(100vh * ${canvasWidth} / ${canvasHeight}))`,
            imageRendering: 'pixelated',
          }}
          className="h-auto max-w-full max-h-full block"
        />

        {/* Named Boss Health Bar (directly below top HUD header, zero overlap with Tara portrait or Touch!) */}
        <div
          ref={bossHudWrapRef}
          style={{display: 'none'}}
          className="pointer-events-none absolute top-2 left-2 right-14 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 sm:w-[min(56vw,480px)] flex-col gap-1 px-2.5 py-1.5 rounded-lg bg-[#1b0f21]/92 border-2 border-[#f4a340] shadow-[0_3px_0_#140b18]">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span
              ref={bossHudTitleRef}
              className="text-[9px] sm:text-[11px] font-bold text-[#ffd166] tracking-wider truncate">
              WATER WARDEN — PUMP MACHINE
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                ref={bossHudBadgeRef}
                style={{display: 'none'}}
                className="px-1.5 py-[1px] rounded border text-[8px] sm:text-[9px] font-bold text-white animate-pulse">
                CORE OPEN!
              </span>
              <span
                ref={bossHudHpRef}
                className="text-[9px] sm:text-[10px] font-bold text-[#fff4de] tabular-nums">
                440 / 440
              </span>
            </div>
          </div>
          <div className="relative w-full h-3 sm:h-3.5 bg-[#140b18] rounded-sm overflow-hidden border border-[#59314d]">
            <div
              ref={bossHudTrailRef}
              className="absolute inset-y-0 left-0 bg-[#fff4de]/75"
              style={{width: '100%'}}
            />
            <div
              ref={bossHudFillRef}
              className="absolute inset-y-0 left-0 transition-colors duration-100"
              style={{width: '100%', backgroundColor: '#f59e0b'}}
            />
          </div>
        </div>

        {/* Tara's Compact Corner Portrait Tip Card (Upper-Right, 100% clear of HUD & Touch Controls) */}
        {gameState.status === 'PLAYING' &&
          !isGameMenuOpen &&
          !isHowToPlayOpen &&
          !isShopOpen &&
          !isLevelSelectOpen &&
          !activeCutsceneId &&
          taraTip.text && (
            <div className="absolute top-2 right-2 sm:top-3 sm:right-4 z-20 flex justify-end">
              {taraTip.expanded ? (
                <button
                  type="button"
                  onClick={() =>
                    setTaraTip((prev) => ({...prev, expanded: false}))
                  }
                  aria-label="Hide Tara's tip"
                  className="max-w-[215px] sm:max-w-[270px] flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#26142c]/95 border-2 border-[#fbbf24] shadow-[0_3px_0_#140b18] text-left cursor-pointer hover:brightness-105 active:translate-y-[1px] transition-transform">
                  <div className="w-9 h-10 sm:w-10 sm:h-11 shrink-0 rounded border-2 border-[#fbbf24] bg-[#48213e] overflow-hidden flex items-end justify-center">
                    {assets['tara_portrait'] ? (
                      <img
                        src={ASSETS_MANIFEST.tara_portrait}
                        alt="Tara"
                        className="w-full h-full object-contain"
                        style={{imageRendering: 'pixelated'}}
                      />
                    ) : (
                      <span className="text-[10px] font-bold text-[#fbbf24]">
                        T
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-1 py-[1px] rounded bg-[#b45309] border border-[#fbbf24] text-[8px] sm:text-[9px] font-bold text-[#fffbeb] leading-none tracking-wider">
                        TARA
                      </span>
                      <span className="text-[8px] text-[#fff4de]/60 leading-none">
                        &times;
                      </span>
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-[#fff4de] leading-snug line-clamp-2">
                      {taraTip.text}
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setTaraTip((prev) => ({
                      ...prev,
                      expanded: true,
                      token: prev.token + 1,
                    }))
                  }
                  aria-label="Show Tara's level tip"
                  title="Tap for Tara's tip"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#26142c]/90 border-2 border-[#fbbf24] shadow-[0_3px_0_#140b18] overflow-hidden flex items-end justify-center cursor-pointer hover:brightness-110 active:translate-y-[1px] opacity-90">
                  {assets['tara_portrait'] ? (
                    <img
                      src={ASSETS_MANIFEST.tara_portrait}
                      alt="Tara tip"
                      className="w-full h-full object-contain"
                      style={{imageRendering: 'pixelated'}}
                    />
                  ) : (
                    <span className="text-xs font-bold text-[#fbbf24]">T</span>
                  )}
                </button>
              )}
            </div>
          )}

        {/* Subtle desktop-only micro control hint bar above bottom edge */}
        {!showTouchControls &&
          gameState.status === 'PLAYING' &&
          !isGameMenuOpen &&
          !isShopOpen &&
          hud.elapsedSec < 12 && (
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded bg-[#26142c]/85 border-2 border-[#f4a340]/70 text-[10px] sm:text-xs text-[#fff4de] tracking-wide whitespace-nowrap">
              [A/D] MOVE &bull; [W/SPACE] JUMP &bull; [J] COMBO &bull; [K] WEAPON &bull; [Q/1-3] SWITCH
            </div>
          )}
      </div>

      {/* Mobile Two-Thumb Touch Controls (sibling DOM outside canvas, exactly 3 right-thumb buttons) */}
      {showTouchControls &&
        gameState.status === 'PLAYING' &&
        !isGameMenuOpen &&
        !isHowToPlayOpen &&
        !isShopOpen &&
        !isLevelSelectOpen &&
        !isChoiceOpen &&
        !isCreditsOpen &&
        !activeCutsceneId && (
          <div className="absolute inset-0 z-30 pointer-events-none">
            <FloatingStick
              touch={touchRef}
              radius={getConfig('stickRadiusPx')}
              axis="xy"
              className="left-8 w-[calc(50%-40px)] max-w-[200px] h-[45%] max-h-[200px] min-h-[120px]"
              style={{bottom: 'calc(28px + env(safe-area-inset-bottom, 0px))'}}
            />
            <div
              className="absolute right-8 flex flex-wrap justify-end items-end gap-2.5 sm:gap-3 max-w-[calc(50%-40px)]"
              style={{bottom: 'calc(28px + env(safe-area-inset-bottom, 0px))'}}>
              {/* 1. Separate Weapon Button (K equivalent) */}
              <div className="relative shrink-0">
                <TapButton
                  touch={touchRef}
                  name="weapon"
                  className={`w-14 h-14 sm:w-16 sm:h-16 min-w-[48px] min-h-[48px] rounded-full border-2 ${equippedBorderClass} bg-[#26142c]/80 text-[#fff4de] flex flex-col items-center justify-center shadow-[0_3px_0_#140b18] shrink-0`}>
                  {assets[equippedMeta.iconKey] ? (
                    <img
                      src={ASSETS_MANIFEST[equippedMeta.iconKey]}
                      alt={equippedMeta.name}
                      className="h-6 sm:h-7 w-auto pointer-events-none"
                      style={{imageRendering: 'pixelated'}}
                    />
                  ) : (
                    <Zap size={18} className="text-[#ffd166]" />
                  )}
                  <span
                    className={`text-[9px] font-bold leading-none mt-0.5 tabular-nums ${
                      equippedAmmo > 0 ? 'text-[#5eead4]' : 'text-red-400'
                    }`}>
                    {equippedAmmo}/{equippedMaxAmmo}
                  </span>
                </TapButton>
              </div>
              {/* 2. Jump Button */}
              <TapButton
                touch={touchRef}
                name="jump"
                className="w-14 h-14 sm:w-16 sm:h-16 min-w-[48px] min-h-[48px] rounded-full border-2 border-[#ffd166] bg-[#d97706]/75 text-[#fff4de] text-[10px] font-bold flex flex-col items-center justify-center shadow-[0_3px_0_#140b18] shrink-0">
                <span>&#9650;</span>
                <span>JUMP</span>
              </TapButton>
              {/* 3. Attack Button (sole right-thumb HoldButton w/ charge ring) */}
              <div className="relative shrink-0">
                <svg
                  className="pointer-events-none absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] -rotate-90"
                  viewBox="0 0 84 84">
                  <circle
                    ref={chargeRingRef}
                    cx="42"
                    cy="42"
                    r={CHARGE_RING_RADIUS}
                    fill="none"
                    stroke="#ffd166"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={CHARGE_RING_CIRCUMFERENCE}
                    strokeDashoffset={CHARGE_RING_CIRCUMFERENCE}
                    style={{opacity: 0}}
                  />
                </svg>
                <div
                  ref={chargeReadyDotRef}
                  className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#ffd166] text-[#140b18] text-[9px] font-bold leading-none shadow-[0_1px_0_#140b18] transition-opacity duration-75"
                  style={{opacity: 0}}>
                  PWR
                </div>
                <HoldButton
                  touch={touchRef}
                  name="attack"
                  className="w-16 h-16 sm:w-20 sm:h-20 min-w-[48px] min-h-[48px] rounded-full border-2 border-[#fff4de] bg-[#dc2626]/80 text-[#fff4de] text-xs font-bold flex flex-col items-center justify-center shadow-[0_4px_0_#140b18] shrink-0">
                  <Activity size={18} />
                  <span>ATK</span>
                </HoldButton>
              </div>
            </div>
          </div>
        )}

      {/* START Screen (Title Menu over live sunset backdrop) */}
      {gameState.status === 'START' &&
        !autoStartPending &&
        assetsReady &&
        !activeCutsceneId &&
        !isLevelSelectOpen && (
          <MenuOverlay
            tone="neutral"
            zIndex={40}
            backdropClassName="bg-[#26142c]/55 backdrop-blur-[2px]">
            <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c]/95 pixel-border rounded-lg p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-1.5">
              <div className="flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#14b8a6]/25 border-2 border-[#14b8a6] text-[#5eead4] text-[10px] tracking-widest [@media(max-height:450px)]:hidden">
                <Sparkles size={12} />
                <span>SUNSET VILLAGE BRAWLER</span>
              </div>

              <h1 className="text-3xl sm:text-4xl [@media(max-height:450px)]:text-2xl font-bold text-center text-[#ffd166] leading-tight tracking-wide drop-shadow-[0_3px_0_#140b18]">
                DAM BREAKERS
              </h1>
              <p className="text-xs sm:text-sm text-[#5eead4] font-bold tracking-widest -mt-1.5">
                VEER&apos;S STAND
              </p>

              <p className="text-xs text-[#fff4de]/90 text-center line-clamp-2 max-w-xs [@media(max-height:450px)]:hidden">
                Battle the Water Warden&apos;s guards and the Dry Well Band across 5 stages to the Control Room Finale!
              </p>

              <div className="w-full flex flex-col gap-2">
                <button
                  type="button"
                  onClick={initGame}
                  autoFocus
                  data-testid="start-button"
                  className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm pixel-btn flex items-center justify-center gap-2 cursor-pointer">
                  <Play size={20} />
                  <span>START GAME</span>
                </button>
                <div className="w-full grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={openLevelSelect}
                    className="w-full min-h-[48px] px-3 py-2 rounded bg-[#14b8a6] text-[#140b18] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                    <Sparkles size={16} />
                    <span>LEVELS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      setIsHowToPlayOpen(true);
                    }}
                    className="w-full min-h-[48px] px-3 py-2 rounded bg-[#361f38] text-[#fff4de] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                    <HelpCircle size={16} />
                    <span>HOW TO PLAY</span>
                  </button>
                </div>
              </div>

              {hud.bestScore > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#140b18]/60 border border-[#f4a340]/50 text-[#ffd166] text-[11px] [@media(max-height:450px)]:hidden">
                  <Trophy size={13} />
                  <span>BEST: {hud.bestScore}</span>
                </div>
              )}
            </div>
          </MenuOverlay>
        )}

      {/* Game Menu Overlay (Pause without unmounting active scene) */}
      {isGameMenuOpen && !isHowToPlayOpen && (
        <MenuOverlay
          tone="neutral"
          zIndex={45}
          backdropClassName="bg-[#140b18]/80">
          <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c] pixel-border rounded-lg p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-1.5">
            <h2 className="text-2xl sm:text-3xl [@media(max-height:450px)]:text-xl font-bold text-[#ffd166] tracking-wider leading-tight">
              {gameState.status === 'PLAYING' ? 'PAUSED' : 'GAME MENU'}
            </h2>

            {/* Only Resume is full-width */}
            <button
              type="button"
              onClick={() => {
                gameAudio.playCrispClick();
                setIsGameMenuOpen(false);
              }}
              autoFocus
              className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm pixel-btn flex items-center justify-center gap-2 cursor-pointer">
              <Play size={20} />
              <span>RESUME</span>
            </button>

            {/* All secondary buttons inside a compact 2-col grid */}
            <div className="w-full grid grid-cols-2 gap-2 [@media(max-height:450px)]:gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const newMuted = gameAudio.toggleMute();
                  setSfxMuted(newMuted);
                  if (!newMuted) gameAudio.playCrispClick();
                }}
                className={`min-h-[48px] px-3 py-2 rounded font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer ${
                  sfxMuted
                    ? 'bg-[#361f38] text-[#fca5a5]'
                    : 'bg-[#14b8a6] text-[#140b18]'
                }`}>
                {sfxMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>SFX: {sfxMuted ? 'OFF' : 'ON'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setMusicMuted((prev) => !prev);
                }}
                className={`min-h-[48px] px-3 py-2 rounded font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer ${
                  musicMuted
                    ? 'bg-[#361f38] text-[#fca5a5]'
                    : 'bg-[#14b8a6] text-[#140b18]'
                }`}>
                {musicMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>MUSIC: {musicMuted ? 'OFF' : 'ON'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setAssistOn((prev) => !prev);
                }}
                className={`min-h-[48px] px-3 py-2 rounded font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer ${
                  assistOn
                    ? 'bg-[#f4a340] text-[#140b18]'
                    : 'bg-[#361f38] text-[#fff4de]'
                }`}>
                <Shield size={16} />
                <span>Assist: {assistOn ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(true);
                }}
                className="min-h-[48px] px-3 py-2 rounded bg-[#361f38] text-[#fff4de] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                <HelpCircle size={16} />
                <span>HOW TO PLAY</span>
              </button>

              {gameState.status === 'PLAYING' && (
                <button
                  type="button"
                  onClick={() => {
                    setIsGameMenuOpen(false);
                    if (worldRef.current.waveSnapshot) {
                      retryFromWaveCheckpoint();
                    } else {
                      restartCurrentLevel();
                    }
                  }}
                  className="min-h-[48px] px-3 py-2 rounded bg-[#d96b52] text-[#fff4de] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                  <RotateCw size={16} />
                  <span>TRY AGAIN</span>
                </button>
              )}

              <button
                type="button"
                onClick={openLevelSelect}
                className="min-h-[48px] px-3 py-2 rounded bg-[#361f38] text-[#ffd166] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                <Sparkles size={16} />
                <span>LEVELS</span>
              </button>

              <button
                type="button"
                onClick={quitToMenu}
                className="min-h-[48px] px-3 py-2 rounded bg-[#48213e] text-[#fff4de] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                <Home size={16} />
                <span>QUIT</span>
              </button>
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* How to Play Sub-Modal (layered cleanly above dimmed Game Menu) */}
      {isHowToPlayOpen && (
        <MenuOverlay
          tone="neutral"
          zIndex={55}
          backdropClassName="bg-[#140b18]/90">
          <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c] pixel-border rounded-lg p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#ffd166] tracking-wide">
              HOW TO PLAY
            </h2>

            <div className="w-full flex flex-col gap-1.5 text-[11px] sm:text-xs text-[#fff4de] bg-[#1b0f21] border-2 border-[#59314d] rounded p-2.5 sm:p-3">
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">MOVE</span>
                <span className="text-right">A/D, Arrows, or Left Stick</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">DASH</span>
                <span className="text-right">Double-tap Left/Right or Shift</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">JUMP</span>
                <span className="text-right">W, Up, Space, or JUMP</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">DOUBLE JUMP</span>
                <span className="text-right">W / Up / Space or JUMP again in mid-air</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">CLIMB</span>
                <span className="text-right">W/S, Up/Down, or Stick Up/Down on ladders &amp; walls; Jump to leap off</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">COMBO</span>
                <span className="text-right">J / ATK (3-hit chain + knockback)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">AIR KICK</span>
                <span className="text-right">J / ATK in mid-air (dive bounce!)</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#59314d] pt-1.5">
                <span className="text-[#ffd166] font-bold shrink-0">HIGH KICK</span>
                <span className="text-right">Down + J (Stick Down + ATK) &mdash; launch!</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#ffd166] font-bold shrink-0">POWER</span>
                <span className="text-right">Hold J / ATK 0.6s &amp; release &mdash; hits both sides</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#ffd166] font-bold shrink-0">THROW</span>
                <span className="text-right">Walk into stunned foe, then J / ATK</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#59314d] pt-1.5">
                <span className="text-[#5eead4] font-bold shrink-0">DROP</span>
                <span className="text-right">Down + Jump on wooden platforms</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#f4a340]/50 pt-1.5">
                <span className="text-[#ffd166] font-bold shrink-0">WEAPON</span>
                <span className="text-right">K / Weapon btn &bull; Switch: Q / 1-3 / HUD</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5eead4] font-bold shrink-0">WRENCH</span>
                <span className="text-right">Boomerang &mdash; returns if missed (+1)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#f59e0b] font-bold shrink-0">NAIL GUN</span>
                <span className="text-right">Fast rapid shots &mdash; low dmg, juggles</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#ef4444] font-bold shrink-0">FLARE</span>
                <span className="text-right">Slow splash boom &mdash; breaks shields &amp; armor</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#ffd166] font-bold shrink-0">SHOP</span>
                <span className="text-right">Opens between waves (ammo, HP &amp; upgrades)</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#59314d] pt-1.5">
                <span className="text-[#67e8f9] font-bold shrink-0">CANAL</span>
                <span className="text-right">L2: moving catwalks &amp; water gaps!</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#fb923c] font-bold shrink-0">CAMP</span>
                <span className="text-right">L3: rope bridges, campfires (knock foes in!) &amp; dashing Band Fighters</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#7dd3fc] font-bold shrink-0">DAM TOP</span>
                <span className="text-right">L4: timed Wind Gusts push you — run/dash against them!</span>
              </div>
            </div>

            <p className="text-[11px] text-[#f4a340] text-center">
              Break shields with Power Attack or Flare Launcher. Jump pebbles and red ground-slam zones!
            </p>

            <button
              type="button"
              onClick={() => {
                gameAudio.playCrispClick();
                setIsHowToPlayOpen(false);
              }}
              autoFocus
              className="w-full min-h-[48px] px-4 py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-sm sm:text-base pixel-btn flex items-center justify-center gap-2 cursor-pointer">
              <X size={18} />
              <span>BACK</span>
            </button>
          </div>
        </MenuOverlay>
      )}

      {/* Between-Wave WORKSHOP Shop Overlay (pauses simulation cleanly) */}
      {isShopOpen && gameState.status === 'PLAYING' && (
        <MenuOverlay
          tone="neutral"
          zIndex={48}
          backdropClassName="bg-[#140b18]/85 backdrop-blur-[2px]">
          <div className="w-full max-w-2xl max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col bg-[#26142c] pixel-border rounded-lg p-3.5 sm:p-4 [@media(max-height:450px)]:p-2.5 gap-2.5 [@media(max-height:450px)]:gap-2">
            {/* Live Shop Header: Title, Coins, HP/MaxHP, and all 3 Weapon Ammo counts */}
            <div className="flex flex-col gap-1.5 border-b-2 border-[#f4a340]/60 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Package size={19} className="text-[#ffd166]" />
                  <h2 className="text-lg sm:text-2xl [@media(max-height:450px)]:text-base font-bold text-[#ffd166] tracking-wide">
                    WORKSHOP SHOP
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#1b0f21] border-2 border-[#5eead4]/70">
                    <Sparkles size={12} className="text-[#5eead4] shrink-0" />
                    <span className="font-bold text-[#5eead4] tabular-nums">
                      RELICS {hud.claimedRelicsCount}/{ALL_RELIC_IDS.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#1b0f21] border-2 border-emerald-500/70">
                    <Heart size={13} className="text-emerald-400 shrink-0" />
                    <span className="font-bold text-[#fff4de] tabular-nums">
                      {hud.hp}/{hud.maxHp} HP
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#1b0f21] border-2 border-[#ffd166]">
                    {assets['ui_coin_icon'] ? (
                      <img
                        src={ASSETS_MANIFEST.ui_coin_icon}
                        alt="Coins"
                        className="w-4 h-4 shrink-0"
                        style={{imageRendering: 'pixelated'}}
                      />
                    ) : (
                      <Sparkles size={13} className="text-[#ffd166] shrink-0" />
                    )}
                    <span className="font-bold text-[#ffd166] tabular-nums">
                      {hud.coins}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live ammo bar for all 3 weapons (tap to equip!) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {WEAPON_ORDER.map((wid) => {
                  const meta = WEAPON_META[wid];
                  const cur = hud.ammo[wid];
                  const cap = getWeaponMaxAmmo(wid, hud.upgrades.weaponPower);
                  const isEq = hud.equippedWeapon === wid;
                  return (
                    <button
                      key={wid}
                      type="button"
                      onClick={() => selectWeapon(wid)}
                      title={`Equip ${meta.name}`}
                      className={`flex items-center gap-1.5 px-2 py-0.5 rounded border-2 text-[10px] sm:text-[11px] cursor-pointer whitespace-nowrap transition-colors ${
                        isEq
                          ? 'bg-[#14b8a6]/25 border-[#5eead4] text-[#fff4de]'
                          : 'bg-[#1b0f21] border-[#59314d] text-[#fff4de]/80 hover:border-[#f4a340]'
                      }`}>
                      {assets[meta.iconKey] ? (
                        <img
                          src={ASSETS_MANIFEST[meta.iconKey]}
                          alt={meta.name}
                          className="h-3.5 w-auto shrink-0"
                          style={{imageRendering: 'pixelated'}}
                        />
                      ) : (
                        <Zap size={12} className="text-[#ffd166]" />
                      )}
                      <span className="font-bold">{meta.name}:</span>
                      <span
                        className={`font-bold tabular-nums ${
                          cur > 0 ? 'text-[#5eead4]' : 'text-red-400'
                        }`}>
                        {cur}/{cap}
                      </span>
                      {isEq && (
                        <span className="text-[9px] text-[#ffd166] font-bold">
                          EQ
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Supplies Section */}
            <div className="flex flex-col gap-1.5">
              <div className="text-[11px] font-bold text-[#5eead4] tracking-wider">
                SUPPLIES
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {/* 1. Health Repair */}
                {(() => {
                  const full = hud.hp >= hud.maxHp;
                  const missingHp = Math.max(0, hud.maxHp - hud.hp);
                  const gainHp = Math.min(HEALTH_REPAIR_AMOUNT, missingHp);
                  const canAfford = hud.coins >= HEALTH_REPAIR_COST;
                  const disabled = full || !canAfford;
                  const needMore = Math.max(0, HEALTH_REPAIR_COST - hud.coins);
                  return (
                    <div
                      className={`p-2 rounded border-2 flex flex-col justify-between gap-1.5 ${
                        full
                          ? 'bg-[#1b0f21] border-[#59314d]'
                          : 'bg-[#361f38] border-emerald-400/80'
                      }`}>
                      <div className="flex flex-col items-center gap-1 text-center">
                        <div className="h-8 flex items-center justify-center">
                          {assets['icon_health_pack'] ? (
                            <img
                              src={ASSETS_MANIFEST.icon_health_pack}
                              alt="Health Repair"
                              className="h-8 w-auto"
                              style={{imageRendering: 'pixelated'}}
                            />
                          ) : (
                            <Heart size={22} className="text-emerald-400" />
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-[#fff4de] leading-tight">
                          Health Repair
                        </span>
                        <div className="w-full text-[9px] sm:text-[10px] leading-tight flex flex-col gap-0.5 bg-[#1b0f21] border border-[#59314d] rounded px-1.5 py-1">
                          <div className="text-[#fff4de]/80 tabular-nums">
                            Now: <span className="font-bold text-[#fff4de]">{hud.hp}/{hud.maxHp} HP</span>
                          </div>
                          <div className={full ? 'text-[#9ca3af] font-bold' : 'text-emerald-400 font-bold tabular-nums'}>
                            {full ? 'Get: FULL' : `Get: +${gainHp} HP`}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={buyHealthRepair}
                        className={`w-full min-h-[34px] px-1.5 py-1 rounded text-[10px] sm:text-[11px] font-bold border-2 flex items-center justify-center gap-1 transition-transform ${
                          disabled
                            ? 'bg-[#140b18] border-[#59314d] text-[#9ca3af] cursor-not-allowed opacity-50'
                            : 'bg-[#ffd166] hover:brightness-105 border-[#140b18] text-[#140b18] shadow-[0_2px_0_#140b18] active:translate-y-[1px] cursor-pointer'
                        }`}>
                        {full ? (
                          <span>FULL</span>
                        ) : !canAfford ? (
                          <span>NEED {needMore}</span>
                        ) : (
                          <>
                            {assets['ui_coin_icon'] && (
                              <img
                                src={ASSETS_MANIFEST.ui_coin_icon}
                                alt=""
                                className="w-3.5 h-3.5 shrink-0"
                                style={{imageRendering: 'pixelated'}}
                              />
                            )}
                            <span className="tabular-nums">{HEALTH_REPAIR_COST}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })()}

                {/* 2-4. Weapon Ammo Bundles */}
                {WEAPON_ORDER.map((wid) => {
                  const meta = WEAPON_META[wid];
                  const cur = hud.ammo[wid];
                  const cap = getWeaponMaxAmmo(wid, hud.upgrades.weaponPower);
                  const full = cur >= cap;
                  const gain = Math.min(meta.pickupAmount, Math.max(0, cap - cur));
                  const canAfford = hud.coins >= meta.bundlePrice;
                  const disabled = full || !canAfford;
                  const needMore = Math.max(0, meta.bundlePrice - hud.coins);
                  const isEq = hud.equippedWeapon === wid;
                  return (
                    <div
                      key={wid}
                      className={`p-2 rounded border-2 flex flex-col justify-between gap-1.5 ${
                        isEq
                          ? 'bg-[#361f38] border-[#5eead4]'
                          : 'bg-[#361f38] border-[#59314d]'
                      }`}>
                      <button
                        type="button"
                        onClick={() => selectWeapon(wid)}
                        title={`Equip ${meta.name}`}
                        className="flex flex-col items-center gap-1 text-center w-full cursor-pointer">
                        <div className="h-8 flex items-center justify-center">
                          {assets[meta.iconKey] ? (
                            <img
                              src={ASSETS_MANIFEST[meta.iconKey]}
                              alt={meta.shopItemName}
                              className={
                                wid === 'flare'
                                  ? 'h-5 w-auto'
                                  : wid === 'nailGun'
                                    ? 'h-7 w-auto'
                                    : 'h-7 w-auto'
                              }
                              style={{imageRendering: 'pixelated'}}
                            />
                          ) : (
                            <Zap size={18} className="text-[#ffd166]" />
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-[#fff4de] leading-tight">
                          {meta.shopItemName}
                        </span>
                        <div className="w-full text-[9px] sm:text-[10px] leading-tight flex flex-col gap-0.5 bg-[#1b0f21] border border-[#59314d] rounded px-1.5 py-1">
                          <div className="text-[#fff4de]/80 tabular-nums">
                            Now: <span className="font-bold text-[#fff4de]">{cur}/{cap}</span>
                          </div>
                          <div className={full ? 'text-[#9ca3af] font-bold' : 'text-[#5eead4] font-bold tabular-nums'}>
                            {full ? 'Get: FULL' : `Get: +${gain} ammo`}
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => buyAmmoBundle(wid)}
                        className={`w-full min-h-[34px] px-1.5 py-1 rounded text-[10px] sm:text-[11px] font-bold border-2 flex items-center justify-center gap-1 transition-transform ${
                          disabled
                            ? 'bg-[#140b18] border-[#59314d] text-[#9ca3af] cursor-not-allowed opacity-50'
                            : 'bg-[#ffd166] hover:brightness-105 border-[#140b18] text-[#140b18] shadow-[0_2px_0_#140b18] active:translate-y-[1px] cursor-pointer'
                        }`}>
                        {full ? (
                          <span>FULL</span>
                        ) : !canAfford ? (
                          <span>NEED {needMore}</span>
                        ) : (
                          <>
                            {assets['ui_coin_icon'] && (
                              <img
                                src={ASSETS_MANIFEST.ui_coin_icon}
                                alt=""
                                className="w-3.5 h-3.5 shrink-0"
                                style={{imageRendering: 'pixelated'}}
                              />
                            )}
                            <span className="tabular-nums">{meta.bundlePrice}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Upgrades Section */}
            <div className="flex flex-col gap-1.5">
              <div className="text-[11px] font-bold text-[#ffd166] tracking-wider">
                UPGRADES
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {UPGRADE_DEFS.map((def) => {
                  const lv = hud.upgrades[def.id];
                  const isMax = lv >= 3;
                  const price = isMax ? 0 : def.prices[lv];
                  const canAfford = !isMax && hud.coins >= price;
                  const disabled = isMax || !canAfford;
                  const needMore = Math.max(0, price - hud.coins);

                  // Derive exact Now / Get text from the SAME engine helpers!
                  let nowLine = '';
                  let getLine = '';
                  const activeRelics = worldRef.current.claimedRelicIds;
                  if (def.id === 'punchDmg') {
                    const currPct = Math.round(
                      (getPunchDamageMultiplier(lv, activeRelics) - 1) * 100,
                    );
                    const nextPct = Math.round(
                      (getPunchDamageMultiplier(
                        Math.min(3, lv + 1),
                        activeRelics,
                      ) -
                        1) *
                        100,
                    );
                    nowLine = `Lv ${lv}/3 (+${currPct}% dmg)`;
                    getLine = isMax
                      ? 'MAXED'
                      : `Lv ${lv + 1} (+${nextPct}% dmg)`;
                  } else if (def.id === 'maxHp') {
                    const currMax = getMaxHpForLevel(lv, activeRelics);
                    const nextMax = getMaxHpForLevel(
                      Math.min(3, lv + 1),
                      activeRelics,
                    );
                    const delta = nextMax - currMax;
                    nowLine = `Lv ${lv}/3 (${currMax} HP)`;
                    getLine = isMax
                      ? 'MAXED'
                      : `Lv ${lv + 1} (${nextMax} HP, +${delta} HP heal)`;
                  } else if (def.id === 'chargeSpeed') {
                    const currSec = getChargeTimeForLevel(
                      lv,
                      activeRelics,
                    ).toFixed(2);
                    const nextSec = getChargeTimeForLevel(
                      Math.min(3, lv + 1),
                      activeRelics,
                    ).toFixed(2);
                    nowLine = `Lv ${lv}/3 (${currSec}s)`;
                    getLine = isMax
                      ? 'MAXED'
                      : `Lv ${lv + 1} (${nextSec}s)`;
                  } else {
                    const currDmgPct = Math.round(
                      (getWeaponDamageMultiplier(lv, activeRelics) - 1) * 100,
                    );
                    const nextDmgPct = Math.round(
                      (getWeaponDamageMultiplier(
                        Math.min(3, lv + 1),
                        activeRelics,
                      ) -
                        1) *
                        100,
                    );
                    nowLine = `Lv ${lv}/3 (+${currDmgPct}% dmg)`;
                    getLine = isMax
                      ? 'MAXED'
                      : `Lv ${lv + 1} (+${nextDmgPct}% dmg & +ammo cap)`;
                  }

                  return (
                    <div
                      key={def.id}
                      className="p-2.5 rounded bg-[#1b0f21] border-2 border-[#59314d] flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        {renderUpgradeBadge(def.id)}
                        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] sm:text-xs font-bold text-[#fff4de] leading-tight">
                              {def.title}
                            </span>
                            <div className="flex gap-1 shrink-0">
                              {[1, 2, 3].map((pip) => (
                                <span
                                  key={pip}
                                  className={`w-2.5 h-2.5 rounded-sm border border-[#140b18] ${
                                    lv >= pip ? 'bg-[#ffd166]' : 'bg-[#361f38]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[9px] sm:text-[10px] text-[#fff4de]/80 leading-tight tabular-nums">
                            Now: <span className="font-bold text-[#fff4de]">{nowLine}</span>
                          </span>
                          <span
                            className={`text-[9px] sm:text-[10px] font-bold leading-tight tabular-nums ${
                              isMax ? 'text-[#ffd166]' : 'text-[#5eead4]'
                            }`}>
                            Get: {getLine}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => buyUpgrade(def.id)}
                        className={`shrink-0 min-w-[68px] min-h-[42px] px-2 py-1 rounded text-[10px] sm:text-[11px] font-bold border-2 flex items-center justify-center gap-1 transition-transform ${
                          isMax
                            ? 'bg-[#14b8a6]/25 border-[#14b8a6] text-[#5eead4] cursor-not-allowed opacity-50'
                            : canAfford
                              ? 'bg-[#ffd166] hover:brightness-105 border-[#140b18] text-[#140b18] shadow-[0_2px_0_#140b18] active:translate-y-[1px] cursor-pointer'
                              : 'bg-[#361f38] border-[#59314d] text-[#9ca3af] cursor-not-allowed opacity-50'
                        }`}>
                        {isMax ? (
                          <span>MAX</span>
                        ) : !canAfford ? (
                          <span>NEED {needMore}</span>
                        ) : (
                          <>
                            {assets['ui_coin_icon'] && (
                              <img
                                src={ASSETS_MANIFEST.ui_coin_icon}
                                alt=""
                                className="w-3.5 h-3.5 shrink-0"
                                style={{imageRendering: 'pixelated'}}
                              />
                            )}
                            <span className="tabular-nums">{price}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prominent CONTINUE button */}
            <button
              type="button"
              onClick={closeShopAndContinue}
              autoFocus
              className="w-full min-h-[48px] px-4 py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-sm sm:text-base pixel-btn flex items-center justify-center gap-2 cursor-pointer">
              <Play size={19} />
              <span>
                {hud.levelId === 5
                  ? 'CONTINUE TO BOSS 2'
                  : `CONTINUE TO WAVE ${hud.wave}`}
              </span>
            </button>
          </div>
        </MenuOverlay>
      )}

      {/* LEVEL SELECT Overlay (5 responsive cards in scrollable grid) */}
      {isLevelSelectOpen && !activeCutsceneId && (
        <MenuOverlay
          tone="neutral"
          zIndex={52}
          backdropClassName="bg-[#140b18]/90 backdrop-blur-[2px]">
          <div className="w-full max-w-2xl max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c] pixel-border rounded-lg p-4 [@media(max-height:450px)]:p-2.5 gap-3 [@media(max-height:450px)]:gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#ffd166] tracking-wide">
              LEVEL SELECT
            </h2>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {LEVELS.map((lv, idx) => {
                const isUnlocked = lv.id <= unlockedLevel;
                const isCleared = clearedLevels.includes(lv.id);
                return (
                  <button
                    key={lv.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (!isUnlocked) {
                        gameAudio.playErrorBuzz();
                        return;
                      }
                      launchLevelWithIntro(
                        idx,
                        idx > 0 ? loadLevelEntryLoadout(lv.id) : null,
                      );
                    }}
                    className={`group relative rounded-lg overflow-hidden border-[3px] text-left flex flex-col transition-transform ${
                      isUnlocked
                        ? lv.isBossLevel
                          ? 'border-[#ffd166] bg-[#1b0f21] shadow-[0_4px_0_#140b18] hover:brightness-110 active:translate-y-[2px] cursor-pointer'
                          : 'border-[#f4a340] bg-[#1b0f21] shadow-[0_4px_0_#140b18] hover:brightness-110 active:translate-y-[2px] cursor-pointer'
                        : 'border-[#59314d] bg-[#1b0f21]/80 opacity-85 cursor-not-allowed'
                    }`}>
                    <div className="relative w-full aspect-video overflow-hidden bg-[#140b18]">
                      {assets[lv.bgKey] ? (
                        <img
                          src={ASSETS_MANIFEST[lv.bgKey]}
                          alt={lv.name}
                          className={`w-full h-full object-cover ${
                            isUnlocked ? '' : 'grayscale brightness-50'
                          }`}
                          style={{imageRendering: 'pixelated'}}
                        />
                      ) : (
                        <div className="w-full h-full bg-[#361f38]" />
                      )}
                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-[#140b18]/65 flex flex-col items-center justify-center gap-1 p-2 text-center">
                          <Lock size={22} className="text-[#ffd166]" />
                          <span className="text-[9px] font-bold text-[#fff4de]">
                            {lv.unlockHint ?? `Clear Level ${lv.id - 1} to Unlock`}
                          </span>
                        </div>
                      )}
                      {isCleared ? (
                        <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-emerald-600 border-2 border-[#140b18] text-[8px] font-bold text-white flex items-center gap-0.5">
                          <Check size={9} />
                          <span>CLEARED</span>
                        </div>
                      ) : (
                        lv.isBossLevel && (
                          <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-[#be123c] border-2 border-[#140b18] text-[8px] font-bold text-[#fef2f2]">
                            DOUBLE BOSS FINALE
                          </div>
                        )
                      )}
                      <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#140b18]/85 border border-[#f4a340] text-[9px] font-bold text-[#ffd166]">
                        LV {lv.id}
                      </div>
                    </div>

                    <div className="p-2 flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-[#fff4de] leading-tight">
                        {lv.name}
                      </span>
                      <span className="text-[9px] text-[#5eead4] leading-snug line-clamp-2">
                        {lv.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                gameAudio.playCrispClick();
                setIsLevelSelectOpen(false);
              }}
              className="w-full max-w-xs min-h-[44px] px-4 py-2 rounded bg-[#361f38] text-[#fff4de] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center gap-2 cursor-pointer">
              <X size={16} />
              <span>BACK</span>
            </button>
          </div>
        </MenuOverlay>
      )}

      {/* FINAL CHOICE Screen (Triggered when Veer touches the Dam Console after Boss 2) */}
      {isChoiceOpen && !activeCutsceneId && (
        <MenuOverlay
          tone="neutral"
          zIndex={56}
          backdropClassName="bg-[#140b18]/88 backdrop-blur-[3px]">
          <div className="w-full max-w-xl max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c] pixel-border rounded-lg p-4 sm:p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-2">
            <div className="flex items-center gap-3 [@media(max-height:450px)]:gap-2">
              {assets['tara_portrait'] && (
                <img
                  src={ASSETS_MANIFEST.tara_portrait}
                  alt="Tara"
                  className="w-10 h-12 rounded border-2 border-[#fbbf24] bg-[#48213e] object-contain [@media(max-height:450px)]:hidden"
                  style={{imageRendering: 'pixelated'}}
                />
              )}
              <div className="flex flex-col items-center text-center">
                <h2 className="text-xl sm:text-3xl [@media(max-height:450px)]:text-lg font-bold text-[#ffd166] tracking-wide drop-shadow-[0_3px_0_#140b18]">
                  THE DAM IS YOURS
                </h2>
                <p className="text-[11px] sm:text-xs text-[#fff4de]/90 max-w-md mt-0.5 leading-snug">
                  The sluice console hums beneath your hands. How will you free the water?
                </p>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Choice 1: Village Council */}
              <button
                type="button"
                onClick={() => selectFinalEnding('council')}
                className="relative p-3.5 rounded-lg bg-[#0f4c5c] hover:bg-[#115e59] border-[3px] border-[#5eead4] shadow-[0_4px_0_#140b18] active:translate-y-[2px] flex flex-col gap-1.5 text-left cursor-pointer transition-all">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#fffbeb]">
                    1. Village Council
                  </span>
                  {endingsSeen.includes('council') && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-600 border border-[#140b18] text-[9px] font-bold text-white">
                      SEEN
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#ccfbf1] leading-snug">
                  Give the dam to a village council that shares the water fairly.
                </p>
              </button>

              {/* Choice 2: Open Every Gate */}
              <button
                type="button"
                onClick={() => selectFinalEnding('flood')}
                className="relative p-3.5 rounded-lg bg-[#9a3412] hover:bg-[#b45309] border-[3px] border-[#ffd166] shadow-[0_4px_0_#140b18] active:translate-y-[2px] flex flex-col gap-1.5 text-left cursor-pointer transition-all">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#fffbeb]">
                    2. Open Every Gate
                  </span>
                  {endingsSeen.includes('flood') && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-500 border border-[#140b18] text-[9px] font-bold text-[#140b18]">
                      SEEN
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#fef3c7] leading-snug">
                  Throw every gate wide open at once—freeing the water, but flooding the fields.
                </p>
              </button>
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* Live Animated Character Cutscene Director Overlay */}
      {activeCutsceneId && activeCutsceneBeats && currentBeat && (
        <AnimatedCutscene
          cutsceneId={activeCutsceneId}
          beatIndex={cutsceneBeatIndex}
          assets={assets}
          showTouchControls={showTouchControls}
          advanceHandlerRef={cutsceneAdvanceHandlerRef}
          onAdvance={advanceCutscene}
          onSkip={skipCutscene}
        />
      )}

      {/* GAME OVER Overlay */}
      {gameState.status === 'GAME_OVER' && !isLevelSelectOpen && (
        <Overlay
          title="GAME OVER"
          description={`Veer fell at ${LEVELS[worldRef.current.levelIndex]?.name ?? 'Sunset Street'}.`}
          actionLabel={
            hasCheckpointAhead
              ? 'TRY AGAIN (CHECKPOINT)'
              : canRetryWave
                ? `TRY AGAIN (WAVE ${retryWaveNum})`
                : 'TRY AGAIN'
          }
          onAction={canRetryWave ? retryFromWaveCheckpoint : restartCurrentLevel}
          icon={<RotateCw size={18} />}
          tone="danger">
          <div className="w-full max-w-xs grid grid-cols-3 gap-1.5 mt-1 text-center bg-[#26142c]/95 border-2 border-[#f4a340] rounded-lg p-2">
            <div className="flex flex-col items-center">
              <span className="text-[9px] text-[#f4a340]">SCORE</span>
              <span className="text-xs sm:text-sm font-bold text-[#fff4de] tabular-nums">
                {gameState.score}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] text-[#f4a340]">COINS</span>
              <span className="text-xs sm:text-sm font-bold text-[#ffd166] tabular-nums">
                {hud.coins}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] text-[#f4a340]">
                {hud.levelId === 5 ? 'BOSS' : 'LV/WAVE'}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#5eead4] tabular-nums">
                {hud.levelId === 5
                  ? hud.bossStage === 2
                    ? '5-B2'
                    : '5-B1'
                  : `${hud.levelId}-${hud.wave}/${TOTAL_WAVES}`}
              </span>
            </div>
          </div>
          <div className="w-full max-w-xs grid grid-cols-2 gap-1.5 mt-1">
            <button
              type="button"
              onClick={restartCurrentLevel}
              className="min-h-[42px] px-2.5 py-1.5 rounded bg-[#d96b52] text-[#fff4de] text-[11px] font-bold border-2 border-[#140b18] hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer">
              <RotateCw size={13} />
              <span>RESTART LV</span>
            </button>
            <button
              type="button"
              onClick={openLevelSelect}
              className="min-h-[42px] px-2.5 py-1.5 rounded bg-[#14b8a6] text-[#140b18] text-[11px] font-bold border-2 border-[#140b18] hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer">
              <Sparkles size={13} />
              <span>LEVEL SELECT</span>
            </button>
          </div>
          <button
            type="button"
            onClick={quitToMenu}
            className="w-full max-w-xs mt-1 min-h-[40px] px-3 py-1.5 rounded bg-[#361f38] text-[#fff4de] text-[11px] font-bold border-2 border-[#140b18] hover:bg-[#48213e] flex items-center justify-center gap-1.5 cursor-pointer">
            <Home size={13} />
            <span>MAIN MENU</span>
          </button>
        </Overlay>
      )}

      {/* CREDITS & ENDING SUMMARY Screen (shown after either animated ending cutscene!) */}
      {(isCreditsOpen || gameState.status === 'VICTORY') &&
        !isChoiceOpen &&
        !isLevelSelectOpen &&
        !activeCutsceneId && (
          <MenuOverlay
            tone="victory"
            zIndex={58}
            backdropClassName="bg-gradient-to-b from-[#1e1b4b]/92 via-[#26142c]/95 to-[#451a03]/92 backdrop-blur-[2px]">
            <div className="w-full max-w-lg max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#26142c]/95 pixel-border rounded-lg p-4 sm:p-5 [@media(max-height:450px)]:p-3 gap-2.5 [@media(max-height:450px)]:gap-2">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="px-2 py-0.5 rounded bg-[#ffd166] text-[#140b18] text-[10px] font-bold border border-[#140b18]">
                  {lastEndingSeen === 'flood' ? 'OPEN GATES' : 'SHARED WATERS'}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#14b8a6]/25 border border-[#5eead4] text-[#5eead4] text-[10px] font-bold">
                  {endingsSeen.length} / 2 ENDINGS
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl [@media(max-height:450px)]:text-lg font-bold text-[#ffd166] text-center leading-tight drop-shadow-[0_3px_0_#140b18]">
                DAM BREAKERS: VEER&apos;S STAND
              </h2>

              <div className="w-full grid grid-cols-4 gap-1.5 text-center bg-[#1b0f21] border-2 border-[#f4a340] rounded-lg p-2">
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#5eead4]">SCORE</span>
                  <span className="text-xs font-bold text-[#fff4de] tabular-nums">
                    {gameState.score}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#5eead4]">COINS</span>
                  <span className="text-xs font-bold text-[#ffd166] tabular-nums">
                    {hud.coins}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#5eead4] flex items-center gap-0.5">
                    <Clock size={9} />
                    TIME
                  </span>
                  <span className="text-xs font-bold text-[#fff4de] tabular-nums">
                    {formatTime(hud.elapsedSec)}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#ffd166]">RELICS</span>
                  <span className="text-xs font-bold text-[#ffd166] tabular-nums">
                    {hud.claimedRelicsCount}/{ALL_RELIC_IDS.length}
                  </span>
                </div>
              </div>

              <div className="w-full grid grid-cols-2 gap-1 bg-[#1b0f21] border border-[#14b8a6]/60 rounded-lg p-2 text-[9px] sm:text-[10px]">
                {UPGRADE_DEFS.map((def) => {
                  const lv = hud.upgrades[def.id];
                  return (
                    <div
                      key={def.id}
                      className="flex items-center justify-between gap-1 px-1.5 py-0.5 rounded bg-[#26142c]">
                      <span className="text-[#fff4de]/90 truncate">{def.title}</span>
                      <span className="text-[#ffd166] font-bold shrink-0">
                        LV {lv}/3
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Original Credits Roll */}
              <div className="w-full bg-[#1b0f21] border-2 border-[#59314d] rounded-lg p-2.5 text-center flex flex-col gap-1.5 text-[10px] sm:text-[11px] text-[#fff4de]/90 [@media(max-height:450px)]:hidden">
                <div>
                  <span className="text-[#ffd166] font-bold block">Game Design &amp; Direction</span>
                  <span>Dam Breakers Studio</span>
                </div>
                <div>
                  <span className="text-[#5eead4] font-bold block">Original Story &amp; Characters</span>
                  <span>Veer, Tara, Water Warden &amp; Dry Well Band</span>
                </div>
                <div>
                  <span className="text-[#ffd166] font-bold block">Pixel Art &amp; Environments</span>
                  <span>16-Bit Sunset Village &amp; Control Room</span>
                </div>
                <div>
                  <span className="text-[#5eead4] font-bold block">Sound &amp; 16-Bit Music</span>
                  <span>Chiptune Soundtrack &amp; Arcade SFX</span>
                </div>
                <div className="pt-1 border-t border-[#59314d] text-[#ffd166] font-bold">
                  Special Thanks: The Players
                </div>
              </div>

              <div className="w-full flex flex-col gap-2">
                <button
                  type="button"
                  onClick={openChoiceReplay}
                  autoFocus
                  className="w-full min-h-[46px] px-4 py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-sm sm:text-base pixel-btn flex items-center justify-center gap-2 cursor-pointer">
                  <RotateCw size={17} />
                  <span>REPLAY CHOICE</span>
                </button>
                <div className="w-full grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={openLevelSelect}
                    className="min-h-[44px] px-3 py-1.5 rounded bg-[#14b8a6] text-[#140b18] text-xs font-bold pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                    <Sparkles size={14} />
                    <span>LEVEL SELECT</span>
                  </button>
                  <button
                    type="button"
                    onClick={quitToMenu}
                    className="min-h-[44px] px-3 py-1.5 rounded bg-[#361f38] text-[#fff4de] text-xs font-bold pixel-btn flex items-center justify-center gap-1.5 cursor-pointer">
                    <Home size={14} />
                    <span>TITLE SCREEN</span>
                  </button>
                </div>
              </div>
            </div>
          </MenuOverlay>
        )}
    </div>
  );
}
