import {SpriteConfig} from './utils/helper';

export const THEME = {
  colors: {
    skyDeepPlum: '#26142c',
    skyDusk: '#48213e',
    skyCoral: '#d96b52',
    skyAmber: '#f4a340',
    sunGold: '#ffd166',
    sandstone: '#e2a86b',
    terracotta: '#9e4736',
    inkDark: '#140b18',
    panelDark: '#231426',
    panelMid: '#361f38',
    panelBorder: '#f4a340',
    scarfTeal: '#14b8a6',
    scarfTealBright: '#5eead4',
    healthFill: '#ef4444',
    healthHigh: '#22c55e',
    healthMid: '#f59e0b',
    hitFlash: '#fff7e0',
    guardWarn: '#ffe066',
    woodLight: '#c87d44',
    woodDark: '#6b3a1d',
    coinGold: '#ffd166',
    textCream: '#fff4de',
  },
  fontFamily: "'Silkscreen', 'Press Start 2P', monospace",
  borderRadius: '6px',
  borderWidth: '3px',
};

/**
 * Configuration for the game.
 */
export const CONFIG = {
  // Core template & game identification
  playerSprite: {
    value: undefined as SpriteConfig | undefined,
    type: 'sprite',
    label: 'Player Sprite',
    group: 'Visuals',
  },
  title: {
    value: "Dam Breakers: Veer's Stand",
    type: 'string',
    label: 'Game Title',
    group: 'GAME',
  },
  baseCanvasWidth: {
    value: 1280,
    type: 'number',
    label: 'Base Canvas Width',
    group: 'GAME',
  },
  baseCanvasHeight: {
    value: 720,
    type: 'number',
    label: 'Base Canvas Height',
    group: 'GAME',
  },
  worldWidth: {
    value: 7680,
    type: 'number',
    label: 'World Width',
    group: 'GAME',
  },
  groundY: {
    value: 590,
    type: 'number',
    label: 'Street Ground Y',
    group: 'GAME',
  },

  // System loop constants
  targetFPS: {
    value: 60,
    type: 'number',
    label: 'Target FPS',
    group: 'SYSTEM',
  },
  stepMs: {
    value: 1000 / 60,
    type: 'number',
    label: 'Step MS',
    group: 'SYSTEM',
  },
  maxSubSteps: {
    value: 5,
    type: 'number',
    label: 'Max Sub Steps',
    group: 'SYSTEM',
  },

  // Theme
  backgroundColor: {
    value: '#26142c',
    type: 'color',
    label: 'Background Color',
    group: 'THEME',
  },
  primaryColor: {
    value: '#14b8a6',
    type: 'color',
    label: 'Primary Color',
    group: 'THEME',
  },
  fontFamily: {
    value: "'Silkscreen', 'Press Start 2P', monospace",
    type: 'string',
    label: 'Font Family',
    group: 'THEME',
  },

  // Physics (Asymmetric gravity, apex float, snappy dash & jump)
  gravityRising: {
    value: 1520,
    type: 'number',
    label: 'Rising Gravity',
    group: 'Physics',
  },
  gravityFalling: {
    value: 2350,
    type: 'number',
    label: 'Falling Gravity',
    group: 'Physics',
  },
  gravityApex: {
    value: 920,
    type: 'number',
    label: 'Apex Gravity',
    group: 'Physics',
  },
  apexThreshold: {
    value: 110,
    type: 'number',
    label: 'Apex Velocity Threshold',
    group: 'Physics',
  },
  playerMaxSpeedX: {
    value: 360,
    type: 'number',
    label: 'Hero Move Speed',
    group: 'Physics',
  },
  groundAccel: {
    value: 3200,
    type: 'number',
    label: 'Ground Acceleration',
    group: 'Physics',
  },
  groundDecel: {
    value: 3600,
    type: 'number',
    label: 'Ground Deceleration',
    group: 'Physics',
  },
  airAccel: {
    value: 2000,
    type: 'number',
    label: 'Air Acceleration',
    group: 'Physics',
  },
  airDecel: {
    value: 900,
    type: 'number',
    label: 'Air Deceleration',
    group: 'Physics',
  },
  playerJumpForce: {
    value: -760,
    type: 'number',
    label: 'Jump Force',
    group: 'Physics',
  },
  doubleJumpScale: {
    value: 0.83,
    type: 'number',
    label: 'Double Jump Force Scale',
    group: 'Physics',
  },
  airKickBounceForce: {
    value: -470,
    type: 'number',
    label: 'Air Kick Bounce',
    group: 'Physics',
  },
  airKickDiveSpeedX: {
    value: 320,
    type: 'number',
    label: 'Air Kick Speed X',
    group: 'Physics',
  },
  airKickDiveSpeedY: {
    value: 620,
    type: 'number',
    label: 'Air Kick Speed Y',
    group: 'Physics',
  },
  dashSpeed: {
    value: 760,
    type: 'number',
    label: 'Dash Speed',
    group: 'Physics',
  },
  dashDuration: {
    value: 0.2,
    type: 'number',
    label: 'Dash Duration (s)',
    group: 'Physics',
  },
  dashCooldown: {
    value: 0.45,
    type: 'number',
    label: 'Dash Cooldown (s)',
    group: 'Physics',
  },
  coyoteTimeSec: {
    value: 0.1,
    type: 'number',
    label: 'Coyote Time (s)',
    group: 'Physics',
  },
  jumpBufferSec: {
    value: 0.12,
    type: 'number',
    label: 'Jump Buffer (s)',
    group: 'Physics',
  },
  doubleTapWindowSec: {
    value: 0.26,
    type: 'number',
    label: 'Double-Tap Dash Window (s)',
    group: 'Physics',
  },

  // Rules & Combat Balance
  playerMaxHealth: {
    value: 100,
    type: 'number',
    label: 'Hero Max Health',
    group: 'Rules',
  },
  playerDamageJab: {
    value: 10,
    type: 'number',
    label: 'Jab Damage',
    group: 'Rules',
  },
  playerDamageCross: {
    value: 12,
    type: 'number',
    label: 'Cross Damage',
    group: 'Rules',
  },
  playerDamageKick: {
    value: 20,
    type: 'number',
    label: 'Finisher Kick Damage',
    group: 'Rules',
  },
  playerDamageAirKick: {
    value: 16,
    type: 'number',
    label: 'Air Kick Damage',
    group: 'Rules',
  },
  playerDamageHighKick: {
    value: 14,
    type: 'number',
    label: 'High Kick Damage',
    group: 'Rules',
  },
  highKickLaunchVy: {
    value: -690,
    type: 'number',
    label: 'High Kick Launch Velocity',
    group: 'Physics',
  },
  highKickPushVx: {
    value: 135,
    type: 'number',
    label: 'High Kick Horizontal Push',
    group: 'Physics',
  },
  airJuggleBounceVy: {
    value: -365,
    type: 'number',
    label: 'Air Juggle Bounce Velocity',
    group: 'Physics',
  },
  airJuggleBonusDmg: {
    value: 4,
    type: 'number',
    label: 'Air Juggle Bonus Damage',
    group: 'Rules',
  },
  playerChargeTimeSec: {
    value: 0.6,
    type: 'number',
    label: 'Power Attack Charge Time (s)',
    group: 'Rules',
  },
  playerDamagePowerAttack: {
    value: 30,
    type: 'number',
    label: 'Power Attack Damage',
    group: 'Rules',
  },
  powerAttackKnockX: {
    value: 490,
    type: 'number',
    label: 'Power Attack Knockback X',
    group: 'Rules',
  },
  powerAttackKnockY: {
    value: -310,
    type: 'number',
    label: 'Power Attack Knockback Y',
    group: 'Rules',
  },
  enemyStunDurationSec: {
    value: 2.3,
    type: 'number',
    label: 'Enemy Stun Duration (s)',
    group: 'Rules',
  },
  enemyGrabHoldMaxSec: {
    value: 1.5,
    type: 'number',
    label: 'Grab Auto-Release Time (s)',
    group: 'Rules',
  },
  throwSpeedX: {
    value: 760,
    type: 'number',
    label: 'Thrown Enemy Speed X',
    group: 'Physics',
  },
  throwLaunchVy: {
    value: -260,
    type: 'number',
    label: 'Thrown Enemy Launch Y',
    group: 'Physics',
  },
  throwDamage: {
    value: 22,
    type: 'number',
    label: 'Throw Bowling Damage',
    group: 'Rules',
  },
  shieldGuardMaxHealth: {
    value: 80,
    type: 'number',
    label: 'Shield Guard Max Health',
    group: 'Rules',
  },
  shieldGuardDamage: {
    value: 13,
    type: 'number',
    label: 'Shield Guard Bash Damage',
    group: 'Rules',
  },
  shieldGuardMoveSpeed: {
    value: 120,
    type: 'number',
    label: 'Shield Guard Walk Speed',
    group: 'Rules',
  },
  shieldGuardWindUpSec: {
    value: 0.56,
    type: 'number',
    label: 'Shield Guard Wind-Up (s)',
    group: 'Rules',
  },
  slingshotScoutMaxHealth: {
    value: 48,
    type: 'number',
    label: 'Slingshot Scout Max Health',
    group: 'Rules',
  },
  slingshotScoutMoveSpeed: {
    value: 195,
    type: 'number',
    label: 'Slingshot Scout Speed',
    group: 'Rules',
  },
  slingshotScoutWindUpSec: {
    value: 0.68,
    type: 'number',
    label: 'Slingshot Scout Wind-Up (s)',
    group: 'Rules',
  },
  slingshotScoutPreferredDist: {
    value: 390,
    type: 'number',
    label: 'Slingshot Scout Range',
    group: 'Rules',
  },
  scoutPebbleSpeed: {
    value: 320,
    type: 'number',
    label: 'Scout Pebble Speed',
    group: 'Physics',
  },
  scoutPebbleDamage: {
    value: 10,
    type: 'number',
    label: 'Scout Pebble Damage',
    group: 'Rules',
  },
  scoutPebbleSize: {
    value: 26,
    type: 'number',
    label: 'Scout Pebble Draw Size',
    group: 'ASSETS',
  },
  heavyEnforcerMaxHealth: {
    value: 160,
    type: 'number',
    label: 'Heavy Enforcer Max Health',
    group: 'Rules',
  },
  heavyEnforcerDamage: {
    value: 22,
    type: 'number',
    label: 'Heavy Enforcer Slam Damage',
    group: 'Rules',
  },
  heavyEnforcerMoveSpeed: {
    value: 92,
    type: 'number',
    label: 'Heavy Enforcer Walk Speed',
    group: 'Rules',
  },
  heavyEnforcerWindUpSec: {
    value: 1.0,
    type: 'number',
    label: 'Heavy Enforcer Wind-Up (s)',
    group: 'Rules',
  },
  heavyEnforcerSlamRadius: {
    value: 175,
    type: 'number',
    label: 'Heavy Enforcer Slam Radius',
    group: 'Rules',
  },
  guardMaxHealth: {
    value: 70,
    type: 'number',
    label: 'Guard Max Health',
    group: 'Rules',
  },
  guardCaptainMaxHealth: {
    value: 105,
    type: 'number',
    label: 'Captain Guard Max Health',
    group: 'Rules',
  },
  guardDamage: {
    value: 12,
    type: 'number',
    label: 'Guard Baton Damage',
    group: 'Rules',
  },
  guardMoveSpeed: {
    value: 145,
    type: 'number',
    label: 'Guard Walk Speed',
    group: 'Rules',
  },
  guardWindUpSec: {
    value: 0.48,
    type: 'number',
    label: 'Guard Wind-Up Time (s)',
    group: 'Rules',
  },
  guardAttackCooldownSec: {
    value: 0.95,
    type: 'number',
    label: 'Guard Attack Cooldown (s)',
    group: 'Rules',
  },
  crateMaxHits: {
    value: 2,
    type: 'number',
    label: 'Crate Hits to Break',
    group: 'Rules',
  },
  coinValue: {
    value: 100,
    type: 'number',
    label: 'Coin Score Value',
    group: 'Rules',
  },
  enemyDefeatScore: {
    value: 250,
    type: 'number',
    label: 'Guard Defeat Score',
    group: 'Rules',
  },
  waveClearBonus: {
    value: 500,
    type: 'number',
    label: 'Wave Clear Bonus',
    group: 'Rules',
  },
  waveClearHeal: {
    value: 10,
    type: 'number',
    label: 'Wave Clear Heal (HP)',
    group: 'Rules',
  },
  coinMagnetRadius: {
    value: 96,
    type: 'number',
    label: 'Coin Magnet Radius',
    group: 'Rules',
  },
  playerInvulnSec: {
    value: 0.85,
    type: 'number',
    label: 'Hurt Invulnerability (s)',
    group: 'Rules',
  },
  dashInvulnSec: {
    value: 0.24,
    type: 'number',
    label: 'Dash Invulnerability (s)',
    group: 'Rules',
  },
  hitStopLightSec: {
    value: 0.055,
    type: 'number',
    label: 'Light Hit-Stop (s)',
    group: 'Rules',
  },
  hitStopHeavySec: {
    value: 0.1,
    type: 'number',
    label: 'Heavy Hit-Stop (s)',
    group: 'Rules',
  },

  // Controls
  touchDeadZone: {
    value: 0.15,
    type: 'number',
    label: 'Touch Dead Zone',
    group: 'CONTROLS',
  },
  touchSteerExpo: {
    value: 1.5,
    type: 'number',
    label: 'Touch Stick Expo',
    group: 'CONTROLS',
  },
  steerRate: {
    value: 14,
    type: 'number',
    label: 'Move Input Ramp Rate',
    group: 'CONTROLS',
  },
  steerReturnRate: {
    value: 20,
    type: 'number',
    label: 'Move Input Return Rate',
    group: 'CONTROLS',
  },
  stickRadiusPx: {
    value: 56,
    type: 'number',
    label: 'Touch Stick Radius (px)',
    group: 'CONTROLS',
  },

  // Audio
  defaultMusicVolume: {
    value: 0.35,
    type: 'number',
    label: 'Default Music Volume',
    group: 'AUDIO',
  },
  defaultSfxVolume: {
    value: 0.65,
    type: 'number',
    label: 'Default SFX Volume',
    group: 'AUDIO',
  },

  // ASSETS (exact ratios and drawing dimensions derived from read_assets_metadata)
  assetBgVillageDamAspectRatio: {
    value: 1.792, // 1376 / 768
    type: 'number',
    label: 'Village Dam BG Aspect Ratio',
    group: 'ASSETS',
  },
  assetBgVillageDamWidth: {
    value: 1280,
    type: 'number',
    label: 'Village Dam BG Width',
    group: 'ASSETS',
  },
  assetBgVillageDamHeight: {
    value: 720,
    type: 'number',
    label: 'Village Dam BG Height',
    group: 'ASSETS',
  },
  assetStreetTileAspectRatio: {
    value: 2.21, // 822 / 372
    type: 'number',
    label: 'Street Tile Aspect Ratio',
    group: 'ASSETS',
  },
  assetStreetTileWidth: {
    value: 305,
    type: 'number',
    label: 'Street Tile Width',
    group: 'ASSETS',
  },
  assetStreetTileHeight: {
    value: 138, // 305 / 2.21 ≈ 138
    type: 'number',
    label: 'Street Tile Height',
    group: 'ASSETS',
  },
  assetPlatformAspectRatio: {
    value: 4.147, // 906 / 220 (content 904x218)
    type: 'number',
    label: 'Platform Aspect Ratio',
    group: 'ASSETS',
  },
  assetPlatformWidth: {
    value: 320,
    type: 'number',
    label: 'Platform Width',
    group: 'ASSETS',
  },
  assetPlatformHeight: {
    value: 77, // 320 / 4.147 ≈ 77.16
    type: 'number',
    label: 'Platform Height',
    group: 'ASSETS',
  },
  assetCanalTileAspectRatio: {
    value: 2.199, // 862 / 392
    type: 'number',
    label: 'Canal Ground Tile Aspect Ratio',
    group: 'ASSETS',
  },
  assetCanalTileWidth: {
    value: 304,
    type: 'number',
    label: 'Canal Ground Tile Width',
    group: 'ASSETS',
  },
  assetCanalTileHeight: {
    value: 138, // 304 / 2.199 ≈ 138.2
    type: 'number',
    label: 'Canal Ground Tile Height',
    group: 'ASSETS',
  },
  assetCanalPlatformAspectRatio: {
    value: 3.041, // 885 / 291
    type: 'number',
    label: 'Canal Platform Aspect Ratio',
    group: 'ASSETS',
  },
  assetCanalPlatformWidth: {
    value: 240,
    type: 'number',
    label: 'Canal Platform Width',
    group: 'ASSETS',
  },
  assetCanalPlatformHeight: {
    value: 79, // 240 / 3.041 ≈ 78.9
    type: 'number',
    label: 'Canal Platform Height',
    group: 'ASSETS',
  },
  assetCampTileAspectRatio: {
    value: 2.071, // 822 / 397
    type: 'number',
    label: 'Camp Ground Tile Aspect Ratio',
    group: 'ASSETS',
  },
  assetCampTileWidth: {
    value: 304,
    type: 'number',
    label: 'Camp Ground Tile Width',
    group: 'ASSETS',
  },
  assetCampTileHeight: {
    value: 147, // 304 / 2.071 ≈ 146.8
    type: 'number',
    label: 'Camp Ground Tile Height',
    group: 'ASSETS',
  },
  assetRopeBridgeAspectRatio: {
    value: 2.38, // 909 / 382
    type: 'number',
    label: 'Rope Bridge Aspect Ratio',
    group: 'ASSETS',
  },
  assetRopeBridgeWidth: {
    value: 286,
    type: 'number',
    label: 'Rope Bridge Width',
    group: 'ASSETS',
  },
  assetRopeBridgeHeight: {
    value: 120, // 286 / 2.38 ≈ 120.2
    type: 'number',
    label: 'Rope Bridge Height',
    group: 'ASSETS',
  },
  assetCampfireSize: {
    value: 96, // contentAspectRatio 1.024 -> 98x96
    type: 'number',
    label: 'Campfire Draw Height',
    group: 'ASSETS',
  },
  assetDamTopTileAspectRatio: {
    value: 4.144, // 862 / 208
    type: 'number',
    label: 'Dam Top Ground Tile Aspect Ratio',
    group: 'ASSETS',
  },
  assetDamTopTileWidth: {
    value: 344,
    type: 'number',
    label: 'Dam Top Ground Tile Width',
    group: 'ASSETS',
  },
  assetDamTopTileHeight: {
    value: 83, // 344 / 4.144 ≈ 83.0
    type: 'number',
    label: 'Dam Top Ground Tile Height',
    group: 'ASSETS',
  },
  assetDamTopPlatformAspectRatio: {
    value: 3.806, // 944 / 248
    type: 'number',
    label: 'Dam Top Platform Aspect Ratio',
    group: 'ASSETS',
  },
  assetDamTopPlatformWidth: {
    value: 266,
    type: 'number',
    label: 'Dam Top Platform Width',
    group: 'ASSETS',
  },
  assetDamTopPlatformHeight: {
    value: 70, // 266 / 3.806 ≈ 69.9
    type: 'number',
    label: 'Dam Top Platform Height',
    group: 'ASSETS',
  },
  assetBandFighterHeight: {
    value: 138,
    type: 'number',
    label: 'Band Fighter Draw Height',
    group: 'ASSETS',
  },
  assetBandFighterBoxWidth: {
    value: 132,
    type: 'number',
    label: 'Band Fighter Draw Box Width',
    group: 'ASSETS',
  },
  taraPortraitAspectRatio: {
    value: 0.849, // 694 / 817
    type: 'number',
    label: 'Tara Portrait Aspect Ratio',
    group: 'ASSETS',
  },
  assetTaraHeight: {
    value: 138,
    type: 'number',
    label: 'Tara Cutscene Draw Height',
    group: 'ASSETS',
  },
  assetBandLeaderHeight: {
    value: 158,
    type: 'number',
    label: 'Band Leader Cutscene Draw Height',
    group: 'ASSETS',
  },
  assetWaterWardenHeight: {
    value: 162,
    type: 'number',
    label: 'Water Warden Cutscene Draw Height',
    group: 'ASSETS',
  },
  bandFighterMaxHealth: {
    value: 76,
    type: 'number',
    label: 'Band Fighter Max Health',
    group: 'Rules',
  },
  bandFighterDamage: {
    value: 14,
    type: 'number',
    label: 'Band Fighter Dash Attack Damage',
    group: 'Rules',
  },
  bandFighterMoveSpeed: {
    value: 215,
    type: 'number',
    label: 'Band Fighter Pace Speed',
    group: 'Rules',
  },
  bandFighterWindUpSec: {
    value: 0.45,
    type: 'number',
    label: 'Band Fighter Wind-Up (s)',
    group: 'Rules',
  },
  bandFighterDashSpeed: {
    value: 640,
    type: 'number',
    label: 'Band Fighter Dash Speed',
    group: 'Physics',
  },
  bandFighterDashDuration: {
    value: 0.24,
    type: 'number',
    label: 'Band Fighter Dash Duration (s)',
    group: 'Rules',
  },
  bandFighterCooldownSec: {
    value: 1.05,
    type: 'number',
    label: 'Band Fighter Attack Cooldown (s)',
    group: 'Rules',
  },
  campfireDamage: {
    value: 12,
    type: 'number',
    label: 'Campfire Burn Damage (Hero)',
    group: 'Rules',
  },
  campfireEnemyDamage: {
    value: 14,
    type: 'number',
    label: 'Campfire Burn Damage (Enemy)',
    group: 'Rules',
  },
  campfireTouchCooldownSec: {
    value: 0.9,
    type: 'number',
    label: 'Campfire Re-Hit Delay (s)',
    group: 'Rules',
  },
  windCycleCalmSec: {
    value: 3.8,
    type: 'number',
    label: 'Wind Gust Calm Phase (s)',
    group: 'Rules',
  },
  windCycleWarnSec: {
    value: 1.5,
    type: 'number',
    label: 'Wind Gust Warning Phase (s)',
    group: 'Rules',
  },
  windCycleActiveSec: {
    value: 2.4,
    type: 'number',
    label: 'Wind Gust Active Phase (s)',
    group: 'Rules',
  },
  windPushSpeedPlayer: {
    value: 162,
    type: 'number',
    label: 'Wind Gust Push Speed (Hero)',
    group: 'Physics',
  },
  windPushSpeedEnemy: {
    value: 68,
    type: 'number',
    label: 'Wind Gust Push Speed (Enemy)',
    group: 'Physics',
  },
  waterGapDamage: {
    value: 15,
    type: 'number',
    label: 'Water Gap Fall Damage',
    group: 'Rules',
  },
  waterGapEnemyDamage: {
    value: 25,
    type: 'number',
    label: 'Water Gap Enemy Damage',
    group: 'Rules',
  },
  waterRespawnInvulnSec: {
    value: 1.2,
    type: 'number',
    label: 'Water Respawn Invulnerability (s)',
    group: 'Rules',
  },
  levelTransitionHeal: {
    value: 25,
    type: 'number',
    label: 'Level Transition Heal (HP)',
    group: 'Rules',
  },
  assetUiCoinAspectRatio: {
    value: 1.0, // 618 / 618
    type: 'number',
    label: 'HUD Coin Icon Aspect Ratio',
    group: 'ASSETS',
  },
  assetUiCoinSize: {
    value: 22,
    type: 'number',
    label: 'HUD Coin Icon Size',
    group: 'ASSETS',
  },
  assetVeerHeight: {
    value: 138,
    type: 'number',
    label: 'Hero Draw Height',
    group: 'ASSETS',
  },
  assetVeerBoxWidth: {
    value: 118,
    type: 'number',
    label: 'Hero Draw Box Width',
    group: 'ASSETS',
  },
  assetGuardHeight: {
    value: 146,
    type: 'number',
    label: 'Guard Draw Height',
    group: 'ASSETS',
  },
  assetGuardBoxWidth: {
    value: 144,
    type: 'number',
    label: 'Guard Draw Box Width',
    group: 'ASSETS',
  },
  assetShieldGuardHeight: {
    value: 148,
    type: 'number',
    label: 'Shield Guard Draw Height',
    group: 'ASSETS',
  },
  assetShieldGuardBoxWidth: {
    value: 120,
    type: 'number',
    label: 'Shield Guard Draw Box Width',
    group: 'ASSETS',
  },
  assetScoutHeight: {
    value: 136,
    type: 'number',
    label: 'Slingshot Scout Draw Height',
    group: 'ASSETS',
  },
  assetScoutBoxWidth: {
    value: 100,
    type: 'number',
    label: 'Slingshot Scout Draw Box Width',
    group: 'ASSETS',
  },
  assetEnforcerHeight: {
    value: 190,
    type: 'number',
    label: 'Heavy Enforcer Draw Height',
    group: 'ASSETS',
  },
  assetEnforcerBoxWidth: {
    value: 205,
    type: 'number',
    label: 'Heavy Enforcer Draw Box Width',
    group: 'ASSETS',
  },
  assetCrateSize: {
    value: 78, // contentAspectRatio 1.031 -> 80x78
    type: 'number',
    label: 'Crate Draw Height',
    group: 'ASSETS',
  },
  assetCoinHeight: {
    value: 42, // contentAspectRatio 0.622 -> 26x42
    type: 'number',
    label: 'Coin Draw Height',
    group: 'ASSETS',
  },

  // Weapons & Projectiles (Step 3)
  wrenchSpeed: {
    value: 620,
    type: 'number',
    label: 'Wrench Throw Speed',
    group: 'Physics',
  },
  wrenchReturnSpeed: {
    value: 690,
    type: 'number',
    label: 'Wrench Return Speed',
    group: 'Physics',
  },
  wrenchMaxRange: {
    value: 460,
    type: 'number',
    label: 'Wrench Max Range',
    group: 'Rules',
  },
  wrenchBaseDamage: {
    value: 18,
    type: 'number',
    label: 'Wrench Base Damage',
    group: 'Rules',
  },
  wrenchCooldown: {
    value: 0.42,
    type: 'number',
    label: 'Wrench Cooldown (s)',
    group: 'Rules',
  },
  wrenchStartAmmo: {
    value: 3,
    type: 'number',
    label: 'Wrench Starter Ammo',
    group: 'Rules',
  },
  wrenchDrawSize: {
    value: 44,
    type: 'number',
    label: 'Wrench Draw Size',
    group: 'ASSETS',
  },
  nailSpeed: {
    value: 920,
    type: 'number',
    label: 'Nail Gun Shot Speed',
    group: 'Physics',
  },
  nailBaseDamage: {
    value: 8,
    type: 'number',
    label: 'Nail Gun Base Damage',
    group: 'Rules',
  },
  nailCooldown: {
    value: 0.16,
    type: 'number',
    label: 'Nail Gun Cooldown (s)',
    group: 'Rules',
  },
  nailDrawWidth: {
    value: 38,
    type: 'number',
    label: 'Nail Draw Width',
    group: 'ASSETS',
  },
  nailDrawHeight: {
    value: 13, // 38 / 2.923
    type: 'number',
    label: 'Nail Draw Height',
    group: 'ASSETS',
  },
  flareSpeed: {
    value: 430,
    type: 'number',
    label: 'Flare Shot Speed',
    group: 'Physics',
  },
  flareBaseDamage: {
    value: 24,
    type: 'number',
    label: 'Flare Splash Damage',
    group: 'Rules',
  },
  flareCooldown: {
    value: 0.65,
    type: 'number',
    label: 'Flare Cooldown (s)',
    group: 'Rules',
  },
  flareSplashRadius: {
    value: 140,
    type: 'number',
    label: 'Flare Splash Radius',
    group: 'Rules',
  },
  flareDrawWidth: {
    value: 46,
    type: 'number',
    label: 'Flare Draw Width',
    group: 'ASSETS',
  },
  flareDrawHeight: {
    value: 17, // 46 / 2.777
    type: 'number',
    label: 'Flare Draw Height',
    group: 'ASSETS',
  },
  iconWrenchAspectRatio: {
    value: 1.0, // 732 / 730
    type: 'number',
    label: 'Wrench Icon Aspect Ratio',
    group: 'ASSETS',
  },
  iconNailGunAspectRatio: {
    value: 1.319, // 680 / 514
    type: 'number',
    label: 'Nail Gun Icon Aspect Ratio',
    group: 'ASSETS',
  },
  iconFlareLauncherAspectRatio: {
    value: 2.019, // 833 / 413
    type: 'number',
    label: 'Flare Launcher Icon Aspect Ratio',
    group: 'ASSETS',
  },
  iconHealthPackAspectRatio: {
    value: 1.093, // 741 / 678
    type: 'number',
    label: 'Health Pack Icon Aspect Ratio',
    group: 'ASSETS',
  },
  assetHealthPackAspectRatio: {
    value: 1.441, // 431 / 299
    type: 'number',
    label: 'Health Pack Sprite Aspect Ratio',
    group: 'ASSETS',
  },
  assetHealthPackHeight: {
    value: 40, // width = Math.round(40 * 1.441) = 58
    type: 'number',
    label: 'Health Pack Draw Height',
    group: 'ASSETS',
  },
  healthPackHealAmount: {
    value: 20,
    type: 'number',
    label: 'Crate Health Pack Heal (HP)',
    group: 'Rules',
  },
  healthPackDropChanceLowHp: {
    value: 0.38,
    type: 'number',
    label: 'Health Pack Drop Chance (<75% HP)',
    group: 'Rules',
  },
  healthPackDropChanceHealthy: {
    value: 0.2,
    type: 'number',
    label: 'Health Pack Drop Chance (>=75% HP)',
    group: 'Rules',
  },

  // Exploration, Climbing, Crumbling Platforms & Timed Hazards
  climbSpeed: {
    value: 240,
    type: 'number',
    label: 'Ladder / Wall Climb Speed',
    group: 'Physics',
  },
  crumbleShakeSec: {
    value: 0.65,
    type: 'number',
    label: 'Crumble Warning Shake (s)',
    group: 'Rules',
  },
  crumbleGoneSec: {
    value: 2.6,
    type: 'number',
    label: 'Crumble Gone Duration (s)',
    group: 'Rules',
  },
  crumbleRespawnSec: {
    value: 0.35,
    type: 'number',
    label: 'Crumble Respawn Fade (s)',
    group: 'Rules',
  },
  timedHazardWarnSec: {
    value: 0.95,
    type: 'number',
    label: 'Timed Hazard Warning (s)',
    group: 'Rules',
  },
  timedHazardActiveSec: {
    value: 1.1,
    type: 'number',
    label: 'Timed Hazard Active (s)',
    group: 'Rules',
  },
  timedHazardCooldownSec: {
    value: 2.4,
    type: 'number',
    label: 'Timed Hazard Cooldown (s)',
    group: 'Rules',
  },
  timedHazardDamage: {
    value: 12,
    type: 'number',
    label: 'Timed Hazard Damage',
    group: 'Rules',
  },
  assetCheckpointAspectRatio: {
    value: 0.415, // 179 / 431
    type: 'number',
    label: 'Checkpoint Post Aspect Ratio',
    group: 'ASSETS',
  },
  assetCheckpointHeight: {
    value: 148,
    type: 'number',
    label: 'Checkpoint Post Draw Height',
    group: 'ASSETS',
  },
  assetLadderAspectRatio: {
    value: 0.383, // 392 / 1024
    type: 'number',
    label: 'Climb Ladder Aspect Ratio',
    group: 'ASSETS',
  },
  assetLadderWidth: {
    value: 54,
    type: 'number',
    label: 'Climb Ladder Draw Width',
    group: 'ASSETS',
  },
  assetCrumblingAspectRatio: {
    value: 2.69, // 807 / 300
    type: 'number',
    label: 'Crumbling Platform Aspect Ratio',
    group: 'ASSETS',
  },
  assetCrumblingWidth: {
    value: 162,
    type: 'number',
    label: 'Crumbling Platform Draw Width',
    group: 'ASSETS',
  },
  assetSecretRelicAspectRatio: {
    value: 1.017, // 430 / 423
    type: 'number',
    label: 'Secret Relic Aspect Ratio',
    group: 'ASSETS',
  },
  assetSecretRelicSize: {
    value: 58,
    type: 'number',
    label: 'Secret Relic Draw Height',
    group: 'ASSETS',
  },

  // Level 5: Control Room & Double Boss Finale assets + balance
  assetControlRoomTileAspectRatio: {
    value: 2.74, // 822 / 300
    type: 'number',
    label: 'Control Room Tile Aspect Ratio',
    group: 'ASSETS',
  },
  assetControlRoomTileWidth: {
    value: 328,
    type: 'number',
    label: 'Control Room Tile Width',
    group: 'ASSETS',
  },
  assetControlRoomTileHeight: {
    value: 120, // 328 / 2.74 ≈ 119.7
    type: 'number',
    label: 'Control Room Tile Height',
    group: 'ASSETS',
  },
  assetControlRoomPlatformAspectRatio: {
    value: 4.202, // 874 / 208
    type: 'number',
    label: 'Control Room Platform Aspect Ratio',
    group: 'ASSETS',
  },
  assetControlRoomPlatformWidth: {
    value: 268,
    type: 'number',
    label: 'Control Room Platform Width',
    group: 'ASSETS',
  },
  assetControlRoomPlatformHeight: {
    value: 64, // 268 / 4.202 ≈ 63.8
    type: 'number',
    label: 'Control Room Platform Height',
    group: 'ASSETS',
  },
  assetWardenMechHeight: {
    value: 224, // ~1.62x Veer height
    type: 'number',
    label: 'Water Warden Mech Draw Height',
    group: 'ASSETS',
  },
  assetWardenMechBoxWidth: {
    value: 274,
    type: 'number',
    label: 'Water Warden Mech Draw Box Width',
    group: 'ASSETS',
  },
  assetBossBandLeaderHeight: {
    value: 162, // ~1.17x Veer height
    type: 'number',
    label: 'Boss Band Leader Draw Height',
    group: 'ASSETS',
  },
  assetBossBandLeaderBoxWidth: {
    value: 152,
    type: 'number',
    label: 'Boss Band Leader Draw Box Width',
    group: 'ASSETS',
  },
  assetWaterWaveAspectRatio: {
    value: 1.631, // 393 / 241
    type: 'number',
    label: 'Water Wave Aspect Ratio',
    group: 'ASSETS',
  },
  assetWaterWaveHeight: {
    value: 82,
    type: 'number',
    label: 'Water Wave Draw Height',
    group: 'ASSETS',
  },
  assetFallingPipeAspectRatio: {
    value: 2.35, // 430 / 183
    type: 'number',
    label: 'Falling Pipe Aspect Ratio',
    group: 'ASSETS',
  },
  assetFallingPipeWidth: {
    value: 96,
    type: 'number',
    label: 'Falling Pipe Draw Width',
    group: 'ASSETS',
  },
  assetSmokeBombAspectRatio: {
    value: 0.71, // 306 / 431
    type: 'number',
    label: 'Smoke Bomb Aspect Ratio',
    group: 'ASSETS',
  },
  assetSmokeBombHeight: {
    value: 46,
    type: 'number',
    label: 'Smoke Bomb Draw Height',
    group: 'ASSETS',
  },
  bossWardenMaxHp: {
    value: 440,
    type: 'number',
    label: 'Boss 1 Water Warden HP',
    group: 'Rules',
  },
  bossWardenSlamDamage: {
    value: 18,
    type: 'number',
    label: 'Boss 1 Piston Slam Damage',
    group: 'Rules',
  },
  bossWardenWaveDamage: {
    value: 14,
    type: 'number',
    label: 'Boss 1 Water Wave Damage',
    group: 'Rules',
  },
  bossWardenPipeDamage: {
    value: 14,
    type: 'number',
    label: 'Boss 1 Falling Pipe Damage',
    group: 'Rules',
  },
  bossBandLeaderMaxHp: {
    value: 380,
    type: 'number',
    label: 'Boss 2 Band Leader HP',
    group: 'Rules',
  },
  bossBandLeaderDashDamage: {
    value: 15,
    type: 'number',
    label: 'Boss 2 Dash Strike Damage',
    group: 'Rules',
  },
  bossBandLeaderSmokeDamage: {
    value: 9,
    type: 'number',
    label: 'Boss 2 Smoke Cloud Damage',
    group: 'Rules',
  },
};

// Merge customized config values if present (injected by Playground)
const {playgroundConfig} = globalThis as {
  playgroundConfig?: Record<string, unknown>;
};
if (playgroundConfig) {
  for (const [key, value] of Object.entries(playgroundConfig)) {
    if (key in CONFIG) {
      Object.assign(CONFIG[key as keyof typeof CONFIG], {value});
    }
  }
}

/**
 * Type helper for reading values in game code
 */
export type ConfigKey = keyof typeof CONFIG;

/**
 * Gets a configuration value by key.
 * @param key The configuration key.
 * @return The configuration value.
 */
export function getConfig<K extends ConfigKey>(
  key: K,
): (typeof CONFIG)[K]['value'] {
  return CONFIG[key].value;
}

export const PRESETS = {};

export const HIGH_SCORE_STORAGE_KEY = 'dam_breakers_veer_high_score_v1';
export const UNLOCKED_LEVEL_STORAGE_KEY = 'dam_breakers_unlocked_level';
export const CLEARED_LEVELS_STORAGE_KEY = 'dam_breakers_cleared_levels';
export const L2_ENTRY_LOADOUT_STORAGE_KEY = 'dam_breakers_l2_entry_loadout';
export const LEVEL_ENTRY_LOADOUTS_STORAGE_KEY =
  'dam_breakers_level_entry_loadouts';
export const SECRET_RELICS_STORAGE_KEY = 'dam_breakers_secret_relics';
export const ENDINGS_SEEN_STORAGE_KEY = 'dam_breakers_endings_seen';
export const BACKGROUND_MUSIC_URL = 'assets/audio/bgm_sunset_brawl.mp3';
export const BGM_CANAL_TUNNELS_URL = 'assets/audio/bgm_canal_tunnels.mp3';
export const BGM_DRY_WELL_CAMP_URL = 'assets/audio/bgm_dry_well_camp.mp3';
export const BGM_DAM_TOP_URL = 'assets/audio/bgm_dam_top.mp3';
export const BGM_CONTROL_ROOM_URL = 'assets/audio/bgm_control_room.mp3';
