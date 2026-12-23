// Owner: hollow builder. Where each of the four NPCs stands in each of the four phases, and how they hold themselves there.
// Pure (no THREE, no DOM) so ?selftest=1 checks every station without a browser; scenes/hollow3d.js only walks them there.
// Every station quotes the line of floors/floor-049/npcs/*.md `daily_routine` that puts the person in that place.
// Nothing here invents a place: each one is a spot the scene already builds (the board, the counter, the hooks, the dome,
// the village gate), or the long table that npc-vela-gorn.md §1 says she works behind.
import {rect} from './hollow-layout.js';

export const PHASES = ['long_dusk_first', 'direct_noon', 'long_dusk_second', 'full_night'];

// Walking is for the short, visible moves. A station change the player cannot see, or one longer than a street,
// is taken while nobody is looking: at 60x the clock a phase lasts ~35 real seconds, far too little to cross the ridge.
export const WALK = {speed: 1.3, maxWalk: 25, maxSee: 60};
export const walks = (dist, playerDist) => dist <= WALK.maxWalk && playerDist <= WALK.maxSee;

/** The fixed points of the ridge street that both the builder and the routine need, from ridgeLots(). One source, so they cannot drift apart. */
export function ridgeSpots(RL){
  const b = RL.reserved.register, t = RL.reserved.tea;
  return {
    register: {...b, cx: (b.x0 + b.x1) / 2},
    board: {x: b.x0 + 3.6, z: RL.Z.front + 1.3},            // "今日退片": the board by the Register door
    table: {x: (b.x0 + b.x1) / 2, z: b.z1 + 1.7, w: 8, d: 1},  // npc-vela-gorn.md §1: 「在一張長桌後面核對帳、發濾片、退濾片」
    dome: RL.dome,
    tea: {...t, cx: (t.x0 + t.x1) / 2},
    counterZ: t.z0 + 13.2,                                   // the teahouse counter; Penny stands north of it
    lampRowZ: t.z0 - 0.6,                                    // the hooks outside the valley-side window
    lampX: Array.from({length: 8}, (_, i) => t.x0 + 2.2 + i * 3),
    grind: {x: RL.dome.x, z: RL.dome.z + 12.4}               // Marrie's shop, under the south side of the dome
  };
}

/** yaw that makes a rig at `from` face `to` (rigs face local +z, so yaw = atan2(dx, dz)). */
export const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

/** Every station, keyed by npc id then phase id. Built from the same pure layout the scene is built from. */
export function routine(HL, RL){
  const P = ridgeSpots(RL), xc = HL.xc, z0 = HL.hz0;
  const atTable = {x: P.table.x, z: P.table.z - 1.1};                 // behind the long table, between it and the hall door
  const atBoard = {x: P.board.x, z: P.board.z + 1.5};                 // in front of the board, looking at it
  const atMarket = {x: P.dome.x - 4, z: P.dome.z - 18};               // the open middle of the market, north half
  const atLedger = {x: P.register.cx - 1.6, z: P.table.z - 1.1};      // at the hall door, turned in for the night
  const atGrind = {x: P.grind.x + 1.2, z: P.grind.z - 0.2};           // at her wheel, facing the shop counter
  const underDome = {x: P.dome.x + 2, z: P.dome.z + 6};               // under the dyed glass, where the colour reads true
  const atCounter = {x: P.tea.cx + 0.8, z: P.counterZ - 1.9};
  // the one corridor of the teahouse floor with no table in it, so the walk to the hooks does not go through the furniture
  const teaAisle = {x: P.tea.x0 + 17, z: P.tea.z0 + 2.4};

  return {
    // 薇拉·戈恩 — npc-vela-gorn.md daily_routine
    vela: {
      // 「在燈籍所本署長桌後核發與換片」
      long_dusk_first:  {...atTable, yaw: 0, pose: 'table'},
      // 「到穹頂市集監秤…開秤鐘與收秤鐘之間她不離開市集」
      direct_noon:      {...atMarket, yaw: 0, pose: 'market'},
      // 「執行退片。當日名單由她親手寫在門口木板上，寫完會站在板前看一會兒才回屋」
      long_dusk_second: {...atBoard, yaw: face(atBoard, P.board), pose: 'board'},
      // 「獨自留在本署整理籍簿」— the hall is solid, so this is her at its door, turned to go in
      full_night:       {...atLedger, yaw: Math.PI, pose: 'ledger'}
    },
    // 瑪瑞·霍恩 — npc-marrie-hone.md daily_routine
    marrie: {
      // 「鋪子自長昏（前）一路開到全夜結束」「繼續推磨」「鋪子不關，磨聲不停」
      long_dusk_first:  {...atGrind, yaw: Math.PI, pose: 'grind'},
      // 「開秤鐘一響先停磨，把當日磨好的鏡片拿到穹頂下驗色——只有這段時間驗得準」
      direct_noon:      {...underDome, yaw: Math.PI, pose: 'checking'},
      long_dusk_second: {...atGrind, yaw: Math.PI, pose: 'grind'},
      full_night:       {...atGrind, yaw: Math.PI, pose: 'grind'}
    },
    // 裴妮 — npc-penny.md daily_routine
    penny: {
      // 「開店前備料、擦杯子」「全日最忙的 35 分鐘」「她坐在櫃台後算帳」
      long_dusk_first:  {...atCounter, yaw: 0, pose: 'counter', via: teaAisle},
      direct_noon:      {...atCounter, yaw: 0, pose: 'counter', via: teaAisle},
      // 「收秤風灌下來時她會走到窗邊，把那排燈一盞一盞扶正」— one lamp at a time, down the row of hooks
      long_dusk_second: {row: P.lampX, z: P.lampRowZ + 1.3, yaw: Math.PI, pose: 'lamps', via: teaAisle},
      full_night:       {...atCounter, yaw: 0, pose: 'counter', via: teaAisle}
    },
    // 奧倫·卡恩 — npc-oren-carn.md daily_routine. The card's day runs the whole floor; what the Hollow can show is
    // the village end of it, which is what strings/dialogue.js already has him say: at noon 「我要去交貨」(about to go up),
    // in the second dusk 「他走在隊伍最後，停下」(back with the line). Load down when his hands are free, on the shoulder when not.
    oren: {
      // 「在白燈窪村口替當日入谷的商隊分派挑夫，談工錢」
      long_dusk_first:  {x: xc + 9,  z: z0 - 6,  yaw: Math.PI, pose: 'ready'},
      // 「上燈籍驛或脊上交貨、結帳」— at the village mouth with the load up, on his way out
      direct_noon:      {x: xc + 3,  z: z0 - 12, yaw: Math.PI, pose: 'laden'},
      // 「回程挑貨，走在隊伍最後」
      long_dusk_second: {x: xc + 6,  z: z0 + 5,  yaw: 0,       pose: 'laden'},
      // 「收工後在村口替新來的人領清燈油」
      full_night:       {x: xc + 11, z: z0 - 4,  yaw: Math.PI, pose: 'ready'}
    }
  };
}

/** The station for `id` at `phase`; `f` (0..1 through the phase) walks Penny down the row of hooks. */
export function stationAt(R, id, phase, f = 0){
  const s = R[id] && R[id][phase];
  if (!s) throw new Error('no station: ' + id + ' / ' + phase);
  if (!s.row) return s;
  const i = Math.min(s.row.length - 1, Math.max(0, Math.floor(f * s.row.length)));
  return {...s, x: s.row[i], step: i};
}

/** Where each person is allowed to be: the Hollow for Oren, the ridge deck for the other three. For the selftest. */
export function bounds(HL, RL){
  return {
    hollow: rect(HL.hx0 - 30, HL.hx1 + 30, HL.hz0 - 30, HL.hz1 + 30),
    ridge: rect(RL.X0, RL.X1, RL.Z.edge, RL.Z.deckEnd)
  };
}
