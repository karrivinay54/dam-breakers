// tslint:disable
/* eslint-disable */
import React, {useEffect, useRef, useState} from 'react';
import {SpriteAnimationState, SpriteRenderer} from './SpriteRenderer';
import {getConfig, THEME} from './constants';
import {
  BAND_FIGHTER_SPRITE_CONFIGS,
  BAND_LEADER_SPRITE_CONFIGS,
  CAMPFIRE_SPRITE_CONFIGS,
  CUTSCENE_SCENES,
  CUTSCENES,
  CutsceneActorBeat,
  CutsceneEmotion,
  CutsceneId,
  CutsceneSpriteId,
  GUARD_SPRITE_CONFIGS,
  SPEAKER_BADGE_STYLES,
  TARA_SPRITE_CONFIGS,
  VEER_SPRITE_CONFIGS,
  WATER_WARDEN_SPRITE_CONFIGS,
} from './gameData';
import {
  clamp,
  drawAsset,
  drawBackground,
  gameAudio,
  prepareCanvas,
} from './utils/helper';

interface ActorRuntime {
  id: string;
  spriteId: CutsceneSpriteId;
  x: number; // normalized 0..1 of STAGE_W
  fromX: number;
  targetX: number;
  yOffset: number;
  scale: number;
  facing: 1 | -1;
  settledFacing: 1 | -1;
  moveAction: 'run' | 'walk' | 'dash';
  settledAction: string;
  travelSec: number;
  travelElapsed: number;
  emotion: CutsceneEmotion;
  emotionPop: number;
  hopTimer: number;
  hopDuration: number;
  shakeTimer: number;
  hurtTint: boolean;
  isSpeaking: boolean;
  dustTimer: number;
  animState: SpriteAnimationState;
}

interface CutsceneDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  ttl: number;
  maxTtl: number;
}

interface CutsceneWindStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface CutsceneWaterSpray {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  ttl: number;
  maxTtl: number;
}

interface AnimatedCutsceneProps {
  cutsceneId: CutsceneId;
  beatIndex: number;
  assets: Record<string, HTMLImageElement | null>;
  showTouchControls: boolean;
  advanceHandlerRef?: React.MutableRefObject<(() => void) | null>;
  onAdvance: () => void;
  onSkip: () => void;
}

const STAGE_W = 1280;
const STAGE_H = 720;
const STAGE_GROUND_Y = 588;
const CHARS_PER_SEC = 48;

function getSpriteHeightForId(spriteId: CutsceneSpriteId): number {
  switch (spriteId) {
    case 'tara_npc':
      return getConfig('assetTaraHeight');
    case 'band_leader':
      return getConfig('assetBandLeaderHeight');
    case 'water_warden':
      return getConfig('assetWaterWardenHeight');
    case 'band_fighter':
      return getConfig('assetBandFighterHeight');
    case 'dam_guard':
      return getConfig('assetGuardHeight');
    default:
      return getConfig('assetVeerHeight');
  }
}

function getSpriteBoxWidthForId(spriteId: CutsceneSpriteId): number {
  switch (spriteId) {
    case 'tara_npc':
      return 104;
    case 'band_leader':
      return 134;
    case 'water_warden':
      return 106;
    case 'band_fighter':
      return getConfig('assetBandFighterBoxWidth');
    case 'dam_guard':
      return getConfig('assetGuardBoxWidth');
    default:
      return getConfig('assetVeerBoxWidth');
  }
}

export function AnimatedCutscene({
  cutsceneId,
  beatIndex,
  assets,
  showTouchControls,
  advanceHandlerRef,
  onAdvance,
  onSkip,
}: AnimatedCutsceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);

  const beats = CUTSCENES[cutsceneId];
  const safeBeatIdx = clamp(beatIndex, 0, Math.max(0, beats.length - 1));
  const beat = beats[safeBeatIdx];
  const sceneMeta = CUTSCENE_SCENES[cutsceneId];
  const styleInfo = SPEAKER_BADGE_STYLES[beat.speaker];
  const isNarrator = beat.speaker === 'Narrator';

  // Typewriter reveal state
  const [visibleChars, setVisibleChars] = useState(0);
  const [dockBubbleBelow, setDockBubbleBelow] = useState(false);
  const dockBubbleBelowRef = useRef(false);
  const visibleCharsRef = useRef(0);
  const fullTextLenRef = useRef(beat.text.length);
  fullTextLenRef.current = beat.text.length;

  // Sprite renderers initialized once
  const renderersRef = useRef<Record<CutsceneSpriteId, SpriteRenderer> | null>(
    null,
  );
  const campfireRendererRef = useRef<SpriteRenderer | null>(null);
  if (!renderersRef.current) {
    renderersRef.current = {
      veer_hero: new SpriteRenderer(VEER_SPRITE_CONFIGS),
      tara_npc: new SpriteRenderer(TARA_SPRITE_CONFIGS),
      band_fighter: new SpriteRenderer(BAND_FIGHTER_SPRITE_CONFIGS),
      band_leader: new SpriteRenderer(BAND_LEADER_SPRITE_CONFIGS),
      water_warden: new SpriteRenderer(WATER_WARDEN_SPRITE_CONFIGS),
      dam_guard: new SpriteRenderer(GUARD_SPRITE_CONFIGS),
    };
  }
  if (!campfireRendererRef.current) {
    campfireRendererRef.current = new SpriteRenderer(CAMPFIRE_SPRITE_CONFIGS);
  }

  // Runtime mutable animation refs
  const actorsRef = useRef<ActorRuntime[]>([]);
  const prevCutsceneIdRef = useRef<CutsceneId | null>(null);
  const beatElapsedRef = useRef(0);
  const totalTimeRef = useRef(0);
  const dustRef = useRef<CutsceneDust[]>([]);
  const windRef = useRef<CutsceneWindStreak[]>([]);
  const sprayRef = useRef<CutsceneWaterSpray[]>([]);
  const campfireStateRef = useRef<SpriteAnimationState>({
    currentAction: 'other',
    currentFrame: 0,
    timer: 0,
  });
  const typingAccumRef = useRef(0);
  const lastSoundCharRef = useRef(0);
  const beatRef = useRef(beat);
  beatRef.current = beat;
  const assetsRef = useRef(assets);
  assetsRef.current = assets;
  const sceneMetaRef = useRef(sceneMeta);
  sceneMetaRef.current = sceneMeta;

  // Initialize wind streaks once
  if (windRef.current.length === 0) {
    for (let i = 0; i < 28; i++) {
      windRef.current.push({
        x: Math.random() * STAGE_W,
        y: 30 + Math.random() * (STAGE_H - 130),
        len: 52 + Math.random() * 118,
        speed: 620 + Math.random() * 440,
        alpha: 0.25 + Math.random() * 0.45,
      });
    }
  }

  // Retarget actors cleanly whenever cutsceneId or beatIndex changes
  useEffect(() => {
    const sameScene = prevCutsceneIdRef.current === cutsceneId;
    prevCutsceneIdRef.current = cutsceneId;
    beatElapsedRef.current = 0;
    typingAccumRef.current = 0;
    visibleCharsRef.current = 0;
    lastSoundCharRef.current = 0;
    setVisibleChars(0);

    const existingMap = new Map<string, ActorRuntime>();
    if (sameScene) {
      for (const a of actorsRef.current) {
        existingMap.set(a.id, a);
      }
    } else {
      dustRef.current = [];
    }

    const nextActors: ActorRuntime[] = beat.actors.map((cfg: CutsceneActorBeat) => {
      const prev = existingMap.get(cfg.id);
      const startX = prev ? prev.x : cfg.startX;
      const dist = Math.abs(cfg.targetX - startX);
      const travelSec =
        dist > 0.01 ? Math.max(0.18, cfg.travelSec ?? 0.55) : 0;
      const moveAction = cfg.moveAction ?? 'walk';
      const movingNow = travelSec > 0;
      const travelFacing: 1 | -1 =
        dist > 0.01 ? (cfg.targetX >= startX ? 1 : -1) : cfg.facing;

      const renderer = renderersRef.current?.[cfg.spriteId];
      const desiredAction = renderer
        ? renderer.resolveAction(movingNow ? moveAction : cfg.action, 'idle')
        : 'idle';

      return {
        id: cfg.id,
        spriteId: cfg.spriteId,
        x: startX,
        fromX: startX,
        targetX: cfg.targetX,
        yOffset: cfg.yOffset ?? 0,
        scale: cfg.scale ?? 1,
        facing: travelFacing,
        settledFacing: cfg.facing,
        moveAction,
        settledAction: cfg.action,
        travelSec,
        travelElapsed: 0,
        emotion: cfg.emotion ?? null,
        emotionPop: cfg.emotion ? 0 : 1,
        hopTimer: cfg.hop ? 0.36 : 0,
        hopDuration: 0.36,
        shakeTimer: cfg.shake ? 0.38 : 0,
        hurtTint: Boolean(cfg.hurtTint),
        isSpeaking: Boolean(cfg.isSpeaking),
        dustTimer: 0,
        animState:
          prev && !movingNow && prev.animState.currentAction === desiredAction
            ? prev.animState
            : {currentAction: desiredAction, currentFrame: 0, timer: 0},
      };
    });

    actorsRef.current = nextActors;
  }, [cutsceneId, safeBeatIdx, beat]);

  // Unified advance handler (completes typewriter first, otherwise advances beat)
  const handleAdvanceAction = () => {
    if (visibleCharsRef.current < fullTextLenRef.current) {
      visibleCharsRef.current = fullTextLenRef.current;
      setVisibleChars(fullTextLenRef.current);
      gameAudio.playHoverMicroTone();
      return;
    }
    onAdvance();
  };
  const handleAdvanceActionRef = useRef(handleAdvanceAction);
  handleAdvanceActionRef.current = handleAdvanceAction;

  useEffect(() => {
    if (!advanceHandlerRef) return;
    advanceHandlerRef.current = () => handleAdvanceActionRef.current();
    return () => {
      advanceHandlerRef.current = null;
    };
  }, [advanceHandlerRef]);

  // Main Canvas Animation Loop (60fps, crisp pixel rendering, independent of game loop)
  useEffect(() => {
    let raf = 0;
    let lastTs = 0;

    const tick = (ts: number) => {
      const rawDt = lastTs === 0 ? 1 / 60 : (ts - lastTs) / 1000;
      lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));
      totalTimeRef.current += dt;
      beatElapsedRef.current += dt;

      // Advance typewriter text smoothly
      if (visibleCharsRef.current < fullTextLenRef.current) {
        typingAccumRef.current += dt * CHARS_PER_SEC;
        const nextCount = Math.min(
          fullTextLenRef.current,
          Math.floor(typingAccumRef.current),
        );
        if (nextCount > visibleCharsRef.current) {
          visibleCharsRef.current = nextCount;
          setVisibleChars(nextCount);
          if (nextCount - lastSoundCharRef.current >= 4) {
            lastSoundCharRef.current = nextCount;
            gameAudio.playTone({
              type: 'square',
              freq:
                beatRef.current.speaker === 'Tara'
                  ? 640
                  : beatRef.current.speaker === 'Veer'
                    ? 460
                    : beatRef.current.speaker === 'Water Warden'
                      ? 300
                      : 370,
              dur: 0.022,
              gain: 0.016,
            });
          }
        }
      }

      const meta = sceneMetaRef.current;
      const renderers = renderersRef.current;
      const curBeat = beatRef.current;

      // Update campfire animation
      if (meta.campfires && meta.campfires.length > 0 && campfireRendererRef.current) {
        campfireStateRef.current = campfireRendererRef.current.getNextState(
          campfireStateRef.current,
          dt,
        );
      }

      // Update wind streaks
      if (meta.hasWind) {
        for (const st of windRef.current) {
          st.x -= st.speed * dt;
          if (st.x + st.len < -30) {
            st.x = STAGE_W + Math.random() * 120;
            st.y = 30 + Math.random() * (STAGE_H - 130);
          }
        }
      }

      // Update rushing water spray particles on Ending 2 (Open Gates)
      if (meta.hasWaterSpray) {
        if (Math.random() < 0.72) {
          sprayRef.current.push({
            x: Math.random() * STAGE_W * 0.4 - 40,
            y: STAGE_GROUND_Y + Math.random() * 34 - 16,
            vx: 380 + Math.random() * 340,
            vy: -90 - Math.random() * 140,
            size: 6 + Math.random() * 8,
            color:
              Math.random() < 0.45
                ? '#ecfeff'
                : Math.random() < 0.75
                  ? '#67e8f9'
                  : '#14b8a6',
            ttl: 0.75 + Math.random() * 0.45,
            maxTtl: 1.2,
          });
        }
        for (let i = sprayRef.current.length - 1; i >= 0; i--) {
          const sp = sprayRef.current[i];
          sp.ttl -= dt;
          if (sp.ttl <= 0) {
            sprayRef.current.splice(i, 1);
            continue;
          }
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vy += 260 * dt;
        }
      }

      // Update actors
      for (const a of actorsRef.current) {
        const renderer = renderers?.[a.spriteId];
        let moving = false;
        if (a.travelSec > 0 && a.travelElapsed < a.travelSec) {
          moving = true;
          a.travelElapsed = Math.min(a.travelSec, a.travelElapsed + dt);
          const p = a.travelElapsed / a.travelSec;
          const eased = 1 - Math.pow(1 - p, 2); // crisp ease-out arrival
          a.x = a.fromX + (a.targetX - a.fromX) * eased;

          // Footstep dust puffs
          a.dustTimer -= dt;
          if (a.dustTimer <= 0) {
            a.dustTimer = a.moveAction === 'dash' ? 0.05 : 0.14;
            dustRef.current.push({
              x: a.x * STAGE_W - a.facing * 18,
              y: STAGE_GROUND_Y - a.yOffset - 2,
              vx: -a.facing * (35 + Math.random() * 45),
              vy: -25 - Math.random() * 35,
              size: a.moveAction === 'dash' ? 9 : 6,
              color:
                meta.atmosphere === 'canal'
                  ? '#94a3b8'
                  : meta.atmosphere === 'dam_top'
                    ? '#cbd5e1'
                    : meta.atmosphere === 'camp'
                      ? '#a8a29e'
                      : '#e2a86b',
              ttl: 0.28,
              maxTtl: 0.28,
            });
          }

          if (a.travelElapsed >= a.travelSec) {
            moving = false;
            a.x = a.targetX;
            a.facing = a.settledFacing;
            if (renderer) {
              const targetAct = renderer.resolveAction(a.settledAction, 'idle');
              if (a.animState.currentAction !== targetAct) {
                a.animState = {currentAction: targetAct, currentFrame: 0, timer: 0};
              }
            }
          }
        } else {
          a.x = a.targetX;
          a.facing = a.settledFacing;
        }

        if (a.hopTimer > 0) a.hopTimer = Math.max(0, a.hopTimer - dt);
        if (a.shakeTimer > 0) a.shakeTimer = Math.max(0, a.shakeTimer - dt);
        if (a.emotion && a.emotionPop < 1) {
          a.emotionPop = Math.min(1, a.emotionPop + dt * 5.2);
        }

        if (renderer) {
          if (moving) {
            const moveKey = renderer.resolveAction(a.moveAction, 'walk');
            if (a.animState.currentAction !== moveKey) {
              a.animState = {currentAction: moveKey, currentFrame: 0, timer: 0};
            }
          }
          a.animState = renderer.getNextState(a.animState, dt);
        }
      }

      // Update dust puffs
      for (let i = dustRef.current.length - 1; i >= 0; i--) {
        const d = dustRef.current[i];
        d.ttl -= dt;
        if (d.ttl <= 0) {
          dustRef.current.splice(i, 1);
          continue;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 120 * dt;
      }

      // --- Render Canvas Frame ---
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        prepareCanvas(ctx, STAGE_W, STAGE_H);
        ctx.imageSmoothingEnabled = false;

        const imgMap = assetsRef.current;
        const t = totalTimeRef.current;
        const isCanal = meta.atmosphere === 'canal';
        const isCamp = meta.atmosphere === 'camp';
        const isDamTop = meta.atmosphere === 'dam_top';
        const isControlRoom = meta.atmosphere === 'control_room';
        const isCouncil = meta.atmosphere === 'council';
        const isFlood = meta.atmosphere === 'flood';

        // 1. Level Environment Backdrop (subtle slow cinematic drift; keep endings clean full-frame)
        const bgDrift = isCouncil || isFlood ? 0 : Math.sin(t * 0.22) * 28;
        drawBackground(
          ctx,
          imgMap[meta.bgKey],
          STAGE_W,
          STAGE_H,
          isCanal
            ? '#111827'
            : isCamp
              ? '#131129'
              : isDamTop || isControlRoom
                ? '#1e293b'
                : THEME.colors.skyDeepPlum,
          bgDrift === 0 ? 0 : bgDrift + 60,
          0,
        );

        // 2. Atmospheric Lighting Overlay matching scene mood
        const mood = ctx.createLinearGradient(0, 0, 0, STAGE_H);
        if (isCanal) {
          mood.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
          mood.addColorStop(0.65, 'rgba(14, 48, 60, 0.16)');
          mood.addColorStop(1, 'rgba(8, 28, 36, 0.42)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
          // Warm flickering lantern pools along canal wall
          const pulse = 0.85 + Math.sin(t * 5.0) * 0.15;
          for (const lx of [210, 640, 1070]) {
            const lg = ctx.createRadialGradient(lx, 300, 12, lx, 300, 190);
            lg.addColorStop(0, `rgba(251, 191, 36, ${(0.22 * pulse).toFixed(3)})`);
            lg.addColorStop(0.6, `rgba(217, 119, 6, ${(0.08 * pulse).toFixed(3)})`);
            lg.addColorStop(1, 'rgba(217, 119, 6, 0)');
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lx, 300, 190, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (isCamp) {
          mood.addColorStop(0, 'rgba(15, 16, 42, 0.32)');
          mood.addColorStop(0.6, 'rgba(30, 18, 26, 0.18)');
          mood.addColorStop(1, 'rgba(20, 11, 24, 0.42)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        } else if (isControlRoom) {
          mood.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
          mood.addColorStop(0.55, 'rgba(244, 163, 64, 0.08)');
          mood.addColorStop(1, 'rgba(15, 23, 42, 0.34)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        } else if (isCouncil) {
          mood.addColorStop(0, 'rgba(255, 224, 130, 0.1)');
          mood.addColorStop(0.6, 'rgba(20, 184, 166, 0.05)');
          mood.addColorStop(1, 'rgba(20, 11, 24, 0.2)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        } else if (isFlood) {
          mood.addColorStop(0, 'rgba(30, 41, 59, 0.16)');
          mood.addColorStop(0.6, 'rgba(14, 116, 144, 0.1)');
          mood.addColorStop(1, 'rgba(8, 32, 50, 0.32)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        } else if (isDamTop) {
          mood.addColorStop(0, 'rgba(30, 41, 59, 0.18)');
          mood.addColorStop(0.45, 'rgba(251, 191, 36, 0.12)');
          mood.addColorStop(1, 'rgba(15, 23, 42, 0.28)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        } else {
          mood.addColorStop(0, 'rgba(244, 163, 64, 0.12)');
          mood.addColorStop(0.55, 'rgba(217, 107, 82, 0.08)');
          mood.addColorStop(1, 'rgba(38, 20, 44, 0.26)');
          ctx.fillStyle = mood;
          ctx.fillRect(0, 0, STAGE_W, STAGE_H);
        }

        // 3. L4 Outro Glowing Arched Control-Room Doorway Silhouette (far right mid-ground)
        if (meta.hasControlRoomDoor) {
          const dx = Math.round(STAGE_W * 0.825);
          const dy = STAGE_GROUND_Y - 28;
          const dw = 124;
          const dh = 186;
          const glowPulse = 0.8 + Math.sin(t * 4.5) * 0.2;

          // Radiant doorway bloom
          const dg = ctx.createRadialGradient(
            dx,
            dy - dh * 0.45,
            16,
            dx,
            dy - dh * 0.45,
            175,
          );
          dg.addColorStop(0, `rgba(255, 230, 140, ${(0.55 * glowPulse).toFixed(3)})`);
          dg.addColorStop(0.5, `rgba(94, 234, 212, ${(0.24 * glowPulse).toFixed(3)})`);
          dg.addColorStop(1, 'rgba(20, 184, 166, 0)');
          ctx.fillStyle = dg;
          ctx.beginPath();
          ctx.arc(dx, dy - dh * 0.45, 175, 0, Math.PI * 2);
          ctx.fill();

          // Dark steel bunker arch framing glowing doorway
          ctx.save();
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(dx - dw / 2 - 18, dy);
          ctx.lineTo(dx - dw / 2 - 18, dy - dh + 42);
          ctx.arc(dx, dy - dh + 42, dw / 2 + 18, Math.PI, 0);
          ctx.lineTo(dx + dw / 2 + 18, dy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Inner glowing arched entrance
          const innerGrad = ctx.createLinearGradient(0, dy - dh, 0, dy);
          innerGrad.addColorStop(0, '#fef08a');
          innerGrad.addColorStop(0.6, '#5eead4');
          innerGrad.addColorStop(1, '#0f766e');
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(dx - dw / 2 + 8, dy);
          ctx.lineTo(dx - dw / 2 + 8, dy - dh + 52);
          ctx.arc(dx, dy - dh + 52, dw / 2 - 8, Math.PI, 0);
          ctx.lineTo(dx + dw / 2 - 8, dy);
          ctx.closePath();
          ctx.fill();

          // Steel rim rivets
          ctx.fillStyle = '#ffd166';
          ctx.fillRect(dx - 38, dy - dh + 8, 76, 12);
          ctx.font = `900 11px ${THEME.fontFamily}`;
          ctx.textAlign = 'center';
          ctx.fillStyle = '#140b18';
          ctx.fillText('CTRL', dx, dy - dh + 18);
          ctx.restore();
        }

        // 4. Tiled Ground Strip
        const tileW = isCanal
          ? getConfig('assetCanalTileWidth')
          : isCamp
            ? getConfig('assetCampTileWidth')
            : isControlRoom
              ? getConfig('assetControlRoomTileWidth')
              : isDamTop || isFlood
                ? getConfig('assetDamTopTileWidth')
                : getConfig('assetStreetTileWidth');
        const tileH = isCanal
          ? getConfig('assetCanalTileHeight')
          : isCamp
            ? getConfig('assetCampTileHeight')
            : isControlRoom
              ? getConfig('assetControlRoomTileHeight')
              : isDamTop || isFlood
                ? getConfig('assetDamTopTileHeight')
                : getConfig('assetStreetTileHeight');
        if (isDamTop || isFlood || isControlRoom) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, STAGE_GROUND_Y + tileH - 18, STAGE_W, STAGE_H - STAGE_GROUND_Y);
        }
        const tileImg = imgMap[meta.groundTileKey];
        for (let tx = 0; tx < STAGE_W + tileW; tx += tileW) {
          drawAsset(ctx, tileImg, tx, STAGE_GROUND_Y - 8, tileW + 1, tileH, (c) => {
            c.fillStyle = isDamTop || isFlood || isControlRoom ? '#475569' : '#9e4736';
            c.fillRect(tx, STAGE_GROUND_Y - 8, tileW + 1, tileH);
          });
        }

        // 5. Campfire Props (L3 Dry Well Camp)
        if (meta.campfires && meta.campfires.length > 0) {
          const cfSize = 110;
          const cfW = Math.round(cfSize * 1.024);
          for (const fxNorm of meta.campfires) {
            const fx = fxNorm * STAGE_W;
            const fy = STAGE_GROUND_Y;
            const pulse = 0.85 + Math.sin(t * 10 + fx) * 0.15;
            const fg = ctx.createRadialGradient(fx, fy - 42, 12, fx, fy - 42, 195 * pulse);
            fg.addColorStop(0, `rgba(255, 209, 102, ${(0.42 * pulse).toFixed(3)})`);
            fg.addColorStop(0.5, `rgba(249, 115, 22, ${(0.2 * pulse).toFixed(3)})`);
            fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(fx, fy - 42, Math.max(0, 195 * pulse), 0, Math.PI * 2);
            ctx.fill();

            campfireRendererRef.current?.draw(
              ctx,
              campfireStateRef.current,
              fx - cfW / 2,
              fy - cfSize + 14,
              cfW,
              cfSize,
              imgMap,
              false,
            );
          }
        }

        // 6. Footstep Dust Puffs
        for (const d of dustRef.current) {
          ctx.save();
          ctx.globalAlpha = clamp(d.ttl / d.maxTtl, 0, 1) * 0.8;
          ctx.fillStyle = d.color;
          ctx.fillRect(Math.round(d.x - d.size / 2), Math.round(d.y - d.size / 2), d.size, d.size);
          ctx.restore();
        }

        // 7. Sort actors so mid-ground smaller actors sit behind foreground heroes
        const sortedActors = [...actorsRef.current].sort(
          (a, b) => (a.scale ?? 1) - (b.scale ?? 1),
        );

        let speakerScreenX = STAGE_W * 0.5;
        let speakerHeadY = STAGE_GROUND_Y - 170;
        let foundSpeaker = false;

        for (const a of sortedActors) {
          const renderer = renderers?.[a.spriteId];
          if (!renderer) continue;

          const baseH = getSpriteHeightForId(a.spriteId) * 1.18 * a.scale;
          const baseW = getSpriteBoxWidthForId(a.spriteId) * 1.18 * a.scale;
          const hopNorm =
            a.hopTimer > 0 ? Math.sin((a.hopTimer / a.hopDuration) * Math.PI) : 0;
          const hopY = hopNorm * 32 * a.scale;
          const talkBob =
            a.isSpeaking && visibleCharsRef.current < fullTextLenRef.current
              ? Math.abs(Math.sin(t * 22)) * 5
              : 0;
          const shakeX =
            a.shakeTimer > 0 ? Math.sin(a.shakeTimer * 70) * 6 : 0;

          const ax = a.x * STAGE_W + shakeX;
          const ay = STAGE_GROUND_Y - a.yOffset - hopY - talkBob;

          // Contact shadow grounded directly on street/bridge floor
          const shScale = clamp(1 - hopY / 110, 0.55, 1) * a.scale;
          ctx.save();
          ctx.fillStyle = 'rgba(20, 11, 24, 0.42)';
          ctx.beginPath();
          ctx.ellipse(
            ax,
            STAGE_GROUND_Y - a.yOffset + 4,
            Math.max(0, 38 * shScale),
            Math.max(0, 9 * shScale),
            0,
            0,
            Math.PI * 2,
          );
          ctx.fill();
          ctx.restore();

          // Optional speaking spotlight subtle halo behind speaker
          if (a.isSpeaking) {
            ctx.save();
            const halo = ctx.createRadialGradient(
              ax,
              ay - baseH * 0.52,
              10,
              ax,
              ay - baseH * 0.52,
              baseH * 0.72,
            );
            halo.addColorStop(0, 'rgba(255, 244, 222, 0.2)');
            halo.addColorStop(1, 'rgba(255, 244, 222, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(ax, ay - baseH * 0.52, Math.max(0, baseH * 0.72), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            speakerScreenX = ax;
            speakerHeadY = ay - baseH;
            foundSpeaker = true;
          }

          ctx.save();
          if (a.hurtTint) {
            try {
              ctx.filter = 'sepia(0.35) saturate(1.5) brightness(1.08)';
            } catch {
              // Ignore filter unsupported
            }
          }
          renderer.draw(
            ctx,
            a.animState,
            ax - baseW / 2,
            ay - baseH + 8,
            baseW,
            baseH,
            imgMap,
            a.facing === -1,
          );
          ctx.restore();

          // Emotion Pop Icon above actor's head
          if (a.emotion) {
            const popScale =
              a.emotionPop < 0.7
                ? (a.emotionPop / 0.7) * 1.25
                : 1.25 - ((a.emotionPop - 0.7) / 0.3) * 0.25;
            const emY =
              ay - baseH - 18 + Math.sin(t * 7 + ax * 0.02) * 3;
            ctx.save();
            ctx.translate(ax, emY);
            ctx.scale(popScale * a.scale, popScale * a.scale);

            ctx.fillStyle =
              a.emotion === '!'
                ? '#ffd166'
                : a.emotion === '?'
                  ? '#5eead4'
                  : a.emotion === 'bolt'
                    ? '#fb7185'
                    : '#fef08a';
            ctx.strokeStyle = THEME.colors.inkDark;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, -6, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.font = `900 18px ${THEME.fontFamily}`;
            ctx.textAlign = 'center';
            ctx.fillStyle = THEME.colors.inkDark;
            const glyph =
              a.emotion === 'bolt'
                ? '⚡'
                : a.emotion === 'spark'
                  ? '✦'
                  : a.emotion;
            ctx.fillText(glyph, 0, 1);
            ctx.restore();
          }
        }

        // 8. L3 Outro Betrayal: Snatched Dam-Map Scroll arcing from Tara -> Band Leader!
        if (curBeat.stealScroll) {
          const p = clamp((beatElapsedRef.current - 0.12) / 0.78, 0, 1);
          const eased = 1 - Math.pow(1 - p, 2);
          const sx = STAGE_W * (0.33 + (0.68 - 0.33) * eased);
          const sy =
            STAGE_GROUND_Y -
            118 -
            Math.sin(p * Math.PI) * 98;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(p * Math.PI * 2.5);
          // Warm parchment scroll + crimson wax seal
          ctx.fillStyle = '#fef3c7';
          ctx.strokeStyle = THEME.colors.inkDark;
          ctx.lineWidth = 3;
          ctx.fillRect(-20, -9, 40, 18);
          ctx.strokeRect(-20, -9, 40, 18);
          ctx.fillStyle = '#d97706';
          ctx.fillRect(-22, -11, 6, 22);
          ctx.fillRect(16, -11, 6, 22);
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 9. Wind Streaks on Dam Top Cutscenes
        if (meta.hasWind) {
          ctx.save();
          for (const st of windRef.current) {
            ctx.strokeStyle = `rgba(224, 242, 254, ${st.alpha.toFixed(2)})`;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x - st.len, st.y + 8);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 9.5 Rushing turquoise water spray across bottom edge (Ending 2: Open Gates)
        if (meta.hasWaterSpray) {
          ctx.save();
          const waveBaseY = STAGE_H - 54;
          for (let wx = 0; wx < STAGE_W; wx += 24) {
            const wh = Math.sin(t * 9 + wx * 0.04) * 10;
            ctx.fillStyle = 'rgba(20, 184, 166, 0.58)';
            ctx.fillRect(wx, waveBaseY + wh, 26, STAGE_H - waveBaseY + 20);
            ctx.fillStyle = 'rgba(103, 232, 249, 0.72)';
            ctx.fillRect(wx, waveBaseY + wh - 4, 22, 6);
          }
          for (const sp of sprayRef.current) {
            ctx.globalAlpha = clamp(sp.ttl / sp.maxTtl, 0, 1);
            ctx.fillStyle = sp.color;
            ctx.fillRect(
              Math.round(sp.x - sp.size / 2),
              Math.round(sp.y - sp.size / 2),
              sp.size,
              sp.size,
            );
          }
          ctx.restore();
        }

        // Subtle dark letterbox gradient top & bottom for polish
        const topV = ctx.createLinearGradient(0, 0, 0, 90);
        topV.addColorStop(0, 'rgba(20, 11, 24, 0.55)');
        topV.addColorStop(1, 'rgba(20, 11, 24, 0)');
        ctx.fillStyle = topV;
        ctx.fillRect(0, 0, STAGE_W, 90);

        const botV = ctx.createLinearGradient(0, STAGE_H - 90, 0, STAGE_H);
        botV.addColorStop(0, 'rgba(20, 11, 24, 0)');
        botV.addColorStop(1, 'rgba(20, 11, 24, 0.65)');
        ctx.fillStyle = botV;
        ctx.fillRect(0, STAGE_H - 90, STAGE_W, 90);

        // Position anchored speech bubble safely inside viewport bounds!
        if (stageRef.current) {
          const rect = stageRef.current.getBoundingClientRect();
          const stageW = Math.max(1, rect.width);
          const stageH = Math.max(1, rect.height);
          const shouldDock = stageH < 305;
          if (shouldDock !== dockBubbleBelowRef.current) {
            dockBubbleBelowRef.current = shouldDock;
            setDockBubbleBelow(shouldDock);
          }

          if (bubbleRef.current && foundSpeaker) {
            const anchorPxX = (speakerScreenX / STAGE_W) * stageW;
            if (shouldDock) {
              if (tailRef.current) {
                const bRect = bubbleRef.current.getBoundingClientRect();
                const bw = Math.max(1, bRect.width || stageW);
                const tailLocalX = clamp(
                  anchorPxX - (bRect.left - rect.left),
                  22,
                  Math.max(22, bw - 22),
                );
                tailRef.current.style.left = `${Math.round(tailLocalX)}px`;
              }
            } else {
              const bRect = bubbleRef.current.getBoundingClientRect();
              const bw = bRect.width || Math.min(stageW * 0.84, 380);
              const bh = bRect.height || 86;
              const anchorPxY = (speakerHeadY / STAGE_H) * stageH;

              const minLeft = 10;
              const maxLeft = Math.max(minLeft, stageW - bw - 10);
              const leftPx = clamp(anchorPxX - bw / 2, minLeft, maxLeft);

              // Place cleanly above head, clamped below top bar (56px) & above bottom edge
              const idealTop = anchorPxY - bh - 34;
              const topPx = clamp(idealTop, 56, Math.max(56, stageH - bh - 18));

              bubbleRef.current.style.left = `${Math.round(leftPx)}px`;
              bubbleRef.current.style.top = `${Math.round(topPx)}px`;

              if (tailRef.current) {
                const tailLocalX = clamp(
                  anchorPxX - leftPx,
                  20,
                  Math.max(20, bw - 20),
                );
                tailRef.current.style.left = `${Math.round(tailLocalX)}px`;
              }
            }
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const displayedText = beat.text.slice(0, visibleChars);
  const isTyping = visibleChars < beat.text.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Animated story cutscene"
      data-playground-modal="true"
      onClick={handleAdvanceAction}
      className="fixed inset-0 z-[60] bg-[#140b18] flex flex-col items-center justify-center gap-3 p-1.5 sm:p-3 select-none cursor-pointer touch-auto overflow-hidden">
      {/* Top-Left Compact Beat Indicator (pinned safely inside viewport) */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-30 flex items-center gap-2 px-2.5 py-1 rounded bg-[#140b18]/90 border-2 border-[#f4a340]/80 shadow-[0_2px_0_#09050c]">
        <div className="flex items-center gap-1">
          {beats.map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2 rounded-sm border border-[#140b18] ${
                i <= safeBeatIdx ? 'bg-[#ffd166]' : 'bg-[#48213e]'
              }`}
            />
          ))}
        </div>
        <span className="text-[10px] sm:text-xs font-bold text-[#ffd166] tabular-nums">
          {safeBeatIdx + 1} / {beats.length}
        </span>
      </div>

      {/* Top-Right Prominent SKIP Button (pinned safely inside viewport) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSkip();
        }}
        className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-30 min-h-[44px] min-w-[78px] px-3.5 py-2 rounded bg-[#ffd166] text-[#140b18] font-bold text-xs sm:text-sm pixel-btn flex items-center justify-center cursor-pointer">
        <span>SKIP</span>
      </button>

      <div
        ref={stageRef}
        className="relative max-w-[1280px] max-h-[720px] flex items-center justify-center overflow-hidden rounded-lg border-[3px] border-[#f4a340] shadow-[0_6px_0_#09050c] bg-[#26142c]"
        style={{
          aspectRatio: `${STAGE_W} / ${STAGE_H}`,
          width: `min(100%, calc(100dvh * ${STAGE_W} / ${STAGE_H}))`,
        }}>
        <canvas
          ref={canvasRef}
          width={STAGE_W}
          height={STAGE_H}
          className="w-full h-full block"
          style={{imageRendering: 'pixelated'}}
        />

        {/* Floating Speech Bubble anchored above speaking actor (desktop & landscape) */}
        {!isNarrator && !dockBubbleBelow && (
          <div
            ref={bubbleRef}
            className="pointer-events-none absolute z-10 max-w-[min(86vw,440px)] min-w-[180px] sm:min-w-[230px] px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg bg-[#fff8eb] text-[#140b18] border-[3px] shadow-[0_4px_0_#140b18]"
            style={{
              borderColor: styleInfo.hexBorder,
              left: '16px',
              top: '64px',
            }}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`px-1.5 py-0.5 rounded border-2 text-[9px] sm:text-[10px] font-bold tracking-wider leading-none ${styleInfo.bg} ${styleInfo.border} ${styleInfo.text}`}>
                {styleInfo.label}
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#48213e]">
                {isTyping
                  ? '…'
                  : showTouchControls
                    ? 'TAP ▸'
                    : 'TAP / J ▸'}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs md:text-sm font-bold leading-snug text-[#140b18] min-h-[1.5em]">
              {displayedText}
            </p>
            <div
              ref={tailRef}
              className="absolute -bottom-[11px] w-4 h-4 -translate-x-1/2 rotate-45 bg-[#fff8eb] border-r-[3px] border-b-[3px]"
              style={{
                borderColor: styleInfo.hexBorder,
                left: '50%',
              }}
            />
          </div>
        )}

        {/* Narrator Parchment-Gold Caption Ribbon (overlay when stage is tall) */}
        {isNarrator && !dockBubbleBelow && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 sm:bottom-5 z-10 flex justify-center px-3">
            <div className="w-full max-w-[min(92vw,680px)] px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-lg bg-[#26142c]/95 border-[3px] border-[#fef3c7] shadow-[0_4px_0_#09050c] flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-[#48213e] border border-[#fef3c7] text-[9px] sm:text-[10px] font-bold text-[#fef3c7] tracking-widest">
                  {styleInfo.label}
                </span>
                <span className="text-[9px] sm:text-[10px] text-[#5eead4] font-bold">
                  {isTyping
                    ? '…'
                    : showTouchControls
                      ? 'Tap to continue ▸'
                      : 'Tap or press J ▸'}
                </span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-[#fef3c7] leading-snug text-center min-h-[1.8em]">
                {displayedText}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Narrow Portrait Fallback: Dock bubble cleanly BELOW stage with upward tail! */}
      {dockBubbleBelow && (
        <div
          ref={!isNarrator ? bubbleRef : undefined}
          className="relative w-full max-w-[min(92vw,440px)] px-3.5 py-2.5 rounded-lg border-[3px] shadow-[0_4px_0_#09050c]"
          style={{
            backgroundColor: isNarrator ? '#26142c' : '#fff8eb',
            borderColor: styleInfo.hexBorder,
            color: isNarrator ? '#fef3c7' : '#140b18',
          }}>
          {!isNarrator && (
            <div
              ref={tailRef}
              className="absolute -top-[10px] w-4 h-4 -translate-x-1/2 rotate-45 bg-[#fff8eb] border-l-[3px] border-t-[3px]"
              style={{
                borderColor: styleInfo.hexBorder,
                left: '50%',
              }}
            />
          )}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span
              className={`px-1.5 py-0.5 rounded border-2 text-[9px] font-bold tracking-wider leading-none ${styleInfo.bg} ${styleInfo.border} ${styleInfo.text}`}>
              {styleInfo.label}
            </span>
            <span
              className={`text-[9px] font-bold ${
                isNarrator ? 'text-[#5eead4]' : 'text-[#48213e]'
              }`}>
              {isTyping ? '…' : showTouchControls ? 'TAP ▸' : 'TAP / J ▸'}
            </span>
          </div>
          <p className="text-xs font-bold leading-snug min-h-[2.2em]">
            {displayedText}
          </p>
        </div>
      )}
    </div>
  );
}
