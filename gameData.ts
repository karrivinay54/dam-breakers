// tslint:disable
/* eslint-disable */
import {SpriteActionConfig, SpriteAnimationState} from './SpriteRenderer';
import {
  BACKGROUND_MUSIC_URL,
  BGM_CANAL_TUNNELS_URL,
  BGM_CONTROL_ROOM_URL,
  BGM_DAM_TOP_URL,
  BGM_DRY_WELL_CAMP_URL,
  getConfig,
} from './constants';

export const ASSETS_MANIFEST: Record<string, string> = {
  bg_village_dam: 'assets/images/bg_village_dam.png',
  street_ground_tile: 'assets/images/street_ground_tile.png',
  village_platform: 'assets/images/village_platform.png',
  bg_canal_tunnels: 'assets/images/bg_canal_tunnels.png',
  canal_ground_tile: 'assets/images/canal_ground_tile.png',
  canal_platform: 'assets/images/canal_platform.png',
  bg_dry_well_camp: 'assets/images/bg_dry_well_camp.png',
  camp_ground_tile: 'assets/images/camp_ground_tile.png',
  rope_bridge_platform: 'assets/images/rope_bridge_platform.png',
  camp_fire_hazard_idle: 'assets/images/camp_fire_hazard_idle.png',
  camp_fire_hazard_other: 'assets/images/camp_fire_hazard_other.png',
  bg_dam_top: 'assets/images/bg_dam_top.png',
  dam_top_ground_tile: 'assets/images/dam_top_ground_tile.png',
  dam_top_platform: 'assets/images/dam_top_platform.png',
  cutscene_l1_intro: 'assets/images/cutscene_l1_intro.png',
  cutscene_l1_outro: 'assets/images/cutscene_l1_outro.png',
  cutscene_l2_intro: 'assets/images/cutscene_l2_intro.png',
  cutscene_l2_outro: 'assets/images/cutscene_l2_outro.png',
  cutscene_l3_intro: 'assets/images/cutscene_l3_intro.png',
  cutscene_l3_outro: 'assets/images/cutscene_l3_outro.png',
  cutscene_l4_intro: 'assets/images/cutscene_l4_intro.png',
  cutscene_l4_outro: 'assets/images/cutscene_l4_outro.png',
  ui_coin_icon: 'assets/images/ui_coin_icon.png',

  wooden_crate_idle: 'assets/images/wooden_crate_idle.png',
  wooden_crate_other: 'assets/images/wooden_crate_other.png',
  gold_coin_idle: 'assets/images/gold_coin_idle.png',
  gold_coin_other: 'assets/images/gold_coin_other.png',

  veer_hero_idle: 'assets/images/veer_hero_idle.png',
  veer_hero_run: 'assets/images/veer_hero_run.png',
  veer_hero_jump: 'assets/images/veer_hero_jump.png',
  veer_hero_dash: 'assets/images/veer_hero_dash.png',
  veer_hero_attack: 'assets/images/veer_hero_attack.png',
  veer_hero_combo_hook: 'assets/images/veer_hero_combo_hook.png',
  veer_hero_kick: 'assets/images/veer_hero_kick.png',
  veer_hero_air_kick: 'assets/images/veer_hero_air_kick.png',
  veer_hero_hurt: 'assets/images/veer_hero_hurt.png',
  veer_hero_death: 'assets/images/veer_hero_death.png',

  dam_guard_idle: 'assets/images/dam_guard_idle.png',
  dam_guard_walk: 'assets/images/dam_guard_walk.png',
  dam_guard_wind_up: 'assets/images/dam_guard_wind_up.png',
  dam_guard_attack: 'assets/images/dam_guard_attack.png',
  dam_guard_hurt: 'assets/images/dam_guard_hurt.png',
  dam_guard_death: 'assets/images/dam_guard_death.png',

  shield_guard_idle: 'assets/images/shield_guard_idle.png',
  shield_guard_walk: 'assets/images/shield_guard_walk.png',
  shield_guard_wind_up: 'assets/images/shield_guard_wind_up.png',
  shield_guard_attack: 'assets/images/shield_guard_attack.png',
  shield_guard_hurt: 'assets/images/shield_guard_hurt.png',
  shield_guard_death: 'assets/images/shield_guard_death.png',

  slingshot_scout_idle: 'assets/images/slingshot_scout_idle.png',
  slingshot_scout_walk: 'assets/images/slingshot_scout_walk.png',
  slingshot_scout_wind_up: 'assets/images/slingshot_scout_wind_up.png',
  slingshot_scout_shoot: 'assets/images/slingshot_scout_shoot.png',
  slingshot_scout_hurt: 'assets/images/slingshot_scout_hurt.png',
  slingshot_scout_death: 'assets/images/slingshot_scout_death.png',

  heavy_enforcer_idle: 'assets/images/heavy_enforcer_idle.png',
  heavy_enforcer_walk: 'assets/images/heavy_enforcer_walk.png',
  heavy_enforcer_wind_up: 'assets/images/heavy_enforcer_wind_up.png',
  heavy_enforcer_slam: 'assets/images/heavy_enforcer_slam.png',
  heavy_enforcer_hurt: 'assets/images/heavy_enforcer_hurt.png',
  heavy_enforcer_death: 'assets/images/heavy_enforcer_death.png',

  band_fighter_idle: 'assets/images/band_fighter_idle.png',
  band_fighter_walk: 'assets/images/band_fighter_walk.png',
  band_fighter_wind_up: 'assets/images/band_fighter_wind_up.png',
  band_fighter_dash: 'assets/images/band_fighter_dash.png',
  band_fighter_attack: 'assets/images/band_fighter_attack.png',
  band_fighter_hurt: 'assets/images/band_fighter_hurt.png',
  band_fighter_death: 'assets/images/band_fighter_death.png',

  scout_pebble_idle: 'assets/images/scout_pebble_idle.png',
  scout_pebble_other: 'assets/images/scout_pebble_other.png',

  wrench_projectile_idle: 'assets/images/wrench_projectile_idle.png',
  wrench_projectile_other: 'assets/images/wrench_projectile_other.png',
  nail_projectile_idle: 'assets/images/nail_projectile_idle.png',
  nail_projectile_other: 'assets/images/nail_projectile_other.png',
  flare_projectile_idle: 'assets/images/flare_projectile_idle.png',
  flare_projectile_other: 'assets/images/flare_projectile_other.png',

  icon_wrench: 'assets/images/icon_wrench.png',
  icon_nail_gun: 'assets/images/icon_nail_gun.png',
  icon_flare_launcher: 'assets/images/icon_flare_launcher.png',
  icon_health_pack: 'assets/images/icon_health_pack.png',
  health_pack_idle: 'assets/images/health_pack_idle.png',
  health_pack_other: 'assets/images/health_pack_other.png',

  tara_portrait: 'assets/images/tara_portrait.png',
  tara_npc_idle: 'assets/images/tara_npc_idle.png',
  tara_npc_walk: 'assets/images/tara_npc_walk.png',
  tara_npc_gesture: 'assets/images/tara_npc_gesture.png',
  tara_npc_surprised: 'assets/images/tara_npc_surprised.png',

  band_leader_idle: 'assets/images/band_leader_idle.png',
  band_leader_walk: 'assets/images/band_leader_walk.png',
  band_leader_gesture: 'assets/images/band_leader_gesture.png',

  water_warden_idle: 'assets/images/water_warden_idle.png',
  water_warden_walk: 'assets/images/water_warden_walk.png',

  checkpoint_post_idle: 'assets/images/checkpoint_post_idle.png',
  checkpoint_post_other: 'assets/images/checkpoint_post_other.png',
  climb_ladder: 'assets/images/climb_ladder.png',
  crumbling_platform: 'assets/images/crumbling_platform.png',
  secret_relic_idle: 'assets/images/secret_relic_idle.png',
  secret_relic_other: 'assets/images/secret_relic_other.png',

  // Level 5: Control Room Finale & Endings
  bg_control_room: 'assets/images/bg_control_room.png',
  control_room_ground_tile: 'assets/images/control_room_ground_tile.png',
  control_room_platform: 'assets/images/control_room_platform.png',
  ending_council: 'assets/images/ending_council.png',
  ending_flood: 'assets/images/ending_flood.png',

  boss_warden_mech_idle: 'assets/images/boss_warden_mech_idle.png',
  boss_warden_mech_walk: 'assets/images/boss_warden_mech_walk.png',
  boss_warden_mech_wind_up: 'assets/images/boss_warden_mech_wind_up.png',
  boss_warden_mech_slam: 'assets/images/boss_warden_mech_slam.png',
  boss_warden_mech_wave_attack: 'assets/images/boss_warden_mech_wave_attack.png',
  boss_warden_mech_exposed: 'assets/images/boss_warden_mech_exposed.png',
  boss_warden_mech_hurt: 'assets/images/boss_warden_mech_hurt.png',
  boss_warden_mech_death: 'assets/images/boss_warden_mech_death.png',

  boss_band_leader_idle: 'assets/images/boss_band_leader_idle.png',
  boss_band_leader_run: 'assets/images/boss_band_leader_run.png',
  boss_band_leader_wind_up: 'assets/images/boss_band_leader_wind_up.png',
  boss_band_leader_dash: 'assets/images/boss_band_leader_dash.png',
  boss_band_leader_attack: 'assets/images/boss_band_leader_attack.png',
  boss_band_leader_throw: 'assets/images/boss_band_leader_throw.png',
  boss_band_leader_hurt: 'assets/images/boss_band_leader_hurt.png',
  boss_band_leader_death: 'assets/images/boss_band_leader_death.png',

  water_wave_hazard_idle: 'assets/images/water_wave_hazard_idle.png',
  water_wave_hazard_other: 'assets/images/water_wave_hazard_other.png',
  falling_pipe_hazard_idle: 'assets/images/falling_pipe_hazard_idle.png',
  falling_pipe_hazard_other: 'assets/images/falling_pipe_hazard_other.png',
  smoke_bomb_projectile_idle: 'assets/images/smoke_bomb_projectile_idle.png',
  smoke_bomb_projectile_other: 'assets/images/smoke_bomb_projectile_other.png',
};

export const VEER_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.veer_hero_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 143, y: 40, width: 211, height: 427},
    anchor: 'grounded',
  },
  run: {
    imageUrl: ASSETS_MANIFEST.veer_hero_run,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: true,
    contentBox: {x: 131, y: 64, width: 245, height: 408},
    anchor: 'grounded',
  },
  jump: {
    imageUrl: ASSETS_MANIFEST.veer_hero_jump,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 141, y: 61, width: 241, height: 411},
    anchor: 'grounded',
  },
  dash: {
    imageUrl: ASSETS_MANIFEST.veer_hero_dash,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 26,
    loop: true,
    contentBox: {x: 58, y: 56, width: 327, height: 416},
    anchor: 'grounded',
  },
  attack: {
    imageUrl: ASSETS_MANIFEST.veer_hero_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 42,
    loop: false,
    contentBox: {x: 104, y: 51, width: 324, height: 421},
    anchor: 'grounded',
  },
  combo_hook: {
    imageUrl: ASSETS_MANIFEST.veer_hero_combo_hook,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 38,
    loop: false,
    contentBox: {x: 124, y: 56, width: 289, height: 416},
    anchor: 'grounded',
  },
  kick: {
    imageUrl: ASSETS_MANIFEST.veer_hero_kick,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 36,
    loop: false,
    contentBox: {x: 129, y: 71, width: 330, height: 401},
    anchor: 'grounded',
  },
  air_kick: {
    imageUrl: ASSETS_MANIFEST.veer_hero_air_kick,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 28,
    loop: false,
    contentBox: {x: 112, y: 75, width: 315, height: 397},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.veer_hero_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 120, y: 46, width: 269, height: 426},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.veer_hero_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: false,
    contentBox: {x: 120, y: 42, width: 304, height: 430},
    anchor: 'grounded',
  },
};

export const GUARD_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.dam_guard_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 122, y: 40, width: 323, height: 421},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.dam_guard_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 16,
    loop: true,
    contentBox: {x: 121, y: 42, width: 322, height: 430},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.dam_guard_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 24,
    loop: false,
    contentBox: {x: 102, y: 43, width: 352, height: 429},
    anchor: 'grounded',
  },
  attack: {
    imageUrl: ASSETS_MANIFEST.dam_guard_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 30,
    loop: false,
    contentBox: {x: 69, y: 41, width: 403, height: 424},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.dam_guard_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 24,
    loop: false,
    contentBox: {x: 104, y: 40, width: 337, height: 418},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.dam_guard_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 74, y: 40, width: 392, height: 397},
    anchor: 'grounded',
  },
};

export const CRATE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.wooden_crate_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 42, y: 52, width: 430, height: 417},
    anchor: 'grounded',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.wooden_crate_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 42, y: 52, width: 430, height: 417},
    anchor: 'grounded',
  },
};

export const SHIELD_GUARD_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.shield_guard_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 135, y: 38, width: 239, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.shield_guard_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 125, y: 38, width: 249, height: 432},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.shield_guard_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 124, y: 38, width: 262, height: 432},
    anchor: 'grounded',
  },
  attack: {
    imageUrl: ASSETS_MANIFEST.shield_guard_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 28,
    loop: false,
    contentBox: {x: 99, y: 38, width: 327, height: 431},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.shield_guard_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: false,
    contentBox: {x: 99, y: 38, width: 349, height: 431},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.shield_guard_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 16,
    loop: false,
    contentBox: {x: 117, y: 38, width: 304, height: 431},
    anchor: 'grounded',
  },
};

export const SCOUT_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 183, y: 65, width: 154, height: 407},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 16,
    loop: true,
    contentBox: {x: 160, y: 66, width: 200, height: 406},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 131, y: 84, width: 275, height: 388},
    anchor: 'grounded',
  },
  shoot: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_shoot,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 26,
    loop: false,
    contentBox: {x: 145, y: 83, width: 263, height: 389},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 131, y: 78, width: 267, height: 394},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.slingshot_scout_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 115, y: 73, width: 291, height: 399},
    anchor: 'grounded',
  },
};

export const ENFORCER_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 103, y: 38, width: 336, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 102, y: 38, width: 339, height: 432},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 16,
    loop: false,
    contentBox: {x: 60, y: 86, width: 412, height: 383},
    anchor: 'grounded',
  },
  slam: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_slam,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 85, y: 38, width: 333, height: 432},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 84, y: 38, width: 363, height: 431},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.heavy_enforcer_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: false,
    contentBox: {x: 63, y: 38, width: 407, height: 431},
    anchor: 'grounded',
  },
};

export const BAND_FIGHTER_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.band_fighter_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 110, y: 38, width: 248, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.band_fighter_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: true,
    contentBox: {x: 95, y: 38, width: 289, height: 432},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.band_fighter_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 24,
    loop: false,
    contentBox: {x: 40, y: 52, width: 396, height: 417},
    anchor: 'grounded',
  },
  dash: {
    imageUrl: ASSETS_MANIFEST.band_fighter_dash,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 26,
    loop: true,
    contentBox: {x: 48, y: 38, width: 373, height: 432},
    anchor: 'grounded',
  },
  attack: {
    imageUrl: ASSETS_MANIFEST.band_fighter_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 34,
    loop: false,
    contentBox: {x: 65, y: 38, width: 388, height: 431},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.band_fighter_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 68, y: 38, width: 334, height: 432},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.band_fighter_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 48, y: 38, width: 362, height: 432},
    anchor: 'grounded',
  },
};

export const CAMPFIRE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.camp_fire_hazard_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 85, y: 40, width: 343, height: 335},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.camp_fire_hazard_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 85, y: 40, width: 343, height: 335},
    anchor: 'center',
  },
};

export const PEBBLE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.scout_pebble_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 50, y: 38, width: 414, height: 431},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.scout_pebble_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: true,
    contentBox: {x: 50, y: 38, width: 414, height: 431},
    anchor: 'center',
  },
};

export const COIN_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.gold_coin_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 122, y: 41, width: 268, height: 431},
    anchor: 'grounded',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.gold_coin_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: true,
    contentBox: {x: 122, y: 41, width: 268, height: 431},
    anchor: 'grounded',
  },
};

export const WRENCH_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.wrench_projectile_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: true,
    contentBox: {x: 54, y: 53, width: 411, height: 419},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.wrench_projectile_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: true,
    contentBox: {x: 54, y: 53, width: 411, height: 419},
    anchor: 'center',
  },
};

export const NAIL_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.nail_projectile_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: true,
    contentBox: {x: 54, y: 185, width: 418, height: 143},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.nail_projectile_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: true,
    contentBox: {x: 54, y: 185, width: 418, height: 143},
    anchor: 'center',
  },
};

export const FLARE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.flare_projectile_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: true,
    contentBox: {x: 40, y: 186, width: 386, height: 139},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.flare_projectile_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: true,
    contentBox: {x: 40, y: 186, width: 386, height: 139},
    anchor: 'center',
  },
};

export const HEALTH_PACK_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.health_pack_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 41, y: 103, width: 431, height: 299},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.health_pack_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 41, y: 103, width: 431, height: 299},
    anchor: 'center',
  },
};

export const TARA_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.tara_npc_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 189, y: 38, width: 140, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.tara_npc_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 173, y: 38, width: 179, height: 432},
    anchor: 'grounded',
  },
  gesture: {
    imageUrl: ASSETS_MANIFEST.tara_npc_gesture,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 174, y: 38, width: 187, height: 431},
    anchor: 'grounded',
  },
  surprised: {
    imageUrl: ASSETS_MANIFEST.tara_npc_surprised,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 146, y: 38, width: 224, height: 431},
    anchor: 'grounded',
  },
};

export const BAND_LEADER_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.band_leader_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 139, y: 38, width: 218, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.band_leader_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 11,
    loop: true,
    contentBox: {x: 140, y: 38, width: 232, height: 432},
    anchor: 'grounded',
  },
  gesture: {
    imageUrl: ASSETS_MANIFEST.band_leader_gesture,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 101, y: 38, width: 321, height: 431},
    anchor: 'grounded',
  },
};

export const WATER_WARDEN_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.water_warden_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 184, y: 38, width: 146, height: 431},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.water_warden_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 11,
    loop: true,
    contentBox: {x: 167, y: 38, width: 184, height: 432},
    anchor: 'grounded',
  },
};

export const CHECKPOINT_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.checkpoint_post_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 169, y: 38, width: 179, height: 431},
    anchor: 'grounded',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.checkpoint_post_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 169, y: 38, width: 179, height: 431},
    anchor: 'grounded',
  },
};

export const SECRET_RELIC_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.secret_relic_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 42, y: 45, width: 430, height: 423},
    anchor: 'grounded',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.secret_relic_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 42, y: 45, width: 430, height: 423},
    anchor: 'grounded',
  },
};

export const WARDEN_MECH_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 8,
    loop: true,
    contentBox: {x: 78, y: 51, width: 394, height: 393},
    anchor: 'grounded',
  },
  walk: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_walk,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 81, y: 81, width: 391, height: 353},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: false,
    contentBox: {x: 80, y: 104, width: 392, height: 318},
    anchor: 'grounded',
  },
  slam: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_slam,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 122, y: 102, width: 350, height: 289},
    anchor: 'grounded',
  },
  wave_attack: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_wave_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: false,
    contentBox: {x: 56, y: 81, width: 416, height: 349},
    anchor: 'grounded',
  },
  exposed: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_exposed,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 83, y: 52, width: 389, height: 388},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 79, y: 45, width: 393, height: 405},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.boss_warden_mech_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: false,
    contentBox: {x: 96, y: 100, width: 376, height: 317},
    anchor: 'grounded',
  },
};

export const BOSS_BAND_LEADER_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 132, y: 40, width: 231, height: 420},
    anchor: 'grounded',
  },
  run: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_run,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: true,
    contentBox: {x: 94, y: 46, width: 308, height: 426},
    anchor: 'grounded',
  },
  wind_up: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_wind_up,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: false,
    contentBox: {x: 62, y: 46, width: 377, height: 426},
    anchor: 'grounded',
  },
  dash: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_dash,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 24,
    loop: true,
    contentBox: {x: 69, y: 61, width: 354, height: 411},
    anchor: 'grounded',
  },
  attack: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_attack,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 30,
    loop: false,
    contentBox: {x: 81, y: 40, width: 344, height: 431},
    anchor: 'grounded',
  },
  throw: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_throw,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 22,
    loop: false,
    contentBox: {x: 71, y: 47, width: 389, height: 425},
    anchor: 'grounded',
  },
  hurt: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_hurt,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 20,
    loop: false,
    contentBox: {x: 67, y: 52, width: 361, height: 420},
    anchor: 'grounded',
  },
  death: {
    imageUrl: ASSETS_MANIFEST.boss_band_leader_death,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: false,
    contentBox: {x: 63, y: 40, width: 372, height: 418},
    anchor: 'grounded',
  },
};

export const WATER_WAVE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.water_wave_hazard_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 12,
    loop: true,
    contentBox: {x: 79, y: 228, width: 393, height: 241},
    anchor: 'grounded',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.water_wave_hazard_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 18,
    loop: true,
    contentBox: {x: 79, y: 228, width: 393, height: 241},
    anchor: 'grounded',
  },
};

export const FALLING_PIPE_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.falling_pipe_hazard_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 42, y: 286, width: 430, height: 183},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.falling_pipe_hazard_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 14,
    loop: true,
    contentBox: {x: 42, y: 286, width: 430, height: 183},
    anchor: 'center',
  },
};

export const SMOKE_BOMB_SPRITE_CONFIGS: Record<string, SpriteActionConfig> = {
  idle: {
    imageUrl: ASSETS_MANIFEST.smoke_bomb_projectile_idle,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 10,
    loop: true,
    contentBox: {x: 99, y: 38, width: 306, height: 431},
    anchor: 'center',
  },
  other: {
    imageUrl: ASSETS_MANIFEST.smoke_bomb_projectile_other,
    totalFrames: 16,
    frameWidth: 512,
    frameHeight: 512,
    fps: 16,
    loop: true,
    contentBox: {x: 99, y: 38, width: 306, height: 431},
    anchor: 'center',
  },
};

// --- Permanent Secret Relics (one-time per level, persisted in localStorage) ---
export type RelicId =
  | 'relic_l1_sunset'
  | 'relic_l2_canal'
  | 'relic_l3_camp'
  | 'relic_l4_dam';

export const ALL_RELIC_IDS: RelicId[] = [
  'relic_l1_sunset',
  'relic_l2_canal',
  'relic_l3_camp',
  'relic_l4_dam',
];

export const RELIC_META: Record<
  RelicId,
  {id: RelicId; name: string; bonusLabel: string; shortBonus: string}
> = {
  relic_l1_sunset: {
    id: 'relic_l1_sunset',
    name: 'Sunset Core',
    bonusLabel: '+15 MAX HP',
    shortBonus: '+15 HP',
  },
  relic_l2_canal: {
    id: 'relic_l2_canal',
    name: 'Canal Gear',
    bonusLabel: '+10% PUNCH DMG',
    shortBonus: '+10% Punch',
  },
  relic_l3_camp: {
    id: 'relic_l3_camp',
    name: 'Ember Cog',
    bonusLabel: '+15% WEAPON DMG',
    shortBonus: '+15% Weapon',
  },
  relic_l4_dam: {
    id: 'relic_l4_dam',
    name: 'Crest Dynamo',
    bonusLabel: '-15% CHARGE TIME',
    shortBonus: '-15% Charge',
  },
};

// --- Weapons, Upgrades & Shop Definitions ---
export type WeaponId = 'wrench' | 'nailGun' | 'flare';
export const WEAPON_ORDER: WeaponId[] = ['wrench', 'nailGun', 'flare'];

export interface WeaponMeta {
  id: WeaponId;
  name: string;
  shortLabel: string;
  shopItemName: string;
  iconKey: 'icon_wrench' | 'icon_nail_gun' | 'icon_flare_launcher';
  iconAspect: number;
  pickupAmount: number;
  ammoCaps: [number, number, number, number];
  accentColor: string;
  bundlePrice: number;
  bundleLabel: string;
}

export const WEAPON_META: Record<WeaponId, WeaponMeta> = {
  wrench: {
    id: 'wrench',
    name: 'Wrench',
    shortLabel: 'WRN',
    shopItemName: 'Wrench Ammo',
    iconKey: 'icon_wrench',
    iconAspect: 1.0,
    pickupAmount: 3,
    ammoCaps: [5, 6, 8, 10],
    accentColor: '#14b8a6',
    bundlePrice: 15,
    bundleLabel: '+3 Wrenches',
  },
  nailGun: {
    id: 'nailGun',
    name: 'Nail Gun',
    shortLabel: 'NAIL',
    shopItemName: 'Nail Gun Ammo',
    iconKey: 'icon_nail_gun',
    iconAspect: 1.319,
    pickupAmount: 10,
    ammoCaps: [18, 24, 32, 40],
    accentColor: '#f59e0b',
    bundlePrice: 18,
    bundleLabel: '+10 Nails',
  },
  flare: {
    id: 'flare',
    name: 'Flare',
    shortLabel: 'FLR',
    shopItemName: 'Flare Ammo',
    iconKey: 'icon_flare_launcher',
    iconAspect: 2.019,
    pickupAmount: 2,
    ammoCaps: [4, 5, 7, 9],
    accentColor: '#ef4444',
    bundlePrice: 22,
    bundleLabel: '+2 Flares',
  },
};

export type UpgradeId = 'punchDmg' | 'maxHp' | 'chargeSpeed' | 'weaponPower';
export type UpgradesState = Record<UpgradeId, number>;
export type AmmoState = Record<WeaponId, number>;

export interface UpgradeDef {
  id: UpgradeId;
  title: string;
  prices: [number, number, number];
  effectsText: [string, string, string, string];
  shortDesc: string;
}

export const UPGRADE_DEFS: UpgradeDef[] = [
  {
    id: 'punchDmg',
    title: 'Punch Damage',
    prices: [25, 50, 85],
    effectsText: ['Base', '+20%', '+40%', '+65%'],
    shortDesc: 'Boosts all melee strikes & kicks',
  },
  {
    id: 'maxHp',
    title: 'Maximum Health',
    prices: [30, 55, 90],
    effectsText: ['100 HP', '125 HP', '150 HP', '180 HP'],
    shortDesc: 'Raises max HP & heals added delta',
  },
  {
    id: 'chargeSpeed',
    title: 'Charge Speed',
    prices: [25, 45, 80],
    effectsText: ['0.60s', '0.48s', '0.36s', '0.25s'],
    shortDesc: 'Faster Power Attack hold time',
  },
  {
    id: 'weaponPower',
    title: 'Weapon Power',
    prices: [30, 60, 100],
    effectsText: ['Base Cap', '+25% Dmg', '+50% Dmg', '+80% Dmg'],
    shortDesc: 'Stronger weapons + higher ammo cap',
  },
];

export const HEALTH_REPAIR_COST = 20;
export const HEALTH_REPAIR_AMOUNT = 40;

export function createDefaultUpgrades(): UpgradesState {
  return {punchDmg: 0, maxHp: 0, chargeSpeed: 0, weaponPower: 0};
}

export function createDefaultAmmo(): AmmoState {
  return {wrench: getConfig('wrenchStartAmmo'), nailGun: 0, flare: 0};
}

export function getPunchDamageMultiplier(
  level: number,
  claimedRelics: string[] = [],
): number {
  const table = [1.0, 1.2, 1.4, 1.65];
  const base = table[Math.max(0, Math.min(3, Math.floor(level)))];
  return claimedRelics.includes('relic_l2_canal') ? base * 1.1 : base;
}

export function getMaxHpForLevel(
  level: number,
  claimedRelics: string[] = [],
): number {
  const base = getConfig('playerMaxHealth');
  const deltas = [0, 25, 50, 80];
  const relicBonus = claimedRelics.includes('relic_l1_sunset') ? 15 : 0;
  return base + deltas[Math.max(0, Math.min(3, Math.floor(level)))] + relicBonus;
}

export function getChargeTimeForLevel(
  level: number,
  claimedRelics: string[] = [],
): number {
  const base = getConfig('playerChargeTimeSec');
  const table = [base, 0.48, 0.36, 0.25];
  const raw =
    level <= 0 ? base : table[Math.max(0, Math.min(3, Math.floor(level)))];
  return claimedRelics.includes('relic_l4_dam')
    ? Number((raw * 0.85).toFixed(2))
    : raw;
}

export function getWeaponDamageMultiplier(
  level: number,
  claimedRelics: string[] = [],
): number {
  const table = [1.0, 1.25, 1.5, 1.8];
  const base = table[Math.max(0, Math.min(3, Math.floor(level)))];
  return claimedRelics.includes('relic_l3_camp') ? base * 1.15 : base;
}

export function getWeaponMaxAmmo(weapon: WeaponId, level: number): number {
  const idx = Math.max(0, Math.min(3, Math.floor(level)));
  return WEAPON_META[weapon].ammoCaps[idx];
}

export interface PlatformDef {
  id: string;
  x: number;
  y: number; // Top walkable surface Y
  width: number;
  height: number;
  spriteKey?:
    | 'village_platform'
    | 'canal_platform'
    | 'rope_bridge_platform'
    | 'dam_top_platform'
    | 'control_room_platform';
  isRopeBridge?: boolean;
  showPillars?: boolean;
  bounceOffset?: number;
  bounceVel?: number;
  baseX: number;
  baseY: number;
  moveAmpX?: number;
  moveAmpY?: number;
  moveSpeed?: number;
  movePhase?: number;
  dx: number;
  dy: number;
}

export interface CheckpointSim {
  id: string;
  x: number; // center X
  y: number; // ground Y
  waveIndex: number; // number of cleared waves expected or next wave index
  activated: boolean;
  activateFlashTimer: number;
  animState: SpriteAnimationState;
}

export interface LadderDef {
  id: string;
  x: number; // center X
  topY: number; // top exit walkable Y
  bottomY: number; // bottom contact Y
  width: number;
}

export interface ClimbWallDef {
  id: string;
  x: number; // left edge
  y: number; // top walkable edge
  width: number;
  height: number; // extends down to y + height
  style: 'terracotta' | 'canal' | 'camp' | 'dam_top';
}

export type EndingId = 'council' | 'flood';

export type CrumbleState = 'solid' | 'shaking' | 'gone' | 'respawning';

export interface CrumblingPlatformSim {
  id: string;
  x: number; // left edge
  y: number; // top walkable surface Y
  width: number;
  height: number;
  state: CrumbleState;
  timer: number;
  shakeSeed: number;
}

export type TimedHazardStyle = 'steam' | 'geyser' | 'ember' | 'exhaust';
export type TimedHazardPhase = 'idle' | 'warning' | 'active' | 'cooldown';

export interface TimedHazardSim {
  id: string;
  x: number; // center X
  y: number; // base ground/ledge Y where vent sits
  width: number;
  jetHeight: number;
  style: TimedHazardStyle;
  phase: TimedHazardPhase;
  timer: number;
  phaseOffset: number;
  warnPlayed: boolean;
  activePlayed: boolean;
}

export interface SecretChamberDef {
  id: string;
  relicId: RelicId;
  x: number; // chamber left edge
  y: number; // chamber ceiling top Y
  width: number;
  height: number; // floor Y = y + height
  entranceKind: 'breakable_wall' | 'hidden_ledge';
  wallRect?: {
    x: number;
    y: number;
    w: number;
    h: number;
    hp: number;
    maxHp: number;
    broken: boolean;
    hitFlashTimer: number;
  };
  clueKind: 'ribbon_crack' | 'amber_lantern' | 'brass_sparks' | 'steam_hatch';
  revealed: boolean;
  shroudAlpha: number; // 1 = hidden dark shroud, 0 = fully revealed
  visitedBannerShown: boolean;
  relicCollected: boolean;
  relicX: number;
  relicY: number;
  relicAnimState: SpriteAnimationState;
  coinsX: number[];
  coinsY: number;
  coinsSpawned: boolean;
  healthX: number;
  healthY: number;
  healthSpawned: boolean;
  ammoX: number;
  ammoY: number;
  ammoWeapon: WeaponId;
  ammoSpawned: boolean;
}

export interface CampfireSim {
  id: string;
  x: number; // center X
  y: number; // ground contact Y
  size: number;
  hitboxHalfW: number;
  hitboxH: number;
  animState: SpriteAnimationState;
}

export interface WaterGapDef {
  id: string;
  xStart: number;
  xEnd: number;
}

export type CutsceneSpeaker =
  | 'Narrator'
  | 'Veer'
  | 'Tara'
  | 'Dry Well Band'
  | 'Band Leader'
  | 'Water Warden';
export type CutsceneImageKey =
  | 'cutscene_l1_intro'
  | 'cutscene_l1_outro'
  | 'cutscene_l2_intro'
  | 'cutscene_l2_outro'
  | 'cutscene_l3_intro'
  | 'cutscene_l3_outro'
  | 'cutscene_l4_intro'
  | 'cutscene_l4_outro'
  | 'bg_control_room'
  | 'ending_council'
  | 'ending_flood';
export type CutsceneId =
  | 'l1_intro'
  | 'l1_outro'
  | 'l2_intro'
  | 'l2_outro'
  | 'l3_intro'
  | 'l3_outro'
  | 'l4_intro'
  | 'l4_outro'
  | 'l5_intro'
  | 'ending_council'
  | 'ending_flood';

export type CutsceneSpriteId =
  | 'veer_hero'
  | 'tara_npc'
  | 'band_fighter'
  | 'band_leader'
  | 'water_warden'
  | 'dam_guard';

export type CutsceneEmotion = '!' | '?' | 'bolt' | 'spark' | null;

export interface CutsceneActorBeat {
  id: string;
  spriteId: CutsceneSpriteId;
  startX: number; // 0..1 of 1280 stage width (used on actor's first appearance)
  targetX: number; // 0..1 of 1280 stage width
  yOffset?: number; // vertical shift above main groundY (e.g., mid-ground bridge)
  scale?: number; // 1 = standard foreground height
  facing: 1 | -1; // settled facing direction once arriving
  moveAction?: 'run' | 'walk' | 'dash';
  action:
    | 'idle'
    | 'walk'
    | 'run'
    | 'gesture'
    | 'surprised'
    | 'attack'
    | 'kick'
    | 'dash'
    | 'hurt'
    | 'wind_up';
  travelSec?: number;
  emotion?: CutsceneEmotion;
  hop?: boolean;
  shake?: boolean;
  hurtTint?: boolean;
  isSpeaking?: boolean;
}

export interface CutsceneBeat {
  speaker: CutsceneSpeaker;
  text: string;
  imageKey: CutsceneImageKey;
  framingClass: string;
  actors: CutsceneActorBeat[];
  stealScroll?: boolean; // L3 outro map-snatch visual gag
}

export interface CutsceneSceneMeta {
  bgKey:
    | 'bg_village_dam'
    | 'bg_canal_tunnels'
    | 'bg_dry_well_camp'
    | 'bg_dam_top'
    | 'bg_control_room'
    | 'ending_council'
    | 'ending_flood';
  groundTileKey:
    | 'street_ground_tile'
    | 'canal_ground_tile'
    | 'camp_ground_tile'
    | 'dam_top_ground_tile'
    | 'control_room_ground_tile';
  atmosphere: 'sunset' | 'canal' | 'camp' | 'dam_top' | 'control_room' | 'council' | 'flood';
  campfires?: number[];
  hasWind?: boolean;
  hasWaterSpray?: boolean;
  hasControlRoomDoor?: boolean;
}

export const CUTSCENE_SCENES: Record<CutsceneId, CutsceneSceneMeta> = {
  l1_intro: {
    bgKey: 'bg_village_dam',
    groundTileKey: 'street_ground_tile',
    atmosphere: 'sunset',
  },
  l1_outro: {
    bgKey: 'bg_village_dam',
    groundTileKey: 'street_ground_tile',
    atmosphere: 'sunset',
  },
  l2_intro: {
    bgKey: 'bg_canal_tunnels',
    groundTileKey: 'canal_ground_tile',
    atmosphere: 'canal',
  },
  l2_outro: {
    bgKey: 'bg_canal_tunnels',
    groundTileKey: 'canal_ground_tile',
    atmosphere: 'canal',
  },
  l3_intro: {
    bgKey: 'bg_dry_well_camp',
    groundTileKey: 'camp_ground_tile',
    atmosphere: 'camp',
    campfires: [0.5],
  },
  l3_outro: {
    bgKey: 'bg_dry_well_camp',
    groundTileKey: 'camp_ground_tile',
    atmosphere: 'camp',
    campfires: [0.46],
  },
  l4_intro: {
    bgKey: 'bg_dam_top',
    groundTileKey: 'dam_top_ground_tile',
    atmosphere: 'dam_top',
    hasWind: true,
  },
  l4_outro: {
    bgKey: 'bg_dam_top',
    groundTileKey: 'dam_top_ground_tile',
    atmosphere: 'dam_top',
    hasWind: true,
    hasControlRoomDoor: true,
  },
  l5_intro: {
    bgKey: 'bg_control_room',
    groundTileKey: 'control_room_ground_tile',
    atmosphere: 'control_room',
  },
  ending_council: {
    bgKey: 'ending_council',
    groundTileKey: 'street_ground_tile',
    atmosphere: 'council',
  },
  ending_flood: {
    bgKey: 'ending_flood',
    groundTileKey: 'dam_top_ground_tile',
    atmosphere: 'flood',
    hasWaterSpray: true,
  },
};

export const SPEAKER_BADGE_STYLES: Record<
  CutsceneSpeaker,
  {bg: string; border: string; hexBorder: string; text: string; label: string}
> = {
  Veer: {
    bg: 'bg-[#0f766e]',
    border: 'border-[#2dd4bf]',
    hexBorder: '#2dd4bf',
    text: 'text-[#f0fdfa]',
    label: 'VEER',
  },
  Tara: {
    bg: 'bg-[#b45309]',
    border: 'border-[#fbbf24]',
    hexBorder: '#fbbf24',
    text: 'text-[#fffbeb]',
    label: 'TARA',
  },
  'Dry Well Band': {
    bg: 'bg-[#881337]',
    border: 'border-[#fb7185]',
    hexBorder: '#fb7185',
    text: 'text-[#fff1f2]',
    label: 'DRY WELL BAND',
  },
  'Band Leader': {
    bg: 'bg-[#7f1d1d]',
    border: 'border-[#e06c4f]',
    hexBorder: '#e06c4f',
    text: 'text-[#fef2f2]',
    label: 'BAND LEADER',
  },
  'Water Warden': {
    bg: 'bg-[#312e81]',
    border: 'border-[#818cf8]',
    hexBorder: '#818cf8',
    text: 'text-[#eef2ff]',
    label: 'WATER WARDEN',
  },
  Narrator: {
    bg: 'bg-[#361f38]',
    border: 'border-[#fef3c7]',
    hexBorder: '#fef3c7',
    text: 'text-[#fef3c7]',
    label: 'STORY',
  },
};

export const CUTSCENES: Record<CutsceneId, CutsceneBeat[]> = {
  l1_intro: [
    {
      speaker: 'Narrator',
      text: "The Water Warden locked the great dam. Our village's wells are running dry.",
      imageKey: 'cutscene_l1_intro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: -0.08,
          targetX: 0.28,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.85,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: -0.14,
          targetX: 0.42,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 1.05,
        },
        {
          id: 'guard1',
          spriteId: 'dam_guard',
          startX: 1.08,
          targetX: 0.82,
          facing: -1,
          moveAction: 'walk',
          action: 'wind_up',
          travelSec: 0.95,
          emotion: '!',
        },
      ],
    },
    {
      speaker: 'Tara',
      text: 'The main sluice seals are wired from inside. If we reach the tower, we can crack them open.',
      imageKey: 'cutscene_l1_intro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.28,
          targetX: 0.26,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.42,
          targetX: 0.46,
          facing: -1,
          action: 'gesture',
          isSpeaking: true,
          emotion: 'spark',
        },
        {
          id: 'guard1',
          spriteId: 'dam_guard',
          startX: 0.82,
          targetX: 0.82,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Veer',
      text: "Grab your maps, Tara. I'll clear the street!",
      imageKey: 'cutscene_l1_intro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.26,
          targetX: 0.35,
          facing: 1,
          moveAction: 'run',
          action: 'attack',
          travelSec: 0.35,
          hop: true,
          isSpeaking: true,
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.46,
          targetX: 0.2,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.45,
        },
        {
          id: 'guard1',
          spriteId: 'dam_guard',
          startX: 0.82,
          targetX: 0.86,
          facing: -1,
          action: 'wind_up',
          shake: true,
          emotion: 'bolt',
        },
      ],
    },
  ],
  l1_outro: [
    {
      speaker: 'Dry Well Band',
      text: "Impressive swing, mechanic! The Water Warden's guards barely blinked before going down.",
      imageKey: 'cutscene_l1_outro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.22,
          targetX: 0.25,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.36,
          targetX: 0.38,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 1.08,
          targetX: 0.72,
          facing: -1,
          moveAction: 'dash',
          action: 'idle',
          travelSec: 0.55,
          emotion: 'spark',
          isSpeaking: true,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: 'Who are you? Why wear clay masks down here?',
      imageKey: 'cutscene_l1_outro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.25,
          targetX: 0.25,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.38,
          targetX: 0.43,
          facing: 1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.3,
          emotion: '?',
          isSpeaking: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.72,
          targetX: 0.72,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Dry Well Band',
      text: "Friends who hate a dry well. Take the Old Canal Tunnels—we'll leave the gate unlocked for... the village.",
      imageKey: 'cutscene_l1_outro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.25,
          targetX: 0.27,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.43,
          targetX: 0.4,
          facing: 1,
          action: 'surprised',
          emotion: '?',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.72,
          targetX: 0.7,
          facing: -1,
          action: 'wind_up',
          isSpeaking: true,
        },
      ],
    },
  ],
  l2_intro: [
    {
      speaker: 'Dry Well Band',
      text: 'Keep to the catwalks, Veer. The sluice runoff runs cold and deep down here.',
      imageKey: 'cutscene_l2_intro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: -0.06,
          targetX: 0.24,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.7,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: -0.14,
          targetX: 0.39,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.85,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.86,
          targetX: 0.72,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.5,
          isSpeaking: true,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: "Strange—these tunnel valves look freshly oiled. Someone's been down here long before us.",
      imageKey: 'cutscene_l2_intro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.24,
          targetX: 0.24,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.39,
          targetX: 0.44,
          facing: 1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.35,
          emotion: '?',
          isSpeaking: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.72,
          targetX: 0.74,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Veer',
      text: "Keep your eyes sharp. Let's get past these guards and reach the dam shaft.",
      imageKey: 'cutscene_l2_intro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.24,
          targetX: 0.33,
          facing: 1,
          moveAction: 'run',
          action: 'kick',
          travelSec: 0.35,
          hop: true,
          isSpeaking: true,
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.44,
          targetX: 0.21,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.4,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.74,
          targetX: 0.9,
          facing: 1,
          moveAction: 'dash',
          action: 'idle',
          travelSec: 0.4,
        },
      ],
    },
  ],
  l2_outro: [
    {
      speaker: 'Veer',
      text: "That steel hatch leads straight up to the Water Warden's sluice deck!",
      imageKey: 'cutscene_l2_outro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.14,
          targetX: 0.34,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.65,
          hop: true,
          isSpeaking: true,
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.08,
          targetX: 0.22,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.75,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 1.06,
          targetX: 0.76,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.8,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: 'Look back at the side pipe... the Dry Well Band kept their lantern pointed at the main valve, not the village line.',
      imageKey: 'cutscene_l2_outro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.34,
          targetX: 0.34,
          facing: -1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.22,
          targetX: 0.26,
          facing: 1,
          action: 'surprised',
          emotion: '?',
          isSpeaking: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.76,
          targetX: 0.72,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Dry Well Band',
      text: "Go on up, Veer. Break the Warden's lock... we'll handle what flows next.",
      imageKey: 'cutscene_l2_outro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.34,
          targetX: 0.34,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.26,
          targetX: 0.23,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.72,
          targetX: 0.7,
          facing: -1,
          action: 'wind_up',
          emotion: 'bolt',
          isSpeaking: true,
        },
      ],
    },
  ],
  l3_intro: [
    {
      speaker: 'Dry Well Band',
      text: 'Welcome to Dry Well Camp, friends. Rest by the fires—you earned it.',
      imageKey: 'cutscene_l3_intro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: -0.06,
          targetX: 0.2,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.7,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: -0.14,
          targetX: 0.33,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.85,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 1.08,
          targetX: 0.72,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.85,
          isSpeaking: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 1.14,
          targetX: 0.86,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.95,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: 'Odd camp for folks who want the village wells full. Where are all your water barrels?',
      imageKey: 'cutscene_l3_intro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.2,
          targetX: 0.2,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.33,
          targetX: 0.36,
          facing: 1,
          action: 'gesture',
          emotion: '?',
          isSpeaking: true,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.72,
          targetX: 0.72,
          facing: -1,
          action: 'idle',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.86,
          targetX: 0.84,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Dry Well Band',
      text: 'Safe beneath the ridge. Just hand over that dam map so we can plan the breach...',
      imageKey: 'cutscene_l3_intro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.2,
          targetX: 0.22,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.36,
          targetX: 0.34,
          facing: 1,
          action: 'surprised',
          emotion: '!',
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.72,
          targetX: 0.68,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.4,
          isSpeaking: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.84,
          targetX: 0.8,
          facing: -1,
          action: 'wind_up',
          emotion: 'bolt',
        },
      ],
    },
  ],
  l3_outro: [
    {
      speaker: 'Band Leader',
      text: 'Nice map, surveyor! With this layout, the Dry Well Band controls every drop from the dam.',
      imageKey: 'cutscene_l3_outro',
      framingClass: 'origin-right',
      stealScroll: true,
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.16,
          targetX: 0.18,
          facing: 1,
          action: 'hurt',
          shake: true,
          hurtTint: true,
          emotion: 'bolt',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.34,
          targetX: 0.32,
          facing: 1,
          action: 'surprised',
          hop: true,
          emotion: '!',
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 1.06,
          targetX: 0.7,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.55,
          isSpeaking: true,
          emotion: 'spark',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 1.12,
          targetX: 0.85,
          facing: -1,
          moveAction: 'dash',
          action: 'attack',
          travelSec: 0.45,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: "Veer, run! They never cared about the village—they're locking the water for themselves!",
      imageKey: 'cutscene_l3_outro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.18,
          targetX: 0.22,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.32,
          targetX: 0.58,
          facing: -1,
          moveAction: 'walk',
          action: 'surprised',
          travelSec: 0.55,
          shake: true,
          emotion: '!',
          isSpeaking: true,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.7,
          targetX: 0.76,
          facing: -1,
          action: 'idle',
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.85,
          targetX: 0.89,
          facing: -1,
          action: 'idle',
        },
      ],
    },
    {
      speaker: 'Veer',
      text: "Hold on, Tara! I'm climbing straight to the Dam Top—nobody takes my friend!",
      imageKey: 'cutscene_l3_outro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.22,
          targetX: 0.44,
          facing: 1,
          moveAction: 'run',
          action: 'attack',
          travelSec: 0.4,
          hop: true,
          emotion: '!',
          isSpeaking: true,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.58,
          targetX: 0.94,
          facing: -1,
          moveAction: 'walk',
          action: 'surprised',
          travelSec: 0.75,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.76,
          targetX: 1.08,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.7,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.89,
          targetX: 1.15,
          facing: 1,
          moveAction: 'dash',
          action: 'idle',
          travelSec: 0.55,
        },
      ],
    },
  ],
  l4_intro: [
    {
      speaker: 'Veer',
      text: "The wind's howling up here... and the Warden's guards AND the Band are swarming the crest.",
      imageKey: 'cutscene_l4_intro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: -0.06,
          targetX: 0.28,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.65,
          isSpeaking: true,
          emotion: 'bolt',
        },
        {
          id: 'guard1',
          spriteId: 'dam_guard',
          startX: 1.06,
          targetX: 0.74,
          facing: -1,
          moveAction: 'walk',
          action: 'wind_up',
          travelSec: 0.75,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 1.14,
          targetX: 0.88,
          facing: -1,
          moveAction: 'dash',
          action: 'idle',
          travelSec: 0.6,
        },
      ],
    },
    {
      speaker: 'Veer',
      text: "Doesn't matter who's in the way. Hang tight, Tara—I'm coming!",
      imageKey: 'cutscene_l4_intro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.28,
          targetX: 0.36,
          facing: 1,
          moveAction: 'run',
          action: 'kick',
          travelSec: 0.35,
          hop: true,
          emotion: '!',
          isSpeaking: true,
        },
        {
          id: 'guard1',
          spriteId: 'dam_guard',
          startX: 0.74,
          targetX: 0.76,
          facing: -1,
          action: 'attack',
          shake: true,
        },
        {
          id: 'band1',
          spriteId: 'band_fighter',
          startX: 0.88,
          targetX: 0.88,
          facing: -1,
          action: 'wind_up',
        },
      ],
    },
  ],
  l4_outro: [
    {
      speaker: 'Veer',
      text: 'Got those ropes off! You okay, Tara?',
      imageKey: 'cutscene_l4_outro',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.08,
          targetX: 0.22,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.55,
          hop: true,
          isSpeaking: true,
          emotion: 'spark',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.34,
          targetX: 0.34,
          facing: -1,
          action: 'gesture',
          hop: true,
        },
      ],
    },
    {
      speaker: 'Tara',
      text: 'Better now—WAIT! Look across the bridge! Both the Water Warden AND the Band Leader are rushing the control room!',
      imageKey: 'cutscene_l4_outro',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.22,
          targetX: 0.2,
          facing: 1,
          action: 'idle',
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.34,
          targetX: 0.32,
          facing: 1,
          action: 'surprised',
          hop: true,
          emotion: '!',
          isSpeaking: true,
        },
        {
          id: 'warden',
          spriteId: 'water_warden',
          startX: 0.52,
          targetX: 0.72,
          yOffset: 28,
          scale: 0.8,
          facing: 1,
          moveAction: 'walk',
          action: 'walk',
          travelSec: 1.5,
          emotion: 'bolt',
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 1.05,
          targetX: 0.88,
          yOffset: 28,
          scale: 0.8,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 1.4,
        },
      ],
    },
    {
      speaker: 'Narrator',
      text: 'To open the dam once and for all, Veer and Tara charge into the Control Room!',
      imageKey: 'cutscene_l4_outro',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.2,
          targetX: 0.24,
          facing: 1,
          moveAction: 'run',
          action: 'attack',
          travelSec: 0.35,
          emotion: 'spark',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.32,
          targetX: 0.36,
          facing: 1,
          action: 'gesture',
        },
        {
          id: 'warden',
          spriteId: 'water_warden',
          startX: 0.72,
          targetX: 0.79,
          yOffset: 28,
          scale: 0.78,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.7,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.88,
          targetX: 0.86,
          yOffset: 28,
          scale: 0.78,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.6,
        },
      ],
    },
  ],
  l5_intro: [
    {
      speaker: 'Water Warden',
      text: 'You broke my gates and crossed my dam—now watch this pump machine seal the valley forever!',
      imageKey: 'bg_control_room',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: -0.06,
          targetX: 0.22,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.75,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: -0.14,
          targetX: 0.12,
          facing: 1,
          moveAction: 'walk',
          action: 'surprised',
          travelSec: 0.85,
        },
        {
          id: 'warden',
          spriteId: 'water_warden',
          startX: 1.06,
          targetX: 0.68,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.85,
          isSpeaking: true,
          emotion: 'bolt',
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 1.14,
          targetX: 0.84,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.9,
        },
      ],
    },
    {
      speaker: 'Band Leader',
      text: 'Out of my way, Warden! Whoever holds that console owns every drop of water in the hills.',
      imageKey: 'bg_control_room',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.22,
          targetX: 0.24,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.12,
          targetX: 0.13,
          facing: 1,
          action: 'gesture',
        },
        {
          id: 'warden',
          spriteId: 'water_warden',
          startX: 0.68,
          targetX: 0.66,
          facing: -1,
          action: 'idle',
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.84,
          targetX: 0.8,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.45,
          isSpeaking: true,
          emotion: '!',
        },
      ],
    },
    {
      speaker: 'Veer',
      text: "The dam belongs to the village—not to either of you! Bring everything you've got!",
      imageKey: 'bg_control_room',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.24,
          targetX: 0.34,
          facing: 1,
          moveAction: 'run',
          action: 'attack',
          travelSec: 0.4,
          hop: true,
          isSpeaking: true,
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.13,
          targetX: 0.12,
          facing: 1,
          action: 'idle',
        },
        {
          id: 'warden',
          spriteId: 'water_warden',
          startX: 0.66,
          targetX: 0.72,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.45,
          shake: true,
        },
        {
          id: 'leader',
          spriteId: 'band_leader',
          startX: 0.8,
          targetX: 0.94,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.55,
        },
      ],
    },
  ],
  ending_council: [
    {
      speaker: 'Tara',
      text: "The council's gates are steady—every well from here to the hills is filling slowly and safely!",
      imageKey: 'ending_council',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.08,
          targetX: 0.26,
          facing: 1,
          moveAction: 'run',
          action: 'idle',
          travelSec: 0.7,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.04,
          targetX: 0.4,
          facing: 1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.75,
          hop: true,
          isSpeaking: true,
          emotion: 'spark',
        },
        {
          id: 'villager',
          spriteId: 'dam_guard',
          startX: 1.04,
          targetX: 0.76,
          facing: -1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.9,
          scale: 0.94,
        },
      ],
    },
    {
      speaker: 'Veer',
      text: 'No ruler, no raiders—just neighbors deciding together how to share the river.',
      imageKey: 'ending_council',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.26,
          targetX: 0.3,
          facing: 1,
          action: 'attack',
          hop: true,
          isSpeaking: true,
          emotion: 'spark',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.4,
          targetX: 0.44,
          facing: -1,
          action: 'gesture',
        },
        {
          id: 'villager',
          spriteId: 'dam_guard',
          startX: 0.76,
          targetX: 0.74,
          facing: -1,
          action: 'idle',
          scale: 0.94,
        },
      ],
    },
    {
      speaker: 'Narrator',
      text: 'ENDING 1: SHARED WATERS — The village flourishes under the open dam.',
      imageKey: 'ending_council',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.3,
          targetX: 0.36,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.45,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.44,
          targetX: 0.5,
          facing: 1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.45,
          emotion: 'spark',
        },
        {
          id: 'villager',
          spriteId: 'dam_guard',
          startX: 0.74,
          targetX: 0.7,
          facing: -1,
          action: 'idle',
          scale: 0.94,
        },
      ],
    },
  ],
  ending_flood: [
    {
      speaker: 'Veer',
      text: 'Every gate is wide open! Nobody can ever lock that water away again!',
      imageKey: 'ending_flood',
      framingClass: 'origin-left',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.08,
          targetX: 0.3,
          facing: 1,
          moveAction: 'run',
          action: 'attack',
          travelSec: 0.65,
          hop: true,
          isSpeaking: true,
          emotion: '!',
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.02,
          targetX: 0.44,
          facing: 1,
          moveAction: 'walk',
          action: 'surprised',
          travelSec: 0.75,
          emotion: '!',
        },
      ],
    },
    {
      speaker: 'Tara',
      text: "Hold on—the flow's too strong! The lower fields are flooding... we'll have to rebuild the banks fast!",
      imageKey: 'ending_flood',
      framingClass: 'origin-right',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.3,
          targetX: 0.28,
          facing: 1,
          action: 'idle',
          shake: true,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.44,
          targetX: 0.5,
          facing: -1,
          moveAction: 'walk',
          action: 'gesture',
          travelSec: 0.35,
          shake: true,
          isSpeaking: true,
          emotion: 'bolt',
        },
      ],
    },
    {
      speaker: 'Narrator',
      text: 'ENDING 2: OPEN GATES — The water runs free, at a wild and bittersweet price.',
      imageKey: 'ending_flood',
      framingClass: 'origin-center',
      actors: [
        {
          id: 'veer',
          spriteId: 'veer_hero',
          startX: 0.28,
          targetX: 0.36,
          facing: 1,
          moveAction: 'walk',
          action: 'idle',
          travelSec: 0.45,
        },
        {
          id: 'tara',
          spriteId: 'tara_npc',
          startX: 0.5,
          targetX: 0.52,
          facing: 1,
          action: 'surprised',
        },
      ],
    },
  ],
};

export interface EntryLoadoutSnapshot {
  coins: number;
  upgrades: UpgradesState;
  ammo: AmmoState;
  equippedWeapon: WeaponId;
  maxHp: number;
  hp?: number;
  score: number;
}

export interface LevelDef {
  id: number;
  name: string;
  subtitle: string;
  bgKey:
    | 'bg_village_dam'
    | 'bg_canal_tunnels'
    | 'bg_dry_well_camp'
    | 'bg_dam_top'
    | 'bg_control_room';
  groundTileKey:
    | 'street_ground_tile'
    | 'canal_ground_tile'
    | 'camp_ground_tile'
    | 'dam_top_ground_tile'
    | 'control_room_ground_tile';
  platformKey:
    | 'village_platform'
    | 'canal_platform'
    | 'rope_bridge_platform'
    | 'dam_top_platform'
    | 'control_room_platform';
  bgmUrl: string;
  atmosphere: 'sunset' | 'canal' | 'camp' | 'dam_top' | 'control_room';
  isBossLevel?: boolean;
  hasWindGusts?: boolean;
  unlockHint?: string;
  clearBannerText: string;
  worldWidth: number;
  exitX: number;
  exitLabel: string;
  taraTipStart: string;
  taraTipHazard: string;
  taraTipExit: string;
  introCutsceneId: CutsceneId;
  outroCutsceneId: CutsceneId;
  waterGaps: WaterGapDef[];
  waves: WaveDef[];
  buildPlatforms: () => PlatformDef[];
  buildCrates: () => CrateSim[];
  buildCampfires?: () => CampfireSim[];
  buildCheckpoints: () => CheckpointSim[];
  buildLadders: () => LadderDef[];
  buildClimbWalls: () => ClimbWallDef[];
  buildCrumblingPlatforms: () => CrumblingPlatformSim[];
  buildTimedHazards: () => TimedHazardSim[];
  buildSecretChamber: (claimedRelics: string[]) => SecretChamberDef;
}

export type EnemyKind =
  | 'dam_guard'
  | 'shield_guard'
  | 'slingshot_scout'
  | 'heavy_enforcer'
  | 'band_fighter';

export interface WaveDef {
  id: number;
  triggerX: number;
  arenaMinX: number;
  arenaMaxX: number;
  guards: Array<{
    offsetX: number; // relative to arenaMinX (may spawn slightly outside edge to walk in)
    kind?: EnemyKind;
    isCaptain?: boolean;
    delaySec?: number;
  }>;
}

export type PlayerAttackKind =
  | 'none'
  | 'jab'
  | 'cross'
  | 'kick'
  | 'air_kick'
  | 'high_kick'
  | 'power_attack';

export interface PlayerSim {
  x: number; // center X
  y: number; // feet Y
  vx: number;
  vy: number;
  hitboxW: number;
  hitboxH: number;
  facing: 'right' | 'left';
  isGrounded: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  dropThroughTimer: number;
  airJumpsRemaining: number;
  standingPlatformId: string | null;
  lastSafeGroundX: number;
  climbingState: 'none' | 'ladder' | 'wall';
  climbingLadderId: string | null;
  climbingWallId: string | null;
  climbWallSide: -1 | 1;
  climbCooldownTimer: number;
  climbBobPhase: number;
  nearClimbable: boolean;
  hp: number;
  maxHp: number;
  hurtTimer: number;
  invulnTimer: number;
  hitFlashTimer: number;
  dashTimer: number;
  dashCooldownTimer: number;
  dashDir: 1 | -1;
  campfireCooldownTimer?: number;
  attackKind: PlayerAttackKind;
  attackTimer: number;
  attackDuration: number;
  attackHitIds: Set<string>;
  comboBuffered: boolean;
  comboStage: 0 | 1 | 2 | 3;
  comboResetTimer: number;
  chargeTimer: number;
  chargeReadyChimed: boolean;
  grabbedEnemyId: string | null;
  grabHoldTimer: number;
  grabPromptTimer: number;
  squashX: number;
  squashY: number;
  animState: SpriteAnimationState;
  afterimages: Array<{
    x: number;
    y: number;
    facing: 'right' | 'left';
    action: string;
    frame: number;
    ttl: number;
    maxTtl: number;
  }>;
}

export type GuardAIState =
  | 'entering'
  | 'approach'
  | 'wind_up'
  | 'dash'
  | 'attack'
  | 'recover'
  | 'hurt'
  | 'stunned'
  | 'grabbed'
  | 'thrown'
  | 'death';

export interface GuardSim {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hitboxW: number;
  hitboxH: number;
  facing: 'right' | 'left';
  hp: number;
  maxHp: number;
  isCaptain: boolean;
  shieldIntact: boolean;
  grabbable: boolean;
  stunBuildup: number;
  isAirborneJuggle: boolean;
  thrownHitIds: Set<string>;
  thrownLandedOnce: boolean;
  slamShockwaveDone: boolean;
  state: GuardAIState;
  stateTimer: number;
  stateDuration: number;
  attackCooldown: number;
  hasHitPlayer: boolean;
  hitFlashTimer: number;
  armorHitFlashTimer: number;
  preferredSide: 1 | -1;
  preferredDist: number;
  fadeTimer: number;
  deadRemoved: boolean;
  animState: SpriteAnimationState;
}

export interface ProjectileSim {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  dmg: number;
  ttl: number;
  animState: SpriteAnimationState;
}

export interface PlayerProjectileSim {
  id: string;
  weaponId: WeaponId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  originX: number;
  dir: 1 | -1;
  radius: number;
  dmg: number;
  returning: boolean;
  hitNothing: boolean;
  spinAngle: number;
  ttl: number;
  animState: SpriteAnimationState;
}

export interface WeaponPickupSim {
  id: string;
  weaponId: WeaponId;
  amount: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  age: number;
  collected: boolean;
}

export interface HealthPackPickupSim {
  id: string;
  healAmount: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  age: number;
  collected: boolean;
  animState: SpriteAnimationState;
}

export interface WaveSnapshot {
  levelIndex: number;
  waveIndex: number;
  checkpointX?: number;
  clearedWaves?: number;
  bossStage?: 1 | 2;
  boss1Defeated?: boolean;
  upgrades: UpgradesState;
  coins: number;
  ammo: AmmoState;
  equippedWeapon: WeaponId;
  maxHp: number;
  score: number;
  elapsedSec: number;
  brokenCrateIds: string[];
  claimedRelicIds?: string[];
}

export type WardenAttackKind = 'slam' | 'wave' | 'pipes';
export type WardenState =
  | 'idle'
  | 'walk'
  | 'wind_up'
  | 'slam'
  | 'wave_attack'
  | 'pipe_drop'
  | 'exposed'
  | 'hurt'
  | 'death';

export interface WardenBossSim {
  active: boolean;
  defeated: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 'left' | 'right';
  hitboxW: number;
  hitboxH: number;
  hp: number;
  maxHp: number;
  displayHp: number; // delayed drain trail
  phase: 1 | 2;
  phase2Triggered: boolean;
  state: WardenState;
  stateTimer: number;
  stateDuration: number;
  attackCycleIdx: number;
  nextAttack: WardenAttackKind;
  slamExecuted: boolean;
  waveLaunched: boolean;
  waveSecondLaunched: boolean;
  pipesDropped: boolean;
  slamZoneMinX: number;
  slamZoneMaxX: number;
  pipeDropXs: number[];
  hitFlashTimer: number;
  armorClinkTimer: number;
  steamTimer: number;
  deathTimer: number;
  explosionTick: number;
  animState: SpriteAnimationState;
}

export type BandLeaderState =
  | 'idle'
  | 'run'
  | 'wind_up_dash'
  | 'dash'
  | 'attack'
  | 'recover'
  | 'wind_up_throw'
  | 'throw'
  | 'wind_up_summon'
  | 'hurt'
  | 'death';

export interface BandLeaderBossSim {
  active: boolean;
  defeated: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 'left' | 'right';
  hitboxW: number;
  hitboxH: number;
  hp: number;
  maxHp: number;
  displayHp: number; // delayed drain trail
  phase: 1 | 2;
  phase2Triggered: boolean;
  state: BandLeaderState;
  stateTimer: number;
  stateDuration: number;
  attackCycleIdx: number;
  dashesLeft: number;
  hasHitPlayer: boolean;
  bombsThrown: boolean;
  summonDone: boolean;
  hitFlashTimer: number;
  deathTimer: number;
  repositionTargetX: number;
  animState: SpriteAnimationState;
  afterimages: Array<{
    x: number;
    y: number;
    facing: 'left' | 'right';
    action: string;
    frame: number;
    ttl: number;
    maxTtl: number;
  }>;
}

export interface WaterWaveHazardSim {
  id: string;
  x: number;
  y: number;
  vx: number;
  width: number;
  height: number;
  dmg: number;
  hitPlayer: boolean;
  ttl: number;
  animState: SpriteAnimationState;
}

export interface FallingPipeHazardSim {
  id: string;
  x: number;
  y: number;
  vy: number;
  rot: number;
  vRot: number;
  width: number;
  height: number;
  dmg: number;
  warningTimer: number;
  maxWarning: number;
  dropped: boolean;
  shattered: boolean;
  animState: SpriteAnimationState;
}

export interface SmokeBombProjectileSim {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  rot: number;
  ttl: number;
  animState: SpriteAnimationState;
}

export interface SmokeCloudSim {
  id: string;
  x: number;
  y: number;
  radius: number;
  ttl: number;
  maxTtl: number;
  tickCooldown: number;
  dmg: number;
}

export interface ShockwaveSim {
  x: number;
  y: number;
  radiusX: number;
  maxRadiusX: number;
  radiusY: number;
  ttl: number;
  maxTtl: number;
  color: string;
  lineWidth: number;
  pixelStyle?: boolean;
}

export interface CrateSim {
  id: string;
  x: number; // center X
  y: number; // base Y
  size: number;
  hitsRemaining: number;
  maxHits: number;
  hitFlashTimer: number;
  shakeTimer: number;
  broken: boolean;
  coinsToDrop: number;
  weaponDrop?: WeaponId;
  animState: SpriteAnimationState;
}

export interface CoinSim {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  age: number;
  collected: boolean;
  animState: SpriteAnimationState;
}

export interface ParticleSim {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  ttl: number;
  maxTtl: number;
  gravity: number;
  shape: 'rect' | 'circle' | 'spark';
  rot: number;
  vRot: number;
}

export interface FloatingTextSim {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  stroke: string;
  scale: number;
  ttl: number;
  maxTtl: number;
}

export interface DustMoteSim {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  size: number;
  phase: number;
  alpha: number;
}

function makeCrates(
  prefix: string,
  positions: Array<{
    x: number;
    y: number;
    coins: number;
    weaponDrop?: WeaponId;
  }>,
): CrateSim[] {
  const size = getConfig('assetCrateSize');
  const maxHits = getConfig('crateMaxHits');
  return positions.map((p, idx) => ({
    id: `${prefix}_crate_${idx}`,
    x: p.x,
    y: p.y,
    size,
    hitsRemaining: maxHits,
    maxHits,
    hitFlashTimer: 0,
    shakeTimer: 0,
    broken: false,
    coinsToDrop: p.coins,
    weaponDrop: p.weaponDrop,
    animState: {
      currentAction: idx % 2 === 0 ? 'idle' : 'other',
      currentFrame: (idx * 3) % 16,
      timer: 0,
    },
  }));
}

function makeCheckpoints(
  prefix: string,
  defs: Array<{x: number; waveIndex: number}>,
): CheckpointSim[] {
  const groundY = getConfig('groundY');
  return defs.map((d, idx) => ({
    id: `${prefix}_cp_${idx}`,
    x: d.x,
    y: groundY,
    waveIndex: d.waveIndex,
    activated: false,
    activateFlashTimer: 0,
    animState: {
      currentAction: 'idle',
      currentFrame: (idx * 5) % 16,
      timer: 0,
    },
  }));
}

function makeCrumbling(
  prefix: string,
  defs: Array<{x: number; y: number; width?: number}>,
): CrumblingPlatformSim[] {
  const defaultW = getConfig('assetCrumblingWidth');
  const ratio = getConfig('assetCrumblingAspectRatio');
  return defs.map((d, idx) => {
    const w = d.width ?? defaultW;
    return {
      id: `${prefix}_crumb_${idx}`,
      x: d.x,
      y: d.y,
      width: w,
      height: Math.round(w / ratio),
      state: 'solid',
      timer: 0,
      shakeSeed: idx * 2.13,
    };
  });
}

function makeTimedHazards(
  prefix: string,
  style: TimedHazardStyle,
  defs: Array<{x: number; y?: number; jetHeight?: number; phaseOffset?: number}>,
): TimedHazardSim[] {
  const groundY = getConfig('groundY');
  const cycleTotal =
    getConfig('timedHazardWarnSec') +
    getConfig('timedHazardActiveSec') +
    getConfig('timedHazardCooldownSec');
  return defs.map((d, idx) => {
    const off = d.phaseOffset ?? (idx * 1.15) % cycleTotal;
    return {
      id: `${prefix}_haz_${idx}`,
      x: d.x,
      y: d.y ?? groundY,
      width: 52,
      jetHeight: d.jetHeight ?? 172,
      style,
      phase: 'idle',
      timer: 1.0 + (off % 1.6),
      phaseOffset: off,
      warnPlayed: false,
      activePlayed: false,
    };
  });
}

function makeSecretChamber(
  cfg: Omit<
    SecretChamberDef,
    | 'revealed'
    | 'shroudAlpha'
    | 'visitedBannerShown'
    | 'relicCollected'
    | 'relicAnimState'
    | 'coinsSpawned'
    | 'healthSpawned'
    | 'ammoSpawned'
  >,
  claimedRelics: string[],
): SecretChamberDef {
  return {
    ...cfg,
    revealed: false,
    shroudAlpha: 1,
    visitedBannerShown: false,
    relicCollected: claimedRelics.includes(cfg.relicId),
    relicAnimState: {currentAction: 'other', currentFrame: 0, timer: 0},
    coinsSpawned: false,
    healthSpawned: false,
    ammoSpawned: false,
  };
}

// --- LEVEL 1: Sunset Street (7680px) ---
export function buildPlatforms(): PlatformDef[] {
  const pw = getConfig('assetPlatformWidth');
  const ph = getConfig('assetPlatformHeight');
  return [
    // Opening warm-up stepped ledge (0..900)
    {
      id: 'l1_open_plat',
      x: 340,
      y: 465,
      baseX: 340,
      baseY: 465,
      width: 260,
      height: Math.round(260 / getConfig('assetPlatformAspectRatio')),
      spriteKey: 'village_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 1 Arena combat platform (900..2180)
    {
      id: 'plat_1',
      x: 1640,
      y: 446,
      baseX: 1640,
      baseY: 446,
      width: pw,
      height: ph,
      spriteKey: 'village_platform',
      dx: 0,
      dy: 0,
    },
    // Gauntlet A stepped ledges (2180..3400)
    {
      id: 'l1_ga_1',
      x: 2440,
      y: 472,
      baseX: 2440,
      baseY: 472,
      width: 210,
      height: Math.round(210 / getConfig('assetPlatformAspectRatio')),
      spriteKey: 'village_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    {
      id: 'l1_ga_2',
      x: 2920,
      y: 432,
      baseX: 2920,
      baseY: 432,
      width: 230,
      height: Math.round(230 / getConfig('assetPlatformAspectRatio')),
      spriteKey: 'village_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Gauntlet B elevated route & secret roof overhang (4680..5960)
    {
      id: 'l1_gb_1',
      x: 4920,
      y: 468,
      baseX: 4920,
      baseY: 468,
      width: 220,
      height: Math.round(220 / getConfig('assetPlatformAspectRatio')),
      spriteKey: 'village_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    {
      id: 'l1_gb_2',
      x: 5450,
      y: 436,
      baseX: 5450,
      baseY: 436,
      width: 240,
      height: Math.round(240 / getConfig('assetPlatformAspectRatio')),
      spriteKey: 'village_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 3 Arena combat platform (5960..7240)
    {
      id: 'plat_2',
      x: 6280,
      y: 446,
      baseX: 6280,
      baseY: 446,
      width: pw,
      height: ph,
      spriteKey: 'village_platform',
      dx: 0,
      dy: 0,
    },
  ];
}

export function buildCrates(): CrateSim[] {
  const groundY = getConfig('groundY');
  return makeCrates('l1', [
    {x: 470, y: 465, coins: 6, weaponDrop: 'wrench'},
    {x: 740, y: groundY, coins: 6, weaponDrop: 'nailGun'},
    {x: 1330, y: groundY, coins: 6, weaponDrop: 'wrench'},
    {x: 1800, y: 446, coins: 8, weaponDrop: 'flare'},
    {x: 2540, y: 472, coins: 7, weaponDrop: 'nailGun'},
    {x: 3030, y: 432, coins: 7, weaponDrop: 'wrench'},
    {x: 3530, y: groundY, coins: 6, weaponDrop: 'wrench'},
    {x: 4160, y: groundY, coins: 7, weaponDrop: 'nailGun'},
    {x: 4990, y: 468, coins: 7, weaponDrop: 'flare'},
    {x: 5560, y: 436, coins: 8, weaponDrop: 'wrench'},
    {x: 6080, y: groundY, coins: 7, weaponDrop: 'wrench'},
    {x: 6440, y: 446, coins: 8, weaponDrop: 'flare'},
    {x: 6880, y: groundY, coins: 8, weaponDrop: 'nailGun'},
  ]);
}

function buildL1Checkpoints(): CheckpointSim[] {
  return makeCheckpoints('l1', [
    {x: 2290, waveIndex: 1},
    {x: 4790, waveIndex: 2},
    {x: 5830, waveIndex: 2},
  ]);
}

function buildL1Ladders(): LadderDef[] {
  const w = getConfig('assetLadderWidth');
  return [
    {id: 'l1_lad_0', x: 380, topY: 465, bottomY: 590, width: w},
    {id: 'l1_lad_1', x: 2480, topY: 472, bottomY: 590, width: w},
    {id: 'l1_lad_2', x: 5490, topY: 436, bottomY: 590, width: w},
  ];
}

function buildL1ClimbWalls(): ClimbWallDef[] {
  return [
    {id: 'l1_cw_1', x: 3190, y: 420, width: 58, height: 170, style: 'terracotta'},
    {id: 'l1_cw_2', x: 5690, y: 424, width: 58, height: 166, style: 'terracotta'},
  ];
}

function buildL1Crumbling(): CrumblingPlatformSim[] {
  return makeCrumbling('l1', [
    {x: 2700, y: 448},
    {x: 5210, y: 392},
  ]);
}

function buildL1TimedHazards(): TimedHazardSim[] {
  return makeTimedHazards('l1', 'steam', [
    {x: 2630, phaseOffset: 0.2},
    {x: 3120, phaseOffset: 1.8},
    {x: 5060, phaseOffset: 0.6},
    {x: 5620, phaseOffset: 2.1},
  ]);
}

function buildL1SecretChamber(claimedRelics: string[]): SecretChamberDef {
  const gy = getConfig('groundY');
  return makeSecretChamber(
    {
      id: 'l1_secret',
      relicId: 'relic_l1_sunset',
      x: 5150,
      y: gy - 170,
      width: 280,
      height: 170,
      entranceKind: 'breakable_wall',
      wallRect: {
        x: 5138,
        y: gy - 148,
        w: 36,
        h: 148,
        hp: 2,
        maxHp: 2,
        broken: false,
        hitFlashTimer: 0,
      },
      clueKind: 'ribbon_crack',
      relicX: 5290,
      relicY: gy - 12,
      coinsX: [5215, 5245, 5275, 5305, 5335, 5365, 5395],
      coinsY: gy - 18,
      healthX: 5225,
      healthY: gy - 12,
      ammoX: 5365,
      ammoY: gy - 12,
      ammoWeapon: 'flare',
    },
    claimedRelics,
  );
}

// --- LEVEL 2: Old Canal Tunnels (7680px) ---
function buildCanalPlatforms(): PlatformDef[] {
  const ratio = getConfig('assetCanalPlatformAspectRatio');
  const gapPlatW = 196;
  const gapPlatH = Math.round(gapPlatW / ratio);
  const arenaPlatW = 240;
  const arenaPlatH = Math.round(arenaPlatW / ratio);

  return [
    // Opening warm-up ledge (0..900)
    {
      id: 'c_open',
      x: 340,
      y: 468,
      baseX: 340,
      baseY: 468,
      width: arenaPlatW,
      height: arenaPlatH,
      spriteKey: 'canal_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 1 (900..2180): vertical-bobbing canal catwalk
    {
      id: 'c_mp_w1',
      x: 1460,
      y: 436,
      baseX: 1460,
      baseY: 436,
      width: arenaPlatW,
      height: arenaPlatH,
      spriteKey: 'canal_platform',
      moveAmpY: 44,
      moveSpeed: 1.55,
      movePhase: 0,
      dx: 0,
      dy: 0,
    },
    // Gauntlet A (2180..3400): moving bridge over water gap 2560..2800 (240px < 550px!)
    {
      id: 'c_mp_gap1',
      x: 2582,
      y: 508,
      baseX: 2582,
      baseY: 508,
      width: gapPlatW,
      height: gapPlatH,
      spriteKey: 'canal_platform',
      moveAmpX: 64,
      moveSpeed: 1.35,
      movePhase: 0.4,
      dx: 0,
      dy: 0,
    },
    {
      id: 'c_ga_ledge',
      x: 2940,
      y: 452,
      baseX: 2940,
      baseY: 452,
      width: arenaPlatW,
      height: arenaPlatH,
      spriteKey: 'canal_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 2 (3400..4680): gap 3940..4180 flanked by solid combat floor
    {
      id: 'c_mp_gap2',
      x: 3962,
      y: 486,
      baseX: 3962,
      baseY: 486,
      width: gapPlatW,
      height: gapPlatH,
      spriteKey: 'canal_platform',
      moveAmpX: 56,
      moveSpeed: 1.3,
      movePhase: 1.2,
      dx: 0,
      dy: 0,
    },
    // Gauntlet B (4680..5960): gap 5020..5220 + elevated secret ledge access
    {
      id: 'c_mp_gap3',
      x: 5022,
      y: 502,
      baseX: 5022,
      baseY: 502,
      width: gapPlatW,
      height: gapPlatH,
      spriteKey: 'canal_platform',
      moveAmpX: 50,
      moveSpeed: 1.45,
      movePhase: 2.1,
      dx: 0,
      dy: 0,
    },
    {
      id: 'c_gb_secret_floor',
      x: 5300,
      y: 422,
      baseX: 5300,
      baseY: 422,
      width: 280,
      height: Math.round(280 / ratio),
      spriteKey: 'canal_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 3 (5960..7240): vertical-bobbing escape catwalk for Heavy Enforcer ground slams!
    {
      id: 'c_mp_w3',
      x: 6480,
      y: 430,
      baseX: 6480,
      baseY: 430,
      width: arenaPlatW,
      height: arenaPlatH,
      spriteKey: 'canal_platform',
      moveAmpY: 48,
      moveSpeed: 1.65,
      movePhase: 0.8,
      dx: 0,
      dy: 0,
    },
  ];
}

function buildCanalCrates(): CrateSim[] {
  const groundY = getConfig('groundY');
  return makeCrates('l2', [
    {x: 460, y: 468, coins: 7, weaponDrop: 'wrench'},
    {x: 1290, y: groundY, coins: 7, weaponDrop: 'wrench'},
    {x: 1820, y: groundY, coins: 7, weaponDrop: 'nailGun'},
    {x: 2110, y: groundY, coins: 8, weaponDrop: 'flare'},
    {x: 3060, y: 452, coins: 7, weaponDrop: 'nailGun'},
    {x: 3560, y: groundY, coins: 7, weaponDrop: 'wrench'},
    {x: 3800, y: groundY, coins: 8, weaponDrop: 'nailGun'},
    {x: 4320, y: groundY, coins: 8, weaponDrop: 'flare'},
    {x: 4920, y: groundY, coins: 7, weaponDrop: 'wrench'},
    {x: 5640, y: groundY, coins: 8, weaponDrop: 'nailGun'},
    {x: 6220, y: groundY, coins: 8, weaponDrop: 'flare'},
    {x: 6880, y: groundY, coins: 9, weaponDrop: 'nailGun'},
  ]);
}

function buildL2Checkpoints(): CheckpointSim[] {
  return makeCheckpoints('l2', [
    {x: 2300, waveIndex: 1},
    {x: 4790, waveIndex: 2},
    {x: 5830, waveIndex: 2},
  ]);
}

function buildL2Ladders(): LadderDef[] {
  const w = getConfig('assetLadderWidth');
  return [
    {id: 'l2_lad_0', x: 380, topY: 468, bottomY: 590, width: w},
    {id: 'l2_lad_1', x: 2990, topY: 452, bottomY: 590, width: w},
  ];
}

function buildL2ClimbWalls(): ClimbWallDef[] {
  return [
    {id: 'l2_cw_1', x: 3220, y: 416, width: 58, height: 174, style: 'canal'},
    // Subtle iron climbable wall rising right beside the hidden brick chamber!
    {id: 'l2_cw_secret', x: 5250, y: 422, width: 50, height: 168, style: 'canal'},
  ];
}

function buildL2Crumbling(): CrumblingPlatformSim[] {
  return makeCrumbling('l2', [
    {x: 2810, y: 496},
    {x: 5600, y: 468},
  ]);
}

function buildL2TimedHazards(): TimedHazardSim[] {
  return makeTimedHazards('l2', 'geyser', [
    {x: 2440, phaseOffset: 0.3},
    {x: 3120, phaseOffset: 1.5},
    {x: 4960, phaseOffset: 0.7},
    {x: 5540, phaseOffset: 2.0},
  ]);
}

function buildL2SecretChamber(claimedRelics: string[]): SecretChamberDef {
  return makeSecretChamber(
    {
      id: 'l2_secret',
      relicId: 'relic_l2_canal',
      x: 5300,
      y: 256,
      width: 280,
      height: 166,
      entranceKind: 'hidden_ledge',
      clueKind: 'amber_lantern',
      relicX: 5440,
      relicY: 410,
      coinsX: [5345, 5375, 5405, 5435, 5465, 5495, 5525],
      coinsY: 404,
      healthX: 5370,
      healthY: 410,
      ammoX: 5510,
      ammoY: 410,
      ammoWeapon: 'nailGun',
    },
    claimedRelics,
  );
}

// --- LEVEL 3: Dry Well Camp (7680px) ---
function buildCampPlatforms(): PlatformDef[] {
  const bw = getConfig('assetRopeBridgeWidth');
  const bh = getConfig('assetRopeBridgeHeight');
  return [
    // Opening warm-up rope bridge
    {
      id: 'rb_open',
      x: 330,
      y: 462,
      baseX: 330,
      baseY: 462,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    // Wave 1 rope bridge (900..2180)
    {
      id: 'rb_1',
      x: 1420,
      y: 446,
      baseX: 1420,
      baseY: 446,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    // Gauntlet A rope bridge crossing (2180..3400)
    {
      id: 'rb_ga',
      x: 2660,
      y: 442,
      baseX: 2660,
      baseY: 442,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    // Wave 2 left & right rope bridges (3400..4680)
    {
      id: 'rb_2a',
      x: 3590,
      y: 446,
      baseX: 3590,
      baseY: 446,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    {
      id: 'rb_2b',
      x: 4180,
      y: 426,
      baseX: 4180,
      baseY: 426,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    // Gauntlet B ridge pocket shelf for secret chamber (4680..5960)
    {
      id: 'rb_gb_secret',
      x: 5160,
      y: 386,
      baseX: 5160,
      baseY: 386,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    {
      id: 'rb_gb_next',
      x: 5490,
      y: 460,
      baseX: 5490,
      baseY: 460,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
    // Wave 3 ambush escape rope bridge (5960..7240)
    {
      id: 'rb_3',
      x: 6460,
      y: 438,
      baseX: 6460,
      baseY: 438,
      width: bw,
      height: bh,
      spriteKey: 'rope_bridge_platform',
      isRopeBridge: true,
      bounceOffset: 0,
      bounceVel: 0,
      dx: 0,
      dy: 0,
    },
  ];
}

function buildCampCrates(): CrateSim[] {
  const groundY = getConfig('groundY');
  return makeCrates('l3', [
    {x: 470, y: 462, coins: 7, weaponDrop: 'wrench'},
    {x: 1240, y: groundY, coins: 7, weaponDrop: 'wrench'},
    {x: 1560, y: 446, coins: 8, weaponDrop: 'nailGun'},
    {x: 2020, y: groundY, coins: 8, weaponDrop: 'flare'},
    {x: 2800, y: 442, coins: 8, weaponDrop: 'wrench'},
    {x: 3730, y: 446, coins: 8, weaponDrop: 'wrench'},
    {x: 4040, y: groundY, coins: 8, weaponDrop: 'nailGun'},
    {x: 4320, y: 426, coins: 9, weaponDrop: 'flare'},
    {x: 5630, y: 460, coins: 8, weaponDrop: 'nailGun'},
    {x: 6080, y: groundY, coins: 8, weaponDrop: 'wrench'},
    {x: 6600, y: 438, coins: 9, weaponDrop: 'flare'},
    {x: 7040, y: groundY, coins: 9, weaponDrop: 'nailGun'},
  ]);
}

function buildCampfires(): CampfireSim[] {
  const groundY = getConfig('groundY');
  const size = getConfig('assetCampfireSize');
  const positions = [
    {id: 'cf_w1', x: 1680},
    {id: 'cf_w2a', x: 3910},
    {id: 'cf_w2b', x: 4480},
    {id: 'cf_w3', x: 6720},
  ];
  return positions.map((pos, idx) => ({
    id: pos.id,
    x: pos.x,
    y: groundY,
    size,
    hitboxHalfW: 32,
    hitboxH: 56,
    animState: {
      currentAction: 'other',
      currentFrame: (idx * 4) % 16,
      timer: 0,
    },
  }));
}

function buildL3Checkpoints(): CheckpointSim[] {
  return makeCheckpoints('l3', [
    {x: 2300, waveIndex: 1},
    {x: 4790, waveIndex: 2},
    {x: 5830, waveIndex: 2},
  ]);
}

function buildL3Ladders(): LadderDef[] {
  const w = getConfig('assetLadderWidth');
  return [
    {id: 'l3_lad_0', x: 370, topY: 462, bottomY: 590, width: w},
    {id: 'l3_lad_1', x: 2690, topY: 442, bottomY: 590, width: w},
    // Subtle wooden plank ladder tucked against cliff seam leading to hidden pocket!
    {id: 'l3_lad_secret', x: 5190, topY: 386, bottomY: 590, width: w},
  ];
}

function buildL3ClimbWalls(): ClimbWallDef[] {
  return [
    {id: 'l3_cw_1', x: 3180, y: 414, width: 58, height: 176, style: 'camp'},
    {id: 'l3_cw_2', x: 4990, y: 422, width: 56, height: 168, style: 'camp'},
  ];
}

function buildL3Crumbling(): CrumblingPlatformSim[] {
  return makeCrumbling('l3', [
    {x: 2440, y: 472},
    {x: 2980, y: 446},
    {x: 5470, y: 412},
  ]);
}

function buildL3TimedHazards(): TimedHazardSim[] {
  return makeTimedHazards('l3', 'ember', [
    {x: 2590, phaseOffset: 0.4},
    {x: 3120, phaseOffset: 1.7},
    {x: 4920, phaseOffset: 0.1},
    {x: 5430, phaseOffset: 1.9},
  ]);
}

function buildL3SecretChamber(claimedRelics: string[]): SecretChamberDef {
  return makeSecretChamber(
    {
      id: 'l3_secret',
      relicId: 'relic_l3_camp',
      x: 5160,
      y: 222,
      width: 286,
      height: 164,
      entranceKind: 'hidden_ledge',
      clueKind: 'brass_sparks',
      relicX: 5304,
      relicY: 374,
      coinsX: [5210, 5240, 5270, 5300, 5330, 5360, 5390, 5420],
      coinsY: 368,
      healthX: 5230,
      healthY: 374,
      ammoX: 5380,
      ammoY: 374,
      ammoWeapon: 'wrench',
    },
    claimedRelics,
  );
}

// --- LEVEL 4: Dam Top (7680px) ---
function buildDamTopPlatforms(): PlatformDef[] {
  const pw = getConfig('assetDamTopPlatformWidth');
  const ph = getConfig('assetDamTopPlatformHeight');
  return [
    // Opening warm-up steel catwalk
    {
      id: 'dt_open',
      x: 340,
      y: 458,
      baseX: 340,
      baseY: 458,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 1 (900..2180)
    {
      id: 'dt_1',
      x: 1400,
      y: 442,
      baseX: 1400,
      baseY: 442,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      dx: 0,
      dy: 0,
    },
    // Gauntlet A (2180..3400)
    {
      id: 'dt_ga_1',
      x: 2480,
      y: 462,
      baseX: 2480,
      baseY: 462,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    {
      id: 'dt_ga_2',
      x: 2940,
      y: 422,
      baseX: 2940,
      baseY: 422,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 2 (3400..4680)
    {
      id: 'dt_2a',
      x: 3620,
      y: 440,
      baseX: 3620,
      baseY: 440,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      dx: 0,
      dy: 0,
    },
    {
      id: 'dt_2b',
      x: 4180,
      y: 416,
      baseX: 4180,
      baseY: 416,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      dx: 0,
      dy: 0,
    },
    // Gauntlet B (4680..5960): elevated catwalk vault with breakable maintenance hatch!
    {
      id: 'dt_gb_vault',
      x: 5120,
      y: 432,
      baseX: 5120,
      baseY: 432,
      width: 340,
      height: Math.round(340 / getConfig('assetDamTopPlatformAspectRatio')),
      spriteKey: 'dam_top_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    {
      id: 'dt_gb_end',
      x: 5520,
      y: 452,
      baseX: 5520,
      baseY: 452,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      showPillars: true,
      dx: 0,
      dy: 0,
    },
    // Wave 3 (5960..7240)
    {
      id: 'dt_3',
      x: 6460,
      y: 432,
      baseX: 6460,
      baseY: 432,
      width: pw,
      height: ph,
      spriteKey: 'dam_top_platform',
      dx: 0,
      dy: 0,
    },
  ];
}

function buildDamTopCrates(): CrateSim[] {
  const groundY = getConfig('groundY');
  return makeCrates('l4', [
    {x: 470, y: 458, coins: 8, weaponDrop: 'wrench'},
    {x: 1260, y: groundY, coins: 8, weaponDrop: 'wrench'},
    {x: 1530, y: 442, coins: 8, weaponDrop: 'nailGun'},
    {x: 1990, y: groundY, coins: 9, weaponDrop: 'flare'},
    {x: 2610, y: 462, coins: 8, weaponDrop: 'wrench'},
    {x: 3750, y: 440, coins: 8, weaponDrop: 'wrench'},
    {x: 4040, y: groundY, coins: 9, weaponDrop: 'nailGun'},
    {x: 4310, y: 416, coins: 9, weaponDrop: 'flare'},
    {x: 5650, y: 452, coins: 9, weaponDrop: 'flare'},
    {x: 6140, y: groundY, coins: 9, weaponDrop: 'wrench'},
    {x: 6590, y: 432, coins: 10, weaponDrop: 'flare'},
    {x: 7060, y: groundY, coins: 10, weaponDrop: 'nailGun'},
  ]);
}

function buildL4Checkpoints(): CheckpointSim[] {
  return makeCheckpoints('l4', [
    {x: 2300, waveIndex: 1},
    {x: 4790, waveIndex: 2},
    {x: 5830, waveIndex: 2},
  ]);
}

function buildL4Ladders(): LadderDef[] {
  const w = getConfig('assetLadderWidth');
  return [
    {id: 'l4_lad_0', x: 380, topY: 458, bottomY: 590, width: w},
    {id: 'l4_lad_1', x: 5132, topY: 432, bottomY: 590, width: w},
  ];
}

function buildL4ClimbWalls(): ClimbWallDef[] {
  return [
    {id: 'l4_cw_1', x: 3220, y: 408, width: 58, height: 182, style: 'dam_top'},
    {id: 'l4_cw_2', x: 4950, y: 422, width: 56, height: 168, style: 'dam_top'},
  ];
}

function buildL4Crumbling(): CrumblingPlatformSim[] {
  return makeCrumbling('l4', [
    {x: 2760, y: 446},
    {x: 5470, y: 396},
  ]);
}

function buildL4TimedHazards(): TimedHazardSim[] {
  return makeTimedHazards('l4', 'exhaust', [
    {x: 2420, phaseOffset: 0.2},
    {x: 3130, phaseOffset: 1.6},
    {x: 4910, phaseOffset: 0.5},
    {x: 5490, phaseOffset: 2.0},
  ]);
}

function buildL4SecretChamber(claimedRelics: string[]): SecretChamberDef {
  return makeSecretChamber(
    {
      id: 'l4_secret',
      relicId: 'relic_l4_dam',
      x: 5180,
      y: 266,
      width: 280,
      height: 166,
      entranceKind: 'breakable_wall',
      wallRect: {
        x: 5168,
        y: 294,
        w: 36,
        h: 138,
        hp: 2,
        maxHp: 2,
        broken: false,
        hitFlashTimer: 0,
      },
      clueKind: 'steam_hatch',
      relicX: 5330,
      relicY: 420,
      coinsX: [5225, 5255, 5285, 5315, 5345, 5375, 5405, 5435],
      coinsY: 414,
      healthX: 5255,
      healthY: 420,
      ammoX: 5395,
      ammoY: 420,
      ammoWeapon: 'flare',
    },
    claimedRelics,
  );
}

export const WAVE_DEFS: WaveDef[] = [
  {
    id: 1,
    triggerX: 1080,
    arenaMinX: 900,
    arenaMaxX: 2180,
    guards: [
      {offsetX: 980, kind: 'dam_guard', delaySec: 0},
      {offsetX: 1180, kind: 'dam_guard', delaySec: 0},
      {offsetX: 1340, kind: 'dam_guard', delaySec: 1.6},
    ],
  },
  {
    id: 2,
    triggerX: 3580,
    arenaMinX: 3400,
    arenaMaxX: 4680,
    guards: [
      {offsetX: 960, kind: 'dam_guard', delaySec: 0},
      {offsetX: 1160, kind: 'slingshot_scout', delaySec: 0.3},
      {offsetX: 1330, kind: 'shield_guard', delaySec: 0.8},
      {offsetX: -60, kind: 'dam_guard', delaySec: 1.6},
      {offsetX: -60, kind: 'slingshot_scout', delaySec: 2.4},
    ],
  },
  {
    id: 3,
    triggerX: 6140,
    arenaMinX: 5960,
    arenaMaxX: 7240,
    guards: [
      {offsetX: 960, kind: 'dam_guard', delaySec: 0},
      {offsetX: 1170, kind: 'slingshot_scout', delaySec: 0.3},
      {offsetX: 1330, kind: 'shield_guard', delaySec: 0.9},
      {offsetX: -60, kind: 'slingshot_scout', delaySec: 1.9},
      {offsetX: 1340, kind: 'dam_guard', delaySec: 2.6, isCaptain: true},
      {offsetX: 1350, kind: 'heavy_enforcer', delaySec: 3.3},
    ],
  },
];

export const LEVELS: LevelDef[] = [
  {
    id: 1,
    name: 'Sunset Street',
    subtitle: '3 Waves · Extended Street & Checkpoints',
    bgKey: 'bg_village_dam',
    groundTileKey: 'street_ground_tile',
    platformKey: 'village_platform',
    bgmUrl: BACKGROUND_MUSIC_URL,
    atmosphere: 'sunset',
    clearBannerText: 'STREET CLEARED!',
    worldWidth: 7680,
    exitX: 7520,
    exitLabel: 'OLD CANAL →',
    taraTipStart: 'Clear the guards to reach the canal! Dodge amber ! swings.',
    taraTipHazard: 'Hold J for Power Attack to break shields! Climb ladders & walls.',
    taraTipExit: 'Street clear! Follow the arrow right to the canal gate.',
    introCutsceneId: 'l1_intro',
    outroCutsceneId: 'l1_outro',
    waterGaps: [],
    waves: WAVE_DEFS,
    buildPlatforms,
    buildCrates,
    buildCheckpoints: buildL1Checkpoints,
    buildLadders: buildL1Ladders,
    buildClimbWalls: buildL1ClimbWalls,
    buildCrumblingPlatforms: buildL1Crumbling,
    buildTimedHazards: buildL1TimedHazards,
    buildSecretChamber: buildL1SecretChamber,
  },
  {
    id: 2,
    name: 'Old Canal Tunnels',
    subtitle: '3 Waves · Water Gaps, Geysers & Lifts',
    bgKey: 'bg_canal_tunnels',
    groundTileKey: 'canal_ground_tile',
    platformKey: 'canal_platform',
    bgmUrl: BGM_CANAL_TUNNELS_URL,
    atmosphere: 'canal',
    unlockHint: 'Clear Level 1 to Unlock',
    clearBannerText: 'TUNNELS CLEARED!',
    worldWidth: 7680,
    exitX: 7520,
    exitLabel: 'DRY WELL CAMP →',
    taraTipStart: 'Cross the moving lifts—jump water gaps & geysers!',
    taraTipHazard: 'Mind the water gaps! Climb iron walls to reach high ledges.',
    taraTipExit: 'Tunnels clear! Follow the arrow right to exit.',
    introCutsceneId: 'l2_intro',
    outroCutsceneId: 'l2_outro',
    waterGaps: [
      {id: 'gap_1', xStart: 2560, xEnd: 2800},
      {id: 'gap_2', xStart: 3940, xEnd: 4180},
      {id: 'gap_3', xStart: 5020, xEnd: 5220},
    ],
    waves: [
      {
        id: 1,
        triggerX: 1080,
        arenaMinX: 900,
        arenaMaxX: 2180,
        guards: [
          {offsetX: 900, kind: 'dam_guard', delaySec: 0},
          {offsetX: 1120, kind: 'slingshot_scout', delaySec: 0.4},
          {offsetX: 1250, kind: 'shield_guard', delaySec: 1.0},
          {offsetX: -50, kind: 'dam_guard', delaySec: 2.0},
        ],
      },
      {
        id: 2,
        triggerX: 3580,
        arenaMinX: 3400,
        arenaMaxX: 4680,
        guards: [
          {offsetX: 380, kind: 'dam_guard', delaySec: 0},
          {offsetX: 960, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1120, kind: 'shield_guard', delaySec: 0.9},
          {offsetX: -50, kind: 'dam_guard', delaySec: 1.8},
          {offsetX: 1220, kind: 'slingshot_scout', delaySec: 2.5},
        ],
      },
      {
        id: 3,
        triggerX: 6140,
        arenaMinX: 5960,
        arenaMaxX: 7240,
        guards: [
          {offsetX: 940, kind: 'dam_guard', delaySec: 0},
          {offsetX: 1150, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1250, kind: 'shield_guard', delaySec: 0.9},
          {offsetX: -50, kind: 'slingshot_scout', delaySec: 1.8},
          {offsetX: 1250, kind: 'dam_guard', delaySec: 2.5, isCaptain: true},
          {offsetX: 1250, kind: 'heavy_enforcer', delaySec: 3.3},
        ],
      },
    ],
    buildPlatforms: buildCanalPlatforms,
    buildCrates: buildCanalCrates,
    buildCampfires: undefined,
    buildCheckpoints: buildL2Checkpoints,
    buildLadders: buildL2Ladders,
    buildClimbWalls: buildL2ClimbWalls,
    buildCrumblingPlatforms: buildL2Crumbling,
    buildTimedHazards: buildL2TimedHazards,
    buildSecretChamber: buildL2SecretChamber,
  },
  {
    id: 3,
    name: 'Dry Well Camp',
    subtitle: '3 Waves · Campfires, Embers & Rope Bridges',
    bgKey: 'bg_dry_well_camp',
    groundTileKey: 'camp_ground_tile',
    platformKey: 'rope_bridge_platform',
    bgmUrl: BGM_DRY_WELL_CAMP_URL,
    atmosphere: 'camp',
    unlockHint: 'Clear Level 2 to Unlock',
    clearBannerText: 'CAMP CLEARED!',
    worldWidth: 7680,
    exitX: 7520,
    exitLabel: 'DAM TOP →',
    taraTipStart: 'Beat the Band—watch out for campfires, embers & dash attacks!',
    taraTipHazard: 'Knock foes into campfires! Rope bridges dodge dashes.',
    taraTipExit: 'Camp clear! Head right toward the arrow!',
    introCutsceneId: 'l3_intro',
    outroCutsceneId: 'l3_outro',
    waterGaps: [],
    waves: [
      {
        id: 1,
        triggerX: 1080,
        arenaMinX: 900,
        arenaMaxX: 2180,
        guards: [
          {offsetX: 960, kind: 'band_fighter', delaySec: 0},
          {offsetX: 1150, kind: 'dam_guard', delaySec: 0.2},
          {offsetX: -50, kind: 'band_fighter', delaySec: 1.4},
          {offsetX: 1320, kind: 'dam_guard', delaySec: 2.0},
        ],
      },
      {
        id: 2,
        triggerX: 3580,
        arenaMinX: 3400,
        arenaMaxX: 4680,
        guards: [
          {offsetX: 940, kind: 'band_fighter', delaySec: 0},
          {offsetX: 1160, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1320, kind: 'shield_guard', delaySec: 0.9},
          {offsetX: -55, kind: 'band_fighter', delaySec: 1.7},
          {offsetX: -55, kind: 'slingshot_scout', delaySec: 2.4},
        ],
      },
      {
        id: 3,
        triggerX: 6140,
        arenaMinX: 5960,
        arenaMaxX: 7240,
        guards: [
          {offsetX: 950, kind: 'band_fighter', delaySec: 0},
          {offsetX: 1150, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1320, kind: 'shield_guard', delaySec: 0.9},
          {offsetX: -55, kind: 'band_fighter', delaySec: 1.8},
          {offsetX: 1340, kind: 'heavy_enforcer', delaySec: 2.7},
        ],
      },
    ],
    buildPlatforms: buildCampPlatforms,
    buildCrates: buildCampCrates,
    buildCampfires,
    buildCheckpoints: buildL3Checkpoints,
    buildLadders: buildL3Ladders,
    buildClimbWalls: buildL3ClimbWalls,
    buildCrumblingPlatforms: buildL3Crumbling,
    buildTimedHazards: buildL3TimedHazards,
    buildSecretChamber: buildL3SecretChamber,
  },
  {
    id: 4,
    name: 'Dam Top',
    subtitle: '3 Waves · Wind Gusts & Exhaust Vents',
    bgKey: 'bg_dam_top',
    groundTileKey: 'dam_top_ground_tile',
    platformKey: 'dam_top_platform',
    bgmUrl: BGM_DAM_TOP_URL,
    atmosphere: 'dam_top',
    hasWindGusts: true,
    unlockHint: 'Clear Level 3 to Unlock',
    clearBannerText: 'DAM TOP CLEARED!',
    worldWidth: 7680,
    exitX: 7520,
    exitLabel: 'RESCUE TARA →',
    taraTipStart: 'Rescue Tara! Brace when wind gusts howl!',
    taraTipHazard: 'Dash into wind gusts! Watch the exhaust vents on catwalks.',
    taraTipExit: 'Bridge clear! Run right to the arrow to free Tara!',
    introCutsceneId: 'l4_intro',
    outroCutsceneId: 'l4_outro',
    waterGaps: [],
    waves: [
      {
        id: 1,
        triggerX: 1080,
        arenaMinX: 900,
        arenaMaxX: 2180,
        guards: [
          {offsetX: 920, kind: 'dam_guard', delaySec: 0},
          {offsetX: 1140, kind: 'band_fighter', delaySec: 0.2},
          {offsetX: 1320, kind: 'slingshot_scout', delaySec: 0.7},
          {offsetX: -55, kind: 'band_fighter', delaySec: 1.6},
          {offsetX: 1320, kind: 'dam_guard', delaySec: 2.1},
        ],
      },
      {
        id: 2,
        triggerX: 3580,
        arenaMinX: 3400,
        arenaMaxX: 4680,
        guards: [
          {offsetX: 940, kind: 'band_fighter', delaySec: 0},
          {offsetX: 1150, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1320, kind: 'shield_guard', delaySec: 0.8},
          {offsetX: -55, kind: 'band_fighter', delaySec: 1.6},
          {offsetX: 1330, kind: 'dam_guard', delaySec: 2.3, isCaptain: true},
        ],
      },
      {
        id: 3,
        triggerX: 6140,
        arenaMinX: 5960,
        arenaMaxX: 7240,
        guards: [
          {offsetX: 920, kind: 'band_fighter', delaySec: 0},
          {offsetX: 1140, kind: 'slingshot_scout', delaySec: 0.3},
          {offsetX: 1320, kind: 'shield_guard', delaySec: 0.8},
          {offsetX: -55, kind: 'band_fighter', delaySec: 1.6},
          {offsetX: 1330, kind: 'dam_guard', delaySec: 2.4, isCaptain: true},
          {offsetX: 1350, kind: 'heavy_enforcer', delaySec: 3.1},
        ],
      },
    ],
    buildPlatforms: buildDamTopPlatforms,
    buildCrates: buildDamTopCrates,
    buildCheckpoints: buildL4Checkpoints,
    buildLadders: buildL4Ladders,
    buildClimbWalls: buildL4ClimbWalls,
    buildCrumblingPlatforms: buildL4Crumbling,
    buildTimedHazards: buildL4TimedHazards,
    buildSecretChamber: buildL4SecretChamber,
  },
  {
    id: 5,
    name: 'The Control Room',
    subtitle: 'Double Boss Finale · Water Warden & Band Leader',
    bgKey: 'bg_control_room',
    groundTileKey: 'control_room_ground_tile',
    platformKey: 'control_room_platform',
    bgmUrl: BGM_CONTROL_ROOM_URL,
    atmosphere: 'control_room',
    isBossLevel: true,
    unlockHint: 'Clear Level 4 to Unlock',
    clearBannerText: 'CONTROL ROOM CLEARED!',
    worldWidth: 3680,
    exitX: 3550,
    exitLabel: 'DAM CONSOLE →',
    taraTipStart: "Hit the Warden's glowing core after each attack!",
    taraTipHazard: 'Band Leader is fast—dodge smoke & watch his dash!',
    taraTipExit: "Walk right to the console and decide the dam's fate!",
    introCutsceneId: 'l5_intro',
    outroCutsceneId: 'l5_intro',
    waterGaps: [],
    waves: [],
    buildPlatforms: buildControlRoomPlatforms,
    buildCrates: buildControlRoomCrates,
    buildCheckpoints: buildL5Checkpoints,
    buildLadders: () => [],
    buildClimbWalls: () => [],
    buildCrumblingPlatforms: () => [],
    buildTimedHazards: () => [],
    buildSecretChamber: buildL5DummySecretChamber,
  },
];

// --- LEVEL 5: The Control Room (3680px Double Boss Finale) ---
function buildControlRoomPlatforms(): PlatformDef[] {
  const pw = getConfig('assetControlRoomPlatformWidth');
  const ph = getConfig('assetControlRoomPlatformHeight');
  return [
    // Boss 1 Arena (420 -> 1700px): 3 brass catwalk platforms inside double-jump reach
    {
      id: 'cr_b1_left',
      x: 520,
      y: 448,
      baseX: 520,
      baseY: 448,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
    {
      id: 'cr_b1_mid',
      x: 926,
      y: 382,
      baseX: 926,
      baseY: 382,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
    {
      id: 'cr_b1_right',
      x: 1330,
      y: 448,
      baseX: 1330,
      baseY: 448,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
    // Boss 2 Arena (2120 -> 3400px): 3 brass catwalk platforms for dodging dashes & smoke bombs
    {
      id: 'cr_b2_left',
      x: 2220,
      y: 446,
      baseX: 2220,
      baseY: 446,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
    {
      id: 'cr_b2_mid',
      x: 2626,
      y: 382,
      baseX: 2626,
      baseY: 382,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
    {
      id: 'cr_b2_right',
      x: 3030,
      y: 446,
      baseX: 3030,
      baseY: 446,
      width: pw,
      height: ph,
      spriteKey: 'control_room_platform',
      dx: 0,
      dy: 0,
    },
  ];
}

function buildControlRoomCrates(): CrateSim[] {
  const groundY = getConfig('groundY');
  return makeCrates('l5', [
    // Opening run-in crates (0 -> 420)
    {x: 170, y: groundY, coins: 8, weaponDrop: 'wrench'},
    {x: 290, y: groundY, coins: 8, weaponDrop: 'flare'},
    // Boss 1 arena side crates
    {x: 650, y: 448, coins: 8, weaponDrop: 'nailGun'},
    {x: 1460, y: 448, coins: 8, weaponDrop: 'wrench'},
    // Intermission corridor crates (1700 -> 2120)
    {x: 1810, y: groundY, coins: 10, weaponDrop: 'flare'},
    {x: 1940, y: groundY, coins: 10, weaponDrop: 'nailGun'},
    // Boss 2 arena side crates
    {x: 2350, y: 446, coins: 9, weaponDrop: 'wrench'},
    {x: 3160, y: 446, coins: 9, weaponDrop: 'flare'},
  ]);
}

function buildL5Checkpoints(): CheckpointSim[] {
  return makeCheckpoints('l5', [
    {x: 370, waveIndex: 0}, // Checkpoint 1: before Boss 1
    {x: 2040, waveIndex: 1}, // Checkpoint 2: before Boss 2
  ]);
}

function buildL5DummySecretChamber(claimedRelics: string[]): SecretChamberDef {
  // Control room is a pure double-boss arena; tuck an already-revealed dummy chamber safely out of play
  return {
    ...makeSecretChamber(
      {
        id: 'l5_none',
        relicId: 'relic_l4_dam',
        x: -9999,
        y: -9999,
        width: 10,
        height: 10,
        entranceKind: 'hidden_ledge',
        clueKind: 'brass_sparks',
        relicX: -9999,
        relicY: -9999,
        coinsX: [],
        coinsY: -9999,
        healthX: -9999,
        healthY: -9999,
        ammoX: -9999,
        ammoY: -9999,
        ammoWeapon: 'wrench',
      },
      claimedRelics,
    ),
    revealed: true,
    shroudAlpha: 0,
    relicCollected: true,
    visitedBannerShown: true,
  };
}
