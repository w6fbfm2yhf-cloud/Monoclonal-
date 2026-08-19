// ---------------------------------------------------------
// Board data: 40 spaces in board order (index 0 = GO),
// each mapped to the grid-column / grid-row used in index.html
// so tokens and ownership badges can be placed on the same
// grid as the board itself.
//
// type: 'corner' | 'property' | 'railroad' | 'utility'
//     | 'tax' | 'chance' | 'community-chest'
// price/rent: null where not applicable
// amount: tax cost (tax spaces only)
// owner: player index (0-3) or null while unowned — mutated at runtime
// ---------------------------------------------------------
const BOARD = [
  { col: 11, row: 11, name: 'GO',               type: 'corner',          price: null, rent: null, owner: null },
  { col: 10, row: 11, name: 'Alder Court',       type: 'property',       price: 60,   rent: 12,   owner: null },
  { col: 9,  row: 11, name: 'Community Chest',   type: 'community-chest' },
  { col: 8,  row: 11, name: 'North Line',        type: 'railroad',       price: 200,  rent: 25,   owner: null },
  { col: 7,  row: 11, name: 'Cedar Hollow',      type: 'property',       price: 100,  rent: 20,   owner: null },
  { col: 6,  row: 11, name: 'Dogwood Ave',       type: 'property',       price: 100,  rent: 20,   owner: null },
  { col: 5,  row: 11, name: 'Income Tax',        type: 'tax',            amount: 200 },
  { col: 4,  row: 11, name: 'Power Co.',         type: 'utility',        price: 150,  rent: 30,   owner: null },
  { col: 3,  row: 11, name: 'Foxglove St',       type: 'property',       price: 120,  rent: 24,   owner: null },
  { col: 2,  row: 11, name: 'Garden Row',        type: 'property',       price: 120,  rent: 24,   owner: null },
  { col: 1,  row: 11, name: 'JAIL',              type: 'corner',         price: null, rent: null, owner: null },
  { col: 1,  row: 10, name: 'Harborlight Way',   type: 'property',       price: 140,  rent: 28,   owner: null },
  { col: 1,  row: 9,  name: 'Ivywood Cres',      type: 'property',       price: 140,  rent: 28,   owner: null },
  { col: 1,  row: 8,  name: 'East Line',         type: 'railroad',       price: 200,  rent: 25,   owner: null },
  { col: 1,  row: 7,  name: 'Juniper Sq',        type: 'property',       price: 160,  rent: 32,   owner: null },
  { col: 1,  row: 6,  name: 'Chance',            type: 'chance' },
  { col: 1,  row: 5,  name: 'Lakeview Ter',      type: 'property',       price: 160,  rent: 32,   owner: null },
  { col: 1,  row: 4,  name: 'Water Co.',         type: 'utility',        price: 150,  rent: 30,   owner: null },
  { col: 1,  row: 3,  name: 'Mulberry Pl',       type: 'property',       price: 180,  rent: 36,   owner: null },
  { col: 1,  row: 2,  name: 'Nightingale Ln',    type: 'property',       price: 180,  rent: 36,   owner: null },
  { col: 1,  row: 1,  name: 'FREE PARKING',      type: 'corner',         price: null, rent: null, owner: null },
  { col: 2,  row: 1,  name: 'Oakhaven Blvd',     type: 'property',       price: 200,  rent: 40,   owner: null },
  { col: 3,  row: 1,  name: 'Chance',            type: 'chance' },
  { col: 4,  row: 1,  name: 'South Line',        type: 'railroad',       price: 200,  rent: 25,   owner: null },
  { col: 5,  row: 1,  name: 'Quailridge Dr',     type: 'property',       price: 220,  rent: 44,   owner: null },
  { col: 6,  row: 1,  name: 'Rosewood Ave',      type: 'property',       price: 220,  rent: 44,   owner: null },
  { col: 7,  row: 1,  name: 'Sagebrush Rd',      type: 'property',       price: 220,  rent: 44,   owner: null },
  { col: 8,  row: 1,  name: 'Thistledown Way',   type: 'property',       price: 240,  rent: 48,   owner: null },
  { col: 9,  row: 1,  name: 'Umberglen St',      type: 'property',       price: 240,  rent: 48,   owner: null },
  { col: 10, row: 1,  name: 'Violet Hollow',     type: 'property',       price: 240,  rent: 48,   owner: null },
  { col: 11, row: 1,  name: 'GO TO JAIL',        type: 'corner',         price: null, rent: null, owner: null, isGoToJail: true },
  { col: 11, row: 2,  name: 'Westbrook Ln',      type: 'property',       price: 260,  rent: 52,   owner: null },
  { col: 11, row: 3,  name: 'Xanthe Court',      type: 'property',       price: 260,  rent: 52,   owner: null },
  { col: 11, row: 4,  name: 'West Line',         type: 'railroad',       price: 200,  rent: 25,   owner: null },
  { col: 11, row: 5,  name: 'Yellowstone Dr',    type: 'property',       price: 280,  rent: 56,   owner: null },
  { col: 11, row: 6,  name: 'Luxury Tax',        type: 'tax',            amount: 100 },
  { col: 11, row: 7,  name: 'Amberfield Rd',     type: 'property',       price: 280,  rent: 56,   owner: null },
  { col: 11, row: 8,  name: 'Brookstone Way',    type: 'property',       price: 320,  rent: 64,   owner: null },
  { col: 11, row: 9,  name: 'Community Chest',   type: 'community-chest' },
  { col: 11, row: 10, name: 'Driftwood Ct',      type: 'property',       price: 320,  rent: 64,   owner: null },
];

// ---------------------------------------------------------
// Housing system
//
// Every colour-group "property" space (NOT railroads or utilities —
// those keep their existing flat rent, unchanged) can have 0-4 houses
// built on it. Rent scales with the number of houses using a fixed
// multiplier of that property's own purchase price, so every group/
// colour on the board gets a complete, proportional rent table
// without hand-tuning 22 separate tables:
//
//   Houses:            0 (base)    1x     2x      3x       4x
//   Rent = price x:     n/a        1x     3x     7.5x      10x
//
// House cost is a flat 50% of the property's purchase price.
// This block only ADDS new fields (houses / houseCost / rentLevels)
// onto the BOARD entries already defined above — every price, rent,
// name, and position stays exactly as it was. Deliberately kept
// simple, per the game's existing rules: building is not gated on
// owning a full colour set, and is not tied to whose turn it is
// (same as trading below).
// ---------------------------------------------------------
const MAX_HOUSES = 4;
const HOUSE_COST_RATIO = 0.5;
const HOUSE_RENT_PRICE_MULTIPLIERS = [1, 3, 7.5, 10]; // for 1, 2, 3, 4 houses

BOARD.forEach((space) => {
  if (space.type !== 'property') return;
  space.houses = 0;
  space.houseCost = Math.round((space.price * HOUSE_COST_RATIO) / 10) * 10;
  // rentLevels[0] is the base rent already defined above; [1]-[4] are 1-4 houses
  space.rentLevels = [
    space.rent,
    ...HOUSE_RENT_PRICE_MULTIPLIERS.map((m) => Math.round((space.price * m) / 5) * 5),
  ];
});

// Returns the rent currently owed for landing on `space`, honoring its
// housing level. Railroads/utilities are untouched and simply return
// their existing flat rent, exactly as before.
function getCurrentRent(space) {
  if (space.type === 'property' && Array.isArray(space.rentLevels)) {
    return space.rentLevels[space.houses || 0];
  }
  return space.rent;
}

const JAIL_POSITION   = 10;
const STARTING_MONEY  = 1500;
const PASS_GO_BONUS   = 200;
const BAIL_AMOUNT     = 50;
const MAX_JAIL_TURNS  = 3;

const BOT_ACTION_DELAY = 800; // ms pause before a bot acts, so its move is easy to follow
const BOT_CASH_RESERVE = 100; // bots won't buy if it would drop them below this
const BOT_TRADE_DELAY  = 1300; // ms pause before a bot responds to an incoming trade offer

// Space types that can ever carry an `owner` and therefore be traded/bought
const OWNABLE_TYPES = new Set(['property', 'railroad', 'utility']);

// controller: 'local' (the human at this keyboard), 'bot' (auto-played),
// or 'remote' (a connected online player) — set at runtime by the network layer.
const PLAYERS = [
  { name: 'You',   color: '#e14b4b', controller: 'local' },
  { name: 'Bot 1', color: '#4a72e1', controller: 'bot' },
  { name: 'Bot 2', color: '#3fae6b', controller: 'bot' },
  { name: 'Bot 3', color: '#f2c14c', controller: 'bot' },
];

// Standard die pip layouts, indices into a 3x3 grid (0-8, row-major)
const PIP_PATTERNS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const STEP_DELAY   = 240;  // ms per single-space hop
const ROLL_ANIM_MS = 500;  // ms of "shuffling" dice faces before settling

// ---------------------------------------------------------
// Chance & Community Chest decks
// Each card's apply() runs its effect and returns whether the
// landing should be re-resolved (movement cards) or the turn
// should simply end (money/jail cards).
// ---------------------------------------------------------
const CHANCE_CARDS = [
  {
    text: 'Advance to GO. Collect $200.',
    apply(player) { teleportTo(player, 0); player.money += PASS_GO_BONUS; return { move: true }; },
  },
  {
    text: 'Advance to the nearest Railroad.',
    apply(player) { teleportTo(player, findNearestAhead(player.position, 'railroad')); return { move: true }; },
  },
  {
    text: 'Advance to the nearest Utility.',
    apply(player) { teleportTo(player, findNearestAhead(player.position, 'utility')); return { move: true }; },
  },
  {
    text: 'Bank pays you a dividend of $50.',
    apply(player) { player.money += 50; return { move: false }; },
  },
  {
    text: 'Go directly to Jail. Do not pass GO.',
    apply(player) { sendToJail(player); return { move: false }; },
  },
  {
    text: 'Pay a fine of $15.',
    apply(player) { chargeMoney(player, 15); return { move: false }; },
  },
  {
    text: 'Get Out of Jail Free. Keep this card until needed.',
    apply(player) { player.getOutOfJailFreeCards += 1; return { move: false }; },
  },
  {
    text: 'Move back 3 spaces.',
    apply(player) { teleportTo(player, (player.position - 3 + BOARD.length) % BOARD.length); return { move: true }; },
  },
];

const COMMUNITY_CHEST_CARDS = [
  {
    text: 'Bank error in your favor. Collect $200.',
    apply(player) { player.money += 200; return { move: false }; },
  },
  {
    text: "Doctor's fees. Pay $50.",
    apply(player) { chargeMoney(player, 50); return { move: false }; },
  },
  {
    text: 'You inherit $100.',
    apply(player) { player.money += 100; return { move: false }; },
  },
  {
    text: 'Pay school fees of $50.',
    apply(player) { chargeMoney(player, 50); return { move: false }; },
  },
  {
    text: 'Collect a $25 consultancy fee.',
    apply(player) { player.money += 25; return { move: false }; },
  },
  {
    text: 'Get Out of Jail Free. Keep this card until needed.',
    apply(player) { player.getOutOfJailFreeCards += 1; return { move: false }; },
  },
  {
    text: 'Go directly to Jail. Do not pass GO.',
    apply(player) { sendToJail(player); return { move: false }; },
  },
  {
    text: "It's your birthday. Collect $10 from every other player.",
    apply(player) {
      players.forEach((other) => {
        if (other.id !== player.id && !other.bankrupt) {
          chargeMoney(other, 10);
          player.money += 10;
        }
      });
      return { move: false };
    },
  },
];

function createDeck(cards) {
  let pile = [];
  function reshuffle() {
    pile = cards.map((_, i) => i);
    for (let i = pile.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pile[i], pile[j]] = [pile[j], pile[i]];
    }
  }
  reshuffle();
  return {
    draw() {
      if (pile.length === 0) reshuffle();
      return cards[pile.pop()];
    },
  };
}

const chanceDeck = createDeck(CHANCE_CARDS);
const communityChestDeck = createDeck(COMMUNITY_CHEST_CARDS);

// ---------------------------------------------------------
// DOM references — board & panels
// ---------------------------------------------------------
const tokenLayer = document.getElementById('tokenLayer');
const ownershipLayer = document.getElementById('ownershipLayer');
const rollBtn = document.getElementById('rollBtn');
const die1El = document.getElementById('die1');
const die2El = document.getElementById('die2');
const moveStatusEl = document.getElementById('moveStatus');
const scoreboardEl = document.getElementById('scoreboard');
const connStatusEl = document.getElementById('connStatus');

const buyPanelEl = document.getElementById('buyPanel');
const buyPropertyNameEl = document.getElementById('buyPropertyName');
const buyPropertyPriceEl = document.getElementById('buyPropertyPrice');
const buyBtn = document.getElementById('buyBtn');
const skipBtn = document.getElementById('skipBtn');

const propertyOverlay = document.getElementById('propertyOverlay');
const propertyTitleEl = document.getElementById('propertyTitle');
const propertyBodyEl = document.getElementById('propertyBody');
const propertyCloseBtn = document.getElementById('propertyCloseBtn');

const jailPanelEl = document.getElementById('jailPanel');
const jailStatusEl = document.getElementById('jailStatus');
const jailRollBtn = document.getElementById('jailRollBtn');
const jailPayBtn = document.getElementById('jailPayBtn');
const jailCardBtn = document.getElementById('jailCardBtn');

const cardPanelEl = document.getElementById('cardPanel');
const cardTitleEl = document.getElementById('cardTitle');
const cardTextEl = document.getElementById('cardText');
const cardOkBtn = document.getElementById('cardOkBtn');

const gameOverPanelEl = document.getElementById('gameOverPanel');
const gameOverTextEl = document.getElementById('gameOverText');
const gameOverReloadBtn = document.getElementById('gameOverReloadBtn');

// ---------------------------------------------------------
// DOM references — lobby / multiplayer setup
// ---------------------------------------------------------
const lobbyOverlay = document.getElementById('lobbyOverlay');
const lobbyChoices = document.getElementById('lobbyChoices');
const soloBtn = document.getElementById('soloBtn');
const hostBtn = document.getElementById('hostBtn');
const joinBtn = document.getElementById('joinBtn');

const lobbyHostPanel = document.getElementById('lobbyHostPanel');
const hostNameInput = document.getElementById('hostNameInput');
const roomCodeDisplay = document.getElementById('roomCodeDisplay');
const hostStatusText = document.getElementById('hostStatusText');
const hostSpinner = document.getElementById('hostSpinner');
const hostConnectedList = document.getElementById('hostConnectedList');
const startHostedGameBtn = document.getElementById('startHostedGameBtn');
const lobbyBackBtn1 = document.getElementById('lobbyBackBtn1');

const lobbyJoinPanel = document.getElementById('lobbyJoinPanel');
const guestNameInput = document.getElementById('guestNameInput');
const roomCodeInput = document.getElementById('roomCodeInput');
const joinConfirmBtn = document.getElementById('joinConfirmBtn');
const lobbyBackBtn2 = document.getElementById('lobbyBackBtn2');
const joinStatusText = document.getElementById('joinStatusText');
const joinSpinner = document.getElementById('joinSpinner');

const hostLostOverlay = document.getElementById('hostLostOverlay');
const hostLostText = document.getElementById('hostLostText');
const reloadBtn = document.getElementById('reloadBtn');

// ---------------------------------------------------------
// DOM references — page loader, toasts, topbar
// ---------------------------------------------------------
const pageLoaderEl = document.getElementById('pageLoader');
const toastStackEl = document.getElementById('toastStack');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const playersBtn = document.getElementById('playersBtn');
const tradeBtn = document.getElementById('tradeBtn');
const tradeBadge = document.getElementById('tradeBadge');

// ---------------------------------------------------------
// DOM references — players panel
// ---------------------------------------------------------
const playersOverlay = document.getElementById('playersOverlay');
const playersCloseBtn = document.getElementById('playersCloseBtn');
const playersListEl = document.getElementById('playersList');

// ---------------------------------------------------------
// DOM references — trade center
// ---------------------------------------------------------
const tradeOverlay = document.getElementById('tradeOverlay');
const tradeCloseBtn = document.getElementById('tradeCloseBtn');
const tradeTabNew = document.getElementById('tradeTabNew');
const tradeTabIncoming = document.getElementById('tradeTabIncoming');
const tradeTabSent = document.getElementById('tradeTabSent');
const tradePanelNew = document.getElementById('tradePanelNew');
const tradePanelReview = document.getElementById('tradePanelReview');
const tradePanelIncoming = document.getElementById('tradePanelIncoming');
const tradePanelSent = document.getElementById('tradePanelSent');
const tradePlayerSelect = document.getElementById('tradePlayerSelect');
const noPartnersMsg = document.getElementById('noPartnersMsg');
const tradeBuilder = document.getElementById('tradeBuilder');
const giveMoneyInput = document.getElementById('giveMoneyInput');
const receiveMoneyInput = document.getElementById('receiveMoneyInput');
const givePropsList = document.getElementById('givePropsList');
const receivePropsList = document.getElementById('receivePropsList');
const giveJailRow = document.getElementById('giveJailRow');
const receiveJailRow = document.getElementById('receiveJailRow');
const giveJailCardCheckbox = document.getElementById('giveJailCardCheckbox');
const receiveJailCardCheckbox = document.getElementById('receiveJailCardCheckbox');
const tradeErrorEl = document.getElementById('tradeError');
const tradeReviewBtn = document.getElementById('tradeReviewBtn');
const tradeReviewSummaryEl = document.getElementById('tradeReviewSummary');
const tradeBackBtn = document.getElementById('tradeBackBtn');
const tradeSendBtn = document.getElementById('tradeSendBtn');
const incomingBadge = document.getElementById('incomingBadge');
const incomingTradeList = document.getElementById('incomingTradeList');
const incomingEmptyMsg = document.getElementById('incomingEmptyMsg');
const sentTradeList = document.getElementById('sentTradeList');
const sentEmptyMsg = document.getElementById('sentEmptyMsg');

let currentPlayerIndex = 0;
let isMoving = false;
let awaitingDecision = false; // true while the buy/skip panel is open
let awaitingCard = false;     // true while a Chance/Community Chest card is showing
let gameOver = false;
let gameStarted = false;      // true once a mode (Solo / Host / Join) has begun the actual game
let lastDie1 = 1;
let lastDie2 = 1;
let currentCardOkHandler = null; // reassigned each time a card is drawn
let networkRole = 'offline';  // 'offline' | 'host' | 'guest' — declared early so renderScoreboard() can read it
let mySlotIndex = 0;          // guest: which player index this browser controls
let currentPropertyIdx = null; // BOARD index currently shown in the property info/housing modal, or null

// ---------------------------------------------------------
// Trading system state (authoritative on host/offline; mirrored on guests)
// ---------------------------------------------------------
let trades = [];              // { id, fromId, toId, give, receive, status, createdAt }
let tradeIdSeq = 0;
let selectedTradePartnerId = null;
let giveSelectedProps = new Set();
let receiveSelectedProps = new Set();
let pendingTradePayload = null;

// ---------------------------------------------------------
// Notification log — lets toasts/sounds replay identically for
// guests who only ever see the world through state snapshots.
// ---------------------------------------------------------
let notificationLog = [];
let notifyIdSeq = 0;
let lastSeenNotifyId = 0;
let hasReceivedFirstState = false;

// ---------------------------------------------------------
// Sound preference — local to this browser, never synced
// ---------------------------------------------------------
let sfxEnabled = true;

// ===========================================================
// SFX — tiny synthesized sound effects via the Web Audio API.
// No audio files, no external libraries; every sound is a short
// procedurally-generated tone so the game stays lightweight and
// works fully offline.
// ===========================================================
const SFX = (() => {
  let ctx = null;

  function ensureCtx() {
    if (ctx) {
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } }
      return ctx;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function tone({ freq = 440, duration = 0.12, type = 'sine', gain = 0.14, sweepTo = null, delay = 0 }) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (sweepTo) osc.frequency.exponentialRampToValueAtTime(Math.max(sweepTo, 1), t0 + duration);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    } catch (e) { /* ignore — audio is a nice-to-have, never fatal */ }
  }

  return {
    click()          { tone({ freq: 540, duration: 0.05, type: 'square', gain: 0.06 }); },
    diceRollStart()  { tone({ freq: 260, duration: 0.4, type: 'square', gain: 0.05, sweepTo: 340 }); },
    diceSettle()     { tone({ freq: 620, duration: 0.09, type: 'triangle', gain: 0.09 }); },
    popIn()          { tone({ freq: 480, duration: 0.07, type: 'sine', gain: 0.07 }); },
    buy() {
      tone({ freq: 440, duration: 0.08, type: 'sine', gain: 0.1 });
      tone({ freq: 660, duration: 0.13, type: 'sine', gain: 0.1, delay: 0.08 });
    },
    buildHouse() {
      tone({ freq: 500, duration: 0.07, type: 'triangle', gain: 0.09 });
      tone({ freq: 760, duration: 0.1, type: 'triangle', gain: 0.08, delay: 0.06 });
    },
    success()        { tone({ freq: 660, duration: 0.09, type: 'sine', gain: 0.09, sweepTo: 880 }); },
    error()          { tone({ freq: 220, duration: 0.16, type: 'square', gain: 0.08, sweepTo: 120 }); },
    warn()           { tone({ freq: 340, duration: 0.12, type: 'sawtooth', gain: 0.07, sweepTo: 240 }); },
    notify()         { tone({ freq: 780, duration: 0.07, type: 'sine', gain: 0.07 }); },
    card()           { tone({ freq: 700, duration: 0.06, type: 'triangle', gain: 0.07 }); tone({ freq: 900, duration: 0.08, type: 'triangle', gain: 0.06, delay: 0.06 }); },
    jail()           { tone({ freq: 180, duration: 0.28, type: 'square', gain: 0.08, sweepTo: 90 }); },
    tradeSent()      { tone({ freq: 500, duration: 0.06, type: 'sine', gain: 0.08 }); tone({ freq: 720, duration: 0.09, type: 'sine', gain: 0.08, delay: 0.07 }); },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, duration: 0.2, type: 'sine', gain: 0.1, delay: i * 0.11 }));
    },
    setEnabled(v) { sfxEnabled = v; },
  };
})();

function playNotifySound(type) {
  if (type === 'success') SFX.success();
  else if (type === 'error') SFX.error();
  else if (type === 'warning') SFX.warn();
  else SFX.notify();
}

// ===========================================================
// Toasts + notification log
//
// notify() is the single hook used by host/offline game logic to
// surface a transient, human-readable event (trade accepted, went
// bankrupt, game won, etc). It shows a toast locally AND appends to
// notificationLog, which rides along in every state snapshot so
// connected guests can replay the same toast + sound on their own
// screens purely from the synced log (see applyRemoteState).
// ===========================================================
function showToast(message, type) {
  if (!toastStackEl) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type || 'info'}`;

  const icon = document.createElement('span');
  icon.className = 'toast-icon';
  icon.textContent = { success: '\u2705', error: '\u26A0\uFE0F', warning: '\u26A0\uFE0F', info: '\u{1F4AC}' }[type] || '\u{1F4AC}';

  const msg = document.createElement('span');
  msg.className = 'toast-msg';
  msg.textContent = message;

  el.append(icon, msg);
  toastStackEl.appendChild(el);

  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    el.classList.add('hide');
    setTimeout(() => el.remove(), 380);
  }, 3800);
}

function notify(message, type = 'info') {
  notifyIdSeq += 1;
  notificationLog.push({ id: notifyIdSeq, message, type });
  if (notificationLog.length > 25) notificationLog.shift();
  showToast(message, type);
  playNotifySound(type);
}

// ---------------------------------------------------------
// Helpers
// ---------------------------------------------------------
function fmtMoney(amount) {
  return amount < 0 ? `-$${Math.abs(amount)}` : `$${amount}`;
}

function setStatus(text) {
  moveStatusEl.textContent = text;
}

function appendStatus(text) {
  moveStatusEl.textContent = moveStatusEl.textContent ? `${moveStatusEl.textContent} ${text}` : text;
}

function findNearestAhead(fromPosition, type) {
  for (let step = 1; step <= BOARD.length; step++) {
    const idx = (fromPosition + step) % BOARD.length;
    if (BOARD[idx].type === type) return idx;
  }
  return fromPosition; // should never happen — every type exists on the board
}

function myPlayerId() {
  return networkRole === 'guest' ? mySlotIndex : 0;
}

// ---------------------------------------------------------
// Dice setup
// ---------------------------------------------------------
function buildDie(dieEl) {
  for (let i = 0; i < 9; i++) {
    const pip = document.createElement('div');
    pip.className = 'pip';
    dieEl.appendChild(pip);
  }
}
buildDie(die1El);
buildDie(die2El);

function setDieValue(dieEl, value) {
  const pips = dieEl.querySelectorAll('.pip');
  const active = new Set(PIP_PATTERNS[value] || []);
  pips.forEach((pip, i) => pip.classList.toggle('on', active.has(i)));
}

function rollOnce() {
  return Math.floor(Math.random() * 6) + 1;
}

function animateRoll(durationMs) {
  die1El.classList.add('rolling');
  die2El.classList.add('rolling');
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      setDieValue(die1El, rollOnce());
      setDieValue(die2El, rollOnce());
    }, 60);

    setTimeout(() => {
      clearInterval(interval);
      die1El.classList.remove('rolling');
      die2El.classList.remove('rolling');
      die1El.classList.add('settle');
      die2El.classList.add('settle');
      SFX.diceSettle();
      setTimeout(() => {
        die1El.classList.remove('settle');
        die2El.classList.remove('settle');
      }, 400);
      resolve();
    }, durationMs);
  });
}

// ---------------------------------------------------------
// Players & tokens
// ---------------------------------------------------------
const players = PLAYERS.map((player, i) => {
  const el = document.createElement('div');
  el.className = `token-piece token-piece-${i + 1}`;
  el.style.background = player.color;
  el.title = player.name;
  tokenLayer.appendChild(el);
  return {
    ...player,
    id: i,
    position: 0,
    money: STARTING_MONEY,
    inJail: false,
    jailTurns: 0,
    getOutOfJailFreeCards: 0,
    bankrupt: false,
    el,
  };
});

function renderTokenPosition(player) {
  const space = BOARD[player.position];
  player.el.style.gridColumn = space.col;
  player.el.style.gridRow = space.row;
}
players.forEach(renderTokenPosition);

function teleportTo(player, position) {
  player.position = position;
  renderTokenPosition(player);
  player.el.classList.add('hopping');
  setTimeout(() => player.el.classList.remove('hopping'), STEP_DELAY);
}

function activePlayers() {
  return players.filter((p) => !p.bankrupt);
}

function isMySlot(i) {
  return networkRole === 'guest' ? i === mySlotIndex : i === 0;
}

// ---------------------------------------------------------
// Scoreboard (players + live money) — also the single hook point
// that pushes a fresh state snapshot to connected peers whenever
// this browser is hosting, and keeps the trade center panels and
// badges in sync with the latest trades[] on every render pass.
// ---------------------------------------------------------
function renderScoreboard() {
  scoreboardEl.innerHTML = '';
  players.forEach((p, i) => {
    const chip = document.createElement('div');
    chip.className = 'player-chip';
    if (i === currentPlayerIndex && !p.bankrupt) chip.classList.add('active');
    if (p.bankrupt) chip.classList.add('bankrupt');

    const canTrade = i !== myPlayerId() && !p.bankrupt && !players[myPlayerId()].bankrupt && gameStarted && !gameOver;
    if (canTrade) {
      chip.classList.add('clickable');
      chip.title = `Propose a trade with ${p.name}`;
      chip.addEventListener('click', () => openTradeCenter(i));
    }

    const swatch = document.createElement('span');
    swatch.className = 'chip-swatch';
    swatch.style.background = p.color;

    const icon = p.controller === 'bot' ? '\u{1F916} ' : p.controller === 'remote' ? '\u{1F310} ' : '';
    const name = document.createElement('span');
    name.className = 'chip-name';
    name.textContent = icon + p.name + (isMySlot(i) && networkRole === 'guest' ? ' (You)' : '');

    const money = document.createElement('span');
    money.className = 'chip-money' + (p.money < 0 ? ' negative' : '');
    money.textContent = p.bankrupt ? 'Bankrupt' : fmtMoney(p.money);

    chip.append(swatch, name, money);

    if (p.getOutOfJailFreeCards > 0 && !p.bankrupt) {
      const cards = document.createElement('span');
      cards.className = 'chip-cards';
      cards.textContent = `\u{1F39F}\u00D7${p.getOutOfJailFreeCards}`;
      chip.appendChild(cards);
    }

    scoreboardEl.appendChild(chip);
  });

  players.forEach((p, i) => {
    p.el.classList.toggle('active-token', i === currentPlayerIndex && !p.bankrupt);
    p.el.style.display = p.bankrupt ? 'none' : '';
    p.el.title = p.name;
  });

  renderTradeLists();
  if (!propertyOverlay.hidden && currentPropertyIdx !== null) renderPropertyBody(currentPropertyIdx);
  broadcastState();
}
renderScoreboard();

// ---------------------------------------------------------
// Ownership indicators
// ---------------------------------------------------------
const ownerBadges = {}; // position -> badge element

function addOwnershipBadge(position, color) {
  if (ownerBadges[position]) return; // already marked
  const space = BOARD[position];
  const badge = document.createElement('div');
  badge.className = 'owner-badge';
  badge.style.gridColumn = space.col;
  badge.style.gridRow = space.row;
  badge.style.border = `3px solid ${color}`;
  badge.style.boxShadow = `inset 0 0 8px ${color}`;
  ownershipLayer.appendChild(badge);
  ownerBadges[position] = badge;
  renderHouseIndicator(position); // draws any houses already on record (e.g. right after a state sync)
}

function removeOwnershipBadge(position) {
  const badge = ownerBadges[position];
  if (badge) {
    badge.remove();
    delete ownerBadges[position];
  }
}

// ---------------------------------------------------------
// House pips: a small row of markers layered on top of a property's
// ownership badge, visually showing how many houses (0-4) it has.
// ---------------------------------------------------------
function renderHouseIndicator(position) {
  const space = BOARD[position];
  const badge = ownerBadges[position];
  if (!badge || space.type !== 'property') return;
  let indicator = badge.querySelector('.house-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'house-indicator';
    badge.appendChild(indicator);
  }
  indicator.innerHTML = '';
  const houses = space.houses || 0;
  for (let i = 0; i < houses; i++) {
    const pip = document.createElement('span');
    pip.className = 'house-pip';
    indicator.appendChild(pip);
  }
}

// ---------------------------------------------------------
// Map each BOARD index to its on-screen element by matching the
// inline grid-column/grid-row every space already carries in
// index.html — this lets clicking a space open its property info
// without needing to touch the board markup at all. Only ownable
// spaces (property/railroad/utility) become clickable.
// ---------------------------------------------------------
const spaceEls = new Array(BOARD.length).fill(null);
document.querySelectorAll('.board > .space').forEach((el) => {
  const col = Number(el.style.gridColumn);
  const row = Number(el.style.gridRow);
  const idx = BOARD.findIndex((s) => s.col === col && s.row === row);
  if (idx !== -1) spaceEls[idx] = el;
});

spaceEls.forEach((el, idx) => {
  if (!el || !OWNABLE_TYPES.has(BOARD[idx].type)) return;
  el.classList.add('space-clickable');
  el.addEventListener('click', () => {
    if (!gameStarted) return;
    openPropertyInfo(idx);
  });
});

function getGroupColorVar(idx) {
  const el = spaceEls[idx];
  if (!el) return null;
  const cls = Array.from(el.classList).find((c) => /^group-\d+$/.test(c));
  if (!cls) return null;
  return `var(--g${cls.split('-')[1]})`;
}

// ---------------------------------------------------------
// Money, bankruptcy & win condition
// ---------------------------------------------------------
function chargeMoney(player, amount) {
  player.money -= amount;
  if (player.money < 0 && !player.bankrupt) {
    goBankrupt(player);
  }
}

function goBankrupt(player) {
  player.bankrupt = true;
  player.inJail = false;

  // Return all owned properties to the bank
  BOARD.forEach((space, idx) => {
    if (space.owner === player.id) {
      space.owner = null;
      if (space.type === 'property') space.houses = 0; // houses are lost when a property returns to the bank
      removeOwnershipBadge(idx);
    }
  });

  cancelTradesForPlayer(player.id, 'invalid');
  appendStatus(`${player.name} went bankrupt and is out of the game!`);
  notify(`\u{1F4A5} ${player.name} went bankrupt and is out of the game!`, 'warning');
}

function checkWinCondition() {
  const remaining = activePlayers();
  if (remaining.length <= 1 && !gameOver) {
    gameOver = true;
    showGameOver(remaining[0] || null);
    return true;
  }
  return false;
}

function showGameOver(winner) {
  buyPanelEl.hidden = true;
  jailPanelEl.hidden = true;
  cardPanelEl.hidden = true;
  rollBtn.hidden = true;
  gameOverPanelEl.hidden = false;
  gameOverTextEl.textContent = winner ? `\u{1F3C6} ${winner.name} Wins!` : 'Game Over';
  tradeBtn.disabled = true;
  trades.forEach((t) => { if (t.status === 'pending') t.status = 'invalid'; });
  notify(winner ? `\u{1F3C6} ${winner.name} wins the game!` : 'Game Over.', 'success');
  if (winner) SFX.win();
  renderScoreboard(); // ensure the final gameOver state reaches connected peers
}

gameOverReloadBtn.addEventListener('click', () => window.location.reload());

// ---------------------------------------------------------
// Step-by-step movement around the 40-space board
// ---------------------------------------------------------
function stepPlayer(player) {
  return new Promise((resolve) => {
    player.position = (player.position + 1) % BOARD.length; // wraps 39 -> 0

    if (player.position === 0) {
      player.money += PASS_GO_BONUS;
      appendStatus(`Passed GO — collected ${fmtMoney(PASS_GO_BONUS)}!`);
      notify(`\u{1F4B0} ${player.name} passed GO and collected ${fmtMoney(PASS_GO_BONUS)}!`, 'success');
    }

    renderTokenPosition(player);
    renderScoreboard(); // keeps connected peers in sync with every single hop, not just the final space
    player.el.classList.add('hopping');
    setTimeout(() => {
      player.el.classList.remove('hopping');
      resolve();
    }, STEP_DELAY);
  });
}

async function movePlayer(player, spaces) {
  for (let i = 0; i < spaces; i++) {
    await stepPlayer(player);
  }
}

function sendToJail(player) {
  player.position = JAIL_POSITION;
  player.inJail = true;
  player.jailTurns = 0;
  renderTokenPosition(player);
  player.el.classList.add('hopping');
  setTimeout(() => player.el.classList.remove('hopping'), STEP_DELAY);
  SFX.jail();
  notify(`\u{1F512} ${player.name} was sent to Jail!`, 'warning');
}

// ---------------------------------------------------------
// Buy / skip panel
// ---------------------------------------------------------
function showBuyPanel(player, space) {
  awaitingDecision = true;
  buyPanelEl.hidden = false;
  buyPropertyNameEl.textContent = space.name;
  buyPropertyPriceEl.textContent = `Price: ${fmtMoney(space.price)}`;
  buyBtn.disabled = player.money < space.price;
  SFX.popIn();
  renderScoreboard(); // push the newly-visible panel to connected peers
}

function hideBuyPanel() {
  buyPanelEl.hidden = true;
  awaitingDecision = false;
}

function handleBuyClick() {
  const player = players[currentPlayerIndex];
  const space = BOARD[player.position];

  // Rule validation: block buying if it's already owned or unaffordable.
  if (space.owner !== null || player.money < space.price) return;

  player.money -= space.price;
  space.owner = player.id;
  addOwnershipBadge(player.position, player.color);
  setStatus(`${player.name} bought ${space.name} for ${fmtMoney(space.price)}.`);
  SFX.buy();
  notify(`\u{1F3E0} ${player.name} bought ${space.name} for ${fmtMoney(space.price)}.`, 'success');

  hideBuyPanel();
  renderScoreboard();
  endTurn();
}
buyBtn.addEventListener('click', () => dispatchAction('buy', handleBuyClick));

function handleSkipClick() {
  const player = players[currentPlayerIndex];
  setStatus(`${player.name} chose not to buy ${BOARD[player.position].name}.`);
  hideBuyPanel();
  endTurn();
}
skipBtn.addEventListener('click', () => dispatchAction('skip', handleSkipClick));

// ---------------------------------------------------------
// Housing: build a house on a property the acting player owns.
// Follows the same authoritative-host / validate-then-mutate pattern
// as buy/skip/trade above. Not tied to whose turn it is — same as
// trading — so a player can develop properties whenever they have
// the cash.
// ---------------------------------------------------------
function handleBuildHouse(actingId, payload) {
  if (!gameStarted || gameOver) return;
  const idx = payload && payload.idx;
  const space = BOARD[idx];
  const player = players[actingId];

  if (!space || space.type !== 'property') {
    sendActionError(actingId, 'Houses can only be built on street properties.');
    return;
  }
  if (!player || player.bankrupt) return;
  if (space.owner !== actingId) {
    sendActionError(actingId, `You don't own ${space.name}.`);
    return;
  }
  const houses = space.houses || 0;
  if (houses >= MAX_HOUSES) {
    sendActionError(actingId, `${space.name} already has the maximum number of houses.`);
    return;
  }
  if (player.money < space.houseCost) {
    sendActionError(actingId, `Not enough money to build a house on ${space.name}.`);
    return;
  }

  player.money -= space.houseCost;
  space.houses = houses + 1;
  renderHouseIndicator(idx);

  const newRent = getCurrentRent(space);
  notify(
    `\u{1F3D7}\uFE0F ${player.name} built a house on ${space.name} (${space.houses}/${MAX_HOUSES} houses). Rent is now ${fmtMoney(newRent)}.`,
    'success'
  );
  SFX.buildHouse();
  renderScoreboard();
}

// ---------------------------------------------------------
// Chance / Community Chest cards
// ---------------------------------------------------------
function drawCard(player, spaceType) {
  const deck = spaceType === 'chance' ? chanceDeck : communityChestDeck;
  const card = deck.draw();

  awaitingCard = true;
  cardPanelEl.hidden = false;
  cardTitleEl.textContent = spaceType === 'chance' ? 'Chance' : 'Community Chest';
  cardTextEl.textContent = card.text;
  SFX.card();
  renderScoreboard(); // push the newly-visible card panel to connected peers

  currentCardOkHandler = () => {
    cardPanelEl.hidden = true;
    awaitingCard = false;

    const result = card.apply(player);
    renderScoreboard();

    if (player.bankrupt) {
      appendStatus('Turn ends.');
      endTurn();
      return;
    }

    if (result && result.move) {
      resolveLanding(player);
    } else {
      endTurn();
    }
  };
}
cardOkBtn.addEventListener('click', () => dispatchAction('cardOk', () => {
  if (currentCardOkHandler) currentCardOkHandler();
}));

// ---------------------------------------------------------
// Landing resolution: corners, tax, cards, properties & rent
// ---------------------------------------------------------
function resolveLanding(player) {
  if (player.bankrupt || gameOver) return;
  const space = BOARD[player.position];

  if (space.type === 'corner') {
    if (space.isGoToJail) {
      appendStatus(`${player.name} was sent to Jail!`);
      sendToJail(player);
      renderScoreboard();
      endTurn();
      return;
    }
    appendStatus(`${player.name} landed on ${space.name}.`);
    endTurn();
    return;
  }

  if (space.type === 'tax') {
    appendStatus(`${player.name} landed on ${space.name} and paid ${fmtMoney(space.amount)}.`);
    chargeMoney(player, space.amount);
    if (!player.bankrupt) notify(`\u{1F9FE} ${player.name} paid ${fmtMoney(space.amount)} in ${space.name}.`, 'warning');
    renderScoreboard();
    endTurn();
    return;
  }

  if (space.type === 'chance' || space.type === 'community-chest') {
    appendStatus(`${player.name} landed on ${space.name}.`);
    drawCard(player, space.type);
    if (player.controller === 'bot') scheduleBotCardAck(player);
    return; // turn stays paused until the card is acknowledged
  }

  // Property, railroad, or utility
  if (space.owner === null) {
    appendStatus(`${player.name} landed on ${space.name} (unowned).`);
    showBuyPanel(player, space);
    if (player.controller === 'bot') scheduleBotBuyDecision(player, space);
    return; // turn stays paused until Buy or Skip is clicked
  }

  if (space.owner === player.id) {
    appendStatus(`${player.name} landed on their own property, ${space.name}.`);
    endTurn();
    return;
  }

  // Owned by another player: automatic rent payment, based on the
  // property's current housing level (railroads/utilities have no
  // housing and simply use their existing flat rent).
  const owner = players[space.owner];
  const rent = getCurrentRent(space);
  const houses = space.type === 'property' ? (space.houses || 0) : 0;
  chargeMoney(player, rent);
  owner.money += rent;

  const houseNote = houses > 0 ? ` \u2014 ${houses} house${houses > 1 ? 's' : ''}` : '';
  appendStatus(`${player.name} landed on ${space.name} (owned by ${owner.name}${houseNote}) and paid ${fmtMoney(rent)} rent.`);
  notify(
    `\u{1F3E0} ${player.name} landed on ${space.name}\n` +
    `Owner: ${owner.name}${space.type === 'property' ? ` \u2022 Houses: ${houses}` : ''}\n` +
    `Rent: ${fmtMoney(rent)} \u2014 paid to ${owner.name}`,
    'info'
  );
  renderScoreboard();
  endTurn();
}

// ---------------------------------------------------------
// Normal roll + move
// ---------------------------------------------------------
async function handleRoll() {
  const player = players[currentPlayerIndex];
  if (isMoving || awaitingDecision || awaitingCard || gameOver || player.inJail) return;

  isMoving = true;
  rollBtn.disabled = true;
  rollBtn.classList.add('is-loading');
  setStatus(`${player.name} is rolling...`);
  broadcastRollStart();
  SFX.diceRollStart();

  await animateRoll(ROLL_ANIM_MS);

  const die1Value = rollOnce();
  const die2Value = rollOnce();
  setDieValue(die1El, die1Value);
  setDieValue(die2El, die2Value);
  lastDie1 = die1Value;
  lastDie2 = die2Value;

  const total = die1Value + die2Value;
  setStatus(`${player.name} rolled ${die1Value} + ${die2Value} = ${total}`);

  rollBtn.classList.remove('is-loading');
  await movePlayer(player, total);

  isMoving = false;
  resolveLanding(player);
}
rollBtn.addEventListener('click', () => dispatchAction('roll', handleRoll));

// ---------------------------------------------------------
// Jail panel: roll for doubles, pay bail, or use a card
// ---------------------------------------------------------
function showJailPanel(player) {
  jailPanelEl.hidden = false;
  jailStatusEl.textContent = `\u{1F512} ${player.name} is in Jail (attempt ${player.jailTurns + 1}/${MAX_JAIL_TURNS})`;
  jailPayBtn.disabled = player.money < BAIL_AMOUNT;
  jailCardBtn.disabled = player.getOutOfJailFreeCards < 1;
}

function hideJailPanel() {
  jailPanelEl.hidden = true;
}

async function handleJailRollClick() {
  const player = players[currentPlayerIndex];
  if (isMoving || gameOver || !player.inJail) return;

  isMoving = true;
  jailRollBtn.disabled = true;
  jailPayBtn.disabled = true;
  jailCardBtn.disabled = true;
  setStatus(`${player.name} is rolling to escape Jail...`);
  broadcastRollStart();
  SFX.diceRollStart();

  await animateRoll(ROLL_ANIM_MS);

  const d1 = rollOnce();
  const d2 = rollOnce();
  setDieValue(die1El, d1);
  setDieValue(die2El, d2);
  lastDie1 = d1;
  lastDie2 = d2;
  isMoving = false;

  if (d1 === d2) {
    player.inJail = false;
    player.jailTurns = 0;
    setStatus(`${player.name} rolled doubles (${d1} + ${d2}) and escaped Jail!`);
    notify(`\u{1F3B2} ${player.name} rolled doubles and escaped Jail!`, 'success');
    hideJailPanel();
    isMoving = true;
    await movePlayer(player, d1 + d2);
    isMoving = false;
    resolveLanding(player);
    return;
  }

  player.jailTurns += 1;

  if (player.jailTurns >= MAX_JAIL_TURNS) {
    appendStatus(`No doubles after ${MAX_JAIL_TURNS} tries — ${player.name} must pay ${fmtMoney(BAIL_AMOUNT)} bail.`);
    chargeMoney(player, BAIL_AMOUNT);
    player.inJail = false;
    player.jailTurns = 0;
    renderScoreboard();
    hideJailPanel();

    if (player.bankrupt) {
      endTurn();
      return;
    }
    isMoving = true;
    await movePlayer(player, d1 + d2);
    isMoving = false;
    resolveLanding(player);
    return;
  }

  setStatus(`${player.name} rolled ${d1} + ${d2} — no doubles. Still in Jail.`);
  endTurn();
}
jailRollBtn.addEventListener('click', () => dispatchAction('jailRoll', handleJailRollClick));

function handleJailPayClick() {
  const player = players[currentPlayerIndex];
  if (player.money < BAIL_AMOUNT || !player.inJail) return;

  chargeMoney(player, BAIL_AMOUNT);
  player.inJail = false;
  player.jailTurns = 0;
  setStatus(`${player.name} paid ${fmtMoney(BAIL_AMOUNT)} bail and is free to roll.`);
  notify(`\u{1F4B5} ${player.name} paid bail and is free to roll.`, 'info');
  hideJailPanel();
  rollBtn.hidden = false;
  rollBtn.disabled = false;
  renderScoreboard();
  if (player.controller === 'bot') scheduleBotAction(player);
}
jailPayBtn.addEventListener('click', () => dispatchAction('jailPay', handleJailPayClick));

function handleJailCardClick() {
  const player = players[currentPlayerIndex];
  if (player.getOutOfJailFreeCards < 1 || !player.inJail) return;

  player.getOutOfJailFreeCards -= 1;
  player.inJail = false;
  player.jailTurns = 0;
  setStatus(`${player.name} used a Get Out of Jail Free card.`);
  notify(`\u{1F3B4} ${player.name} used a Get Out of Jail Free card.`, 'info');
  hideJailPanel();
  rollBtn.hidden = false;
  rollBtn.disabled = false;
  renderScoreboard();
  if (player.controller === 'bot') scheduleBotAction(player);
}
jailCardBtn.addEventListener('click', () => dispatchAction('jailCard', handleJailCardClick));

// ---------------------------------------------------------
// Computer opponent (single-player mode)
//
// Bots reuse every existing handler unchanged — a bot "acts" by
// programmatically clicking the same buttons a human would, after
// a short delay so its move is easy to follow on screen. This keeps
// all rules (affordability checks, rent, jail, bankruptcy, etc.)
// running through the one code path used for human and online
// players too. Disconnected online players fall back to this same
// engine (see freeSlot below). Bots also evaluate incoming trade
// offers using a simple fair-value heuristic (see scheduleBotTradeResponse).
// ---------------------------------------------------------
function decideBotBuy(player, space) {
  return player.money >= space.price && (player.money - space.price) >= BOT_CASH_RESERVE;
}

function decideJailAction(player) {
  if (player.getOutOfJailFreeCards > 0) return 'card';
  const canAffordBail = player.money >= BAIL_AMOUNT;
  if (player.jailTurns >= 1 && canAffordBail && player.money >= BAIL_AMOUNT + 150) {
    return 'pay';
  }
  return 'roll';
}

function scheduleBotAction(player) {
  setTimeout(() => {
    if (gameOver || currentPlayerIndex !== player.id) return;

    if (player.inJail) {
      if (jailPanelEl.hidden) return; // already resolved by something else
      const choice = decideJailAction(player);
      if (choice === 'card') jailCardBtn.click();
      else if (choice === 'pay') jailPayBtn.click();
      else jailRollBtn.click();
      return;
    }

    if (!isMoving && !awaitingDecision && !awaitingCard) {
      rollBtn.click();
    }
  }, BOT_ACTION_DELAY);
}

function scheduleBotBuyDecision(player, space) {
  setTimeout(() => {
    if (gameOver || currentPlayerIndex !== player.id || !awaitingDecision) return;
    if (decideBotBuy(player, space)) buyBtn.click();
    else skipBtn.click();
  }, BOT_ACTION_DELAY);
}

function scheduleBotCardAck(player) {
  setTimeout(() => {
    if (gameOver || currentPlayerIndex !== player.id || !awaitingCard) return;
    cardOkBtn.click();
  }, BOT_ACTION_DELAY);
}

// ---------------------------------------------------------
// Turn flow
// ---------------------------------------------------------
function endTurn() {
  if (gameOver) return;
  if (checkWinCondition()) return;

  let attempts = 0;
  do {
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    attempts += 1;
  } while (players[currentPlayerIndex].bankrupt && attempts <= players.length);

  startTurn();
}

function startTurn() {
  if (gameOver) { renderScoreboard(); return; }

  const player = players[currentPlayerIndex];
  if (player.inJail) {
    rollBtn.hidden = true;
    showJailPanel(player);
  } else {
    hideJailPanel();
    rollBtn.hidden = false;
    rollBtn.disabled = false;
    if (player.controller === 'bot') {
      rollBtn.textContent = `\u{1F916} ${player.name} is thinking\u2026`;
    } else if (player.controller === 'remote') {
      rollBtn.textContent = `\u{1F310} ${player.name} is playing\u2026`;
    } else {
      rollBtn.textContent = 'Roll Dice';
    }
  }

  if (player.controller === 'bot') {
    scheduleBotAction(player);
  }

  renderScoreboard(); // called last so the broadcast reflects the panel/button state set above
}

// ===========================================================
// PLAYER TRADING SYSTEM
//
// Trades are proposed, accepted, rejected, or cancelled through the
// exact same authoritative-host model as every other action in this
// game: only the host (or the offline/solo browser, which plays the
// same role) ever mutates `trades`, `players`, or `BOARD`. Guests
// dispatch trade actions to the host and simply mirror whatever
// comes back in the next state snapshot — see dispatchAction() and
// applyRemoteState() further down.
//
// A trade offer looks like:
//   { id, fromId, toId, status, createdAt,
//     give:    { money, properties: [boardIndex...], jailCards },
//     receive: { money, properties: [boardIndex...], jailCards } }
// `give` is what fromId sends to toId; `receive` is what fromId is
// asking toId to send back. Money/property/card ownership is fully
// re-validated at accept time (not just proposal time) so a trade
// can never move assets a player no longer has.
// ===========================================================

function normalizeAssets(a) {
  a = a || {};
  const money = Math.max(0, Math.floor(Number(a.money) || 0));
  const properties = Array.isArray(a.properties)
    ? Array.from(new Set(a.properties.filter((n) => Number.isInteger(n) && n >= 0 && n < BOARD.length && OWNABLE_TYPES.has(BOARD[n].type))))
    : [];
  const jailCards = Math.max(0, Math.min(4, Math.floor(Number(a.jailCards) || 0)));
  return { money, properties, jailCards };
}

// Returns an error string if the trade cannot be completed as described,
// or null if it is currently valid. Used both when a trade is first
// proposed (to reject obviously-bad offers immediately) and again right
// before it is accepted (since ownership/money may have changed since
// the offer was sent).
function validateTradeAssets(fromId, toId, give, receive) {
  const fromP = players[fromId];
  const toP = players[toId];
  if (!fromP || !toP) return 'That player is no longer in the game.';
  if (fromId === toId) return 'You cannot trade with yourself.';
  if (fromP.bankrupt || toP.bankrupt) return 'One of the players is no longer in the game.';

  if (give.money > fromP.money) return `${fromP.name} doesn't have enough money to offer that.`;
  if (receive.money > toP.money) return `${toP.name} doesn't have enough money for that request.`;

  for (const idx of give.properties) {
    if (BOARD[idx].owner !== fromId) return `${fromP.name} no longer owns ${BOARD[idx].name}.`;
  }
  for (const idx of receive.properties) {
    if (BOARD[idx].owner !== toId) return `${toP.name} no longer owns ${BOARD[idx].name}.`;
  }

  if (give.jailCards > fromP.getOutOfJailFreeCards) return `${fromP.name} doesn't have that many Get Out of Jail Free cards.`;
  if (receive.jailCards > toP.getOutOfJailFreeCards) return `${toP.name} doesn't have that many Get Out of Jail Free cards.`;

  const totalItems = give.money + receive.money + give.properties.length + receive.properties.length + give.jailCards + receive.jailCards;
  if (totalItems === 0) return 'Add at least one item to the trade.';

  return null;
}

// Atomic transfer: since JS runs this synchronously with no awaits in
// between, there is no way for another action to interleave partway
// through — either every line below runs, or (because it's only ever
// called right after validateTradeAssets confirms the trade is legal)
// none of the checked-out assets move at all.
function executeTrade(trade) {
  const fromP = players[trade.fromId];
  const toP = players[trade.toId];

  fromP.money += trade.receive.money - trade.give.money;
  toP.money += trade.give.money - trade.receive.money;

  trade.give.properties.forEach((idx) => {
    BOARD[idx].owner = trade.toId;
    if (BOARD[idx].type === 'property') BOARD[idx].houses = 0; // houses don't transfer in a trade
    removeOwnershipBadge(idx);
    addOwnershipBadge(idx, toP.color);
  });
  trade.receive.properties.forEach((idx) => {
    BOARD[idx].owner = trade.fromId;
    if (BOARD[idx].type === 'property') BOARD[idx].houses = 0;
    removeOwnershipBadge(idx);
    addOwnershipBadge(idx, fromP.color);
  });

  fromP.getOutOfJailFreeCards += trade.receive.jailCards - trade.give.jailCards;
  toP.getOutOfJailFreeCards += trade.give.jailCards - trade.receive.jailCards;
}

function trimTrades() {
  const MAX_TRADES = 40;
  while (trades.length > MAX_TRADES) {
    const resolvedIdx = trades.findIndex((t) => t.status !== 'pending');
    if (resolvedIdx !== -1) trades.splice(resolvedIdx, 1);
    else trades.shift();
  }
}

function cancelTradesForPlayer(playerId, status) {
  trades.forEach((t) => {
    if (t.status === 'pending' && (t.fromId === playerId || t.toId === playerId)) {
      t.status = status;
    }
  });
}

// Sends a validation error back to whichever browser triggered an
// invalid trade action. `actingId` 0 on the host/offline browser means
// "show it locally"; otherwise, if that seat belongs to a connected
// guest, relay it over their data connection. Bot seats have no human
// to notify, so they're silently ignored (this should be rare, since
// bots only ever respond to trades that were just re-validated).
function sendActionError(actingId, message) {
  if (actingId === 0 && networkRole !== 'guest') {
    showToast(message, 'error');
    SFX.error();
    return;
  }
  const conn = guestConns[actingId];
  if (conn && conn.open) {
    conn.send({ type: 'error', message });
  }
}

function handleProposeTrade(fromId, payload) {
  if (!gameStarted || gameOver) return;
  if (!payload || typeof payload.toId !== 'number' || !players[fromId] || !players[payload.toId]) {
    sendActionError(fromId, 'Invalid trade request.');
    return;
  }

  const toId = payload.toId;
  const give = normalizeAssets(payload.give);
  const receive = normalizeAssets(payload.receive);

  const err = validateTradeAssets(fromId, toId, give, receive);
  if (err) {
    sendActionError(fromId, err);
    return;
  }

  tradeIdSeq += 1;
  const trade = {
    id: 'T' + tradeIdSeq,
    fromId,
    toId,
    give,
    receive,
    status: 'pending',
    createdAt: Date.now(),
  };
  trades.push(trade);
  trimTrades();

  notify(`\u{1F91D} ${players[fromId].name} sent a trade offer to ${players[toId].name}.`, 'info');
  renderScoreboard();

  if (players[toId].controller === 'bot') scheduleBotTradeResponse(trade.id);
}

function handleRespondTrade(actingId, payload) {
  const trade = trades.find((t) => t.id === (payload && payload.tradeId));
  if (!trade || trade.status !== 'pending') return;
  if (trade.toId !== actingId) {
    sendActionError(actingId, 'You are not the recipient of this trade.');
    return;
  }

  if (!payload.accept) {
    trade.status = 'rejected';
    notify(`\u{1F6AB} ${players[trade.toId].name} declined the trade from ${players[trade.fromId].name}.`, 'warning');
    renderScoreboard();
    return;
  }

  const err = validateTradeAssets(trade.fromId, trade.toId, trade.give, trade.receive);
  if (err) {
    trade.status = 'invalid';
    notify(`\u26A0\uFE0F Trade could not be completed: ${err}`, 'error');
    renderScoreboard();
    return;
  }

  executeTrade(trade);
  trade.status = 'accepted';
  notify(`\u{1F91D} Trade completed between ${players[trade.fromId].name} and ${players[trade.toId].name}!`, 'success');
  renderScoreboard();
}

function handleCancelTrade(actingId, payload) {
  const trade = trades.find((t) => t.id === (payload && payload.tradeId));
  if (!trade || trade.status !== 'pending') return;
  if (trade.fromId !== actingId) {
    sendActionError(actingId, 'Only the sender can cancel this trade.');
    return;
  }
  trade.status = 'cancelled';
  notify(`${players[trade.fromId].name} cancelled a trade offer to ${players[trade.toId].name}.`, 'info');
  renderScoreboard();
}

// Simple fair-value heuristic so bots can meaningfully participate in
// trading without any human on the other end: a bot accepts only if
// what it would receive is worth at least as much as what it would
// give up, valuing money at face value, properties at their listed
// price, and Get Out of Jail Free cards at a flat $50 each.
function estimateAssetValue(assets) {
  let v = assets.money || 0;
  (assets.properties || []).forEach((idx) => { v += BOARD[idx].price || 0; });
  v += (assets.jailCards || 0) * 50;
  return v;
}

function scheduleBotTradeResponse(tradeId) {
  setTimeout(() => {
    const trade = trades.find((t) => t.id === tradeId);
    if (!trade || trade.status !== 'pending') return;
    const bot = players[trade.toId];
    if (!bot || bot.controller !== 'bot' || bot.bankrupt) return;

    const gain = estimateAssetValue(trade.give);
    const cost = estimateAssetValue(trade.receive);
    const accept = gain >= cost;
    handleRespondTrade(trade.toId, { tradeId: trade.id, accept });
  }, BOT_TRADE_DELAY);
}

// ===========================================================
// ONLINE MULTIPLAYER (WebRTC via PeerJS)
//
// Model: the HOST browser is the only one that ever runs the
// logic above (BOARD/players/trades/resolveLanding/chargeMoney/etc).
// Every button on this page routes through dispatchAction():
//   - offline or host -> runs the real handler directly
//   - guest           -> sends {type:'action', action:'roll'|...,
//                        payload:{...}} to the host and waits for a
//                        state update
//
// After every renderScoreboard() call (already threaded through
// every state-changing moment above, including every trade action),
// the host serializes the full game state and sends it to each
// connected guest. Guests never mutate players/BOARD/trades
// themselves — applyRemoteState() is the only thing that writes to
// those objects on a guest.
// ===========================================================

const ROOM_PREFIX = 'tsboard-';       // namespaces our room codes on the public PeerJS broker
const MAX_REMOTE_SLOTS = 3;           // slots 1-3; slot 0 is always the host's own seat
const PEERJS_AVAILABLE = typeof Peer !== 'undefined';

let currentRoomCode = '';
let peer = null;
let hostConn = null;          // guest-side: connection to the host
const guestConns = {};        // host-side: slot index (1-3) -> DataConnection

function randomRoomCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O/1/I — avoids look-alike mistakes
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

// ---------------------------------------------------------
// Action dispatch: every button on the page calls this instead
// of its handler directly. Supports an optional payload for
// data-carrying actions (currently just the trade actions):
//   dispatchAction('roll', handleRoll)
//   dispatchAction('proposeTrade', payload, () => handleProposeTrade(myPlayerId(), payload))
// ---------------------------------------------------------
function dispatchAction(actionName, payloadOrFn, maybeFn) {
  let payload;
  let localFn;
  if (typeof payloadOrFn === 'function') {
    payload = undefined;
    localFn = payloadOrFn;
  } else {
    payload = payloadOrFn;
    localFn = maybeFn;
  }

  if (networkRole === 'guest') {
    sendToHost({ type: 'action', action: actionName, payload });
  } else {
    localFn();
  }
}

function sendToHost(msg) {
  if (hostConn && hostConn.open) hostConn.send(msg);
}

// ---------------------------------------------------------
// Host: state snapshot + broadcast
// ---------------------------------------------------------
function buildStateSnapshot() {
  return {
    type: 'state',
    gameStarted,
    currentPlayerIndex,
    gameOver,
    status: moveStatusEl.textContent,
    dice: [lastDie1, lastDie2],
    players: players.map((p) => ({
      name: p.name,
      color: p.color,
      controller: p.controller,
      position: p.position,
      money: p.money,
      inJail: p.inJail,
      jailTurns: p.jailTurns,
      getOutOfJailFreeCards: p.getOutOfJailFreeCards,
      bankrupt: p.bankrupt,
    })),
    owners: BOARD.map((s) => (Object.prototype.hasOwnProperty.call(s, 'owner') ? s.owner : null)),
    houses: BOARD.map((s) => (Object.prototype.hasOwnProperty.call(s, 'houses') ? s.houses : null)),
    trades: trades.map((t) => ({
      id: t.id,
      fromId: t.fromId,
      toId: t.toId,
      give: { money: t.give.money, properties: t.give.properties.slice(), jailCards: t.give.jailCards },
      receive: { money: t.receive.money, properties: t.receive.properties.slice(), jailCards: t.receive.jailCards },
      status: t.status,
      createdAt: t.createdAt,
    })),
    notifications: notificationLog.slice(),
    rollBtn: { hidden: rollBtn.hidden, text: rollBtn.textContent },
    buyPanel: buyPanelEl.hidden ? null : {
      name: buyPropertyNameEl.textContent,
      price: buyPropertyPriceEl.textContent,
      disabled: buyBtn.disabled,
    },
    jailPanel: jailPanelEl.hidden ? null : {
      status: jailStatusEl.textContent,
      payDisabled: jailPayBtn.disabled,
      cardDisabled: jailCardBtn.disabled,
    },
    cardPanel: cardPanelEl.hidden ? null : {
      title: cardTitleEl.textContent,
      text: cardTextEl.textContent,
    },
    gameOverPanel: gameOverPanelEl.hidden ? null : { text: gameOverTextEl.textContent },
  };
}

function broadcastState() {
  if (networkRole !== 'host') return;
  const snapshot = buildStateSnapshot();
  Object.values(guestConns).forEach((conn) => {
    if (conn && conn.open) conn.send(snapshot);
  });
}

// Lightweight, state-independent ping so guests can start their own
// cosmetic dice-shuffle animation in sync with the host's real roll,
// instead of only ever seeing dice values snap into place once the
// next full state snapshot arrives.
function broadcastRollStart() {
  if (networkRole !== 'host') return;
  Object.values(guestConns).forEach((conn) => {
    if (conn && conn.open) conn.send({ type: 'rollStart' });
  });
}

// ---------------------------------------------------------
// Guest: apply an incoming snapshot to the local mirror and
// re-render using the SAME rendering functions the host uses,
// so both views always stay visually consistent.
// ---------------------------------------------------------
function applyRemoteState(state) {
  gameStarted = state.gameStarted;
  currentPlayerIndex = state.currentPlayerIndex;
  gameOver = state.gameOver;
  trades = Array.isArray(state.trades) ? state.trades : [];

  // Replay any notifications we haven't already shown, using the exact
  // same toast + sound pipeline the host uses. On the very first state
  // we ever receive, just record the current high-water mark instead of
  // replaying the room's entire history at once.
  const incomingNotifications = Array.isArray(state.notifications) ? state.notifications : [];
  if (!hasReceivedFirstState) {
    lastSeenNotifyId = incomingNotifications.reduce((m, n) => Math.max(m, n.id), 0);
    hasReceivedFirstState = true;
  } else {
    incomingNotifications.forEach((n) => {
      if (n.id > lastSeenNotifyId) {
        showToast(n.message, n.type);
        playNotifySound(n.type);
      }
    });
    lastSeenNotifyId = incomingNotifications.reduce((m, n) => Math.max(m, n.id), lastSeenNotifyId);
  }

  if (!gameStarted) {
    const humanCount = state.players.filter((p) => p.controller !== 'bot').length;
    joinStatusText.textContent =
      `Connected \u2014 waiting for the host to start (${humanCount} player${humanCount === 1 ? '' : 's'} in room)\u2026`;
    joinSpinner.hidden = false;
    return;
  }

  if (!lobbyOverlay.hidden) hideLobbyOverlay();

  moveStatusEl.textContent = state.status;

  state.players.forEach((sp, i) => {
    const p = players[i];
    const moved = sp.position !== p.position;
    p.name = sp.name;
    p.color = sp.color;
    p.controller = sp.controller;
    p.position = sp.position;
    p.money = sp.money;
    p.inJail = sp.inJail;
    p.jailTurns = sp.jailTurns;
    p.getOutOfJailFreeCards = sp.getOutOfJailFreeCards;
    p.bankrupt = sp.bankrupt;
    p.el.style.background = p.color;
    renderTokenPosition(p);
    if (moved) {
      p.el.classList.add('hopping');
      setTimeout(() => p.el.classList.remove('hopping'), STEP_DELAY);
    }
  });

  state.owners.forEach((ownerIdx, i) => {
    if (!Object.prototype.hasOwnProperty.call(BOARD[i], 'owner')) return;
    BOARD[i].owner = ownerIdx;
    if (ownerIdx !== null && !ownerBadges[i]) addOwnershipBadge(i, players[ownerIdx].color);
    if (ownerIdx === null && ownerBadges[i]) removeOwnershipBadge(i);
  });

  if (Array.isArray(state.houses)) {
    state.houses.forEach((h, i) => {
      if (!Object.prototype.hasOwnProperty.call(BOARD[i], 'houses')) return;
      BOARD[i].houses = h;
      if (ownerBadges[i]) renderHouseIndicator(i);
    });
  }

  setDieValue(die1El, state.dice[0] || 1);
  setDieValue(die2El, state.dice[1] || 1);

  const myTurn = state.currentPlayerIndex === mySlotIndex;

  rollBtn.hidden = state.rollBtn.hidden;
  rollBtn.textContent = myTurn ? 'Roll Dice' : state.rollBtn.text;
  rollBtn.disabled = gameOver || !myTurn;
  rollBtn.classList.remove('is-loading');

  buyPanelEl.hidden = !state.buyPanel;
  if (state.buyPanel) {
    buyPropertyNameEl.textContent = state.buyPanel.name;
    buyPropertyPriceEl.textContent = state.buyPanel.price;
    buyBtn.disabled = state.buyPanel.disabled || !myTurn;
    skipBtn.disabled = !myTurn;
  }

  jailPanelEl.hidden = !state.jailPanel;
  if (state.jailPanel) {
    jailStatusEl.textContent = state.jailPanel.status;
    jailRollBtn.disabled = !myTurn;
    jailPayBtn.disabled = state.jailPanel.payDisabled || !myTurn;
    jailCardBtn.disabled = state.jailPanel.cardDisabled || !myTurn;
  }

  cardPanelEl.hidden = !state.cardPanel;
  if (state.cardPanel) {
    cardTitleEl.textContent = state.cardPanel.title;
    cardTextEl.textContent = state.cardPanel.text;
    cardOkBtn.disabled = !myTurn;
  }

  gameOverPanelEl.hidden = !state.gameOverPanel;
  if (state.gameOverPanel) {
    gameOverTextEl.textContent = state.gameOverPanel.text;
    tradeBtn.disabled = true;
  }

  renderScoreboard(); // safe: broadcastState() no-ops on a guest (networkRole !== 'host')
  updateConnStatus();
}

// ---------------------------------------------------------
// Host: slot assignment & disconnect handling
// ---------------------------------------------------------
function slotForConnection(conn) {
  for (let i = 1; i <= MAX_REMOTE_SLOTS; i++) {
    if (guestConns[i] === conn) return i;
  }
  return null;
}

function findOpenSlot() {
  for (let i = 1; i <= MAX_REMOTE_SLOTS; i++) {
    if (players[i].controller !== 'remote') return i;
  }
  return null;
}

function registerGuest(conn, name) {
  const slot = findOpenSlot();
  if (slot === null) {
    conn.send({ type: 'full' });
    setTimeout(() => conn.close(), 200);
    return;
  }
  guestConns[slot] = conn;
  players[slot].controller = 'remote';
  players[slot].name = (name || '').toString().trim().slice(0, 16) || `Guest ${slot}`;
  conn.send({ type: 'welcome', slot });
  appendStatus(`${players[slot].name} joined as Player ${slot + 1}.`);
  renderScoreboard(); // sends the fresh roster to everyone, including the new guest
  renderLobbyConnectedList();
  updateConnStatus();
}

function handleGuestDisconnect(conn) {
  const slot = slotForConnection(conn);
  if (slot === null) return;
  delete guestConns[slot];
  freeSlot(slot);
  renderLobbyConnectedList();
  updateConnStatus();
}

function freeSlot(index) {
  const p = players[index];
  const wasName = p.name;
  p.controller = 'bot';
  p.name = `Bot ${index}`;
  cancelTradesForPlayer(index, 'invalid');
  appendStatus(`${wasName} disconnected \u2014 ${p.name} will take over.`);
  renderScoreboard();

  if (gameStarted && !gameOver && currentPlayerIndex === index) {
    // Resume wherever this player's turn was stuck, using the same bot engine.
    if (awaitingDecision) scheduleBotBuyDecision(p, BOARD[p.position]);
    else if (awaitingCard) scheduleBotCardAck(p);
    else scheduleBotAction(p);
  }
}

function handleGuestMessage(conn, msg) {
  if (!msg) return;

  if (msg.type === 'join') {
    registerGuest(conn, msg.name);
    return;
  }

  if (msg.type === 'action') {
    const slot = slotForConnection(conn);
    if (slot === null || gameOver) return;

    switch (msg.action) {
      // Turn-based actions: only the player whose turn it currently is
      // may trigger these.
      case 'roll':     if (currentPlayerIndex === slot) handleRoll(); break;
      case 'buy':       if (currentPlayerIndex === slot) handleBuyClick(); break;
      case 'skip':      if (currentPlayerIndex === slot) handleSkipClick(); break;
      case 'jailRoll':  if (currentPlayerIndex === slot) handleJailRollClick(); break;
      case 'jailPay':   if (currentPlayerIndex === slot) handleJailPayClick(); break;
      case 'jailCard':  if (currentPlayerIndex === slot) handleJailCardClick(); break;
      case 'cardOk':    if (currentPlayerIndex === slot && currentCardOkHandler) currentCardOkHandler(); break;

      // Trading actions are not tied to whose turn it is — players can
      // propose, accept, reject, or cancel trades at any point in the game.
      case 'proposeTrade': handleProposeTrade(slot, msg.payload); break;
      case 'respondTrade': handleRespondTrade(slot, msg.payload); break;
      case 'cancelTrade':  handleCancelTrade(slot, msg.payload); break;

      // Building a house is also not tied to whose turn it is — a
      // player can develop their properties whenever they can afford it.
      case 'buildHouse':   handleBuildHouse(slot, msg.payload); break;
      default: break;
    }
  }
}

// ---------------------------------------------------------
// Host: create a room
// ---------------------------------------------------------
function attemptHostPeer(code, retryCount) {
  currentRoomCode = code;
  hostSpinner.hidden = false;
  hostStatusText.classList.remove('status-error');
  hostStatusText.textContent = 'Setting up room\u2026';
  roomCodeDisplay.textContent = code.split('').join(' ');

  peer = new Peer(ROOM_PREFIX + code);

  peer.on('open', () => {
    hostSpinner.hidden = true;
    hostStatusText.textContent = 'Room ready \u2014 0 players connected';
    startHostedGameBtn.disabled = false;
  });

  peer.on('connection', (conn) => {
    conn.on('open', () => {
      conn.on('data', (msg) => handleGuestMessage(conn, msg));
      conn.on('close', () => handleGuestDisconnect(conn));
      conn.on('error', () => handleGuestDisconnect(conn));
    });
  });

  peer.on('error', (err) => {
    const type = err && err.type;
    if (type === 'unavailable-id' && retryCount < 3) {
      try { peer.destroy(); } catch (e) { /* ignore */ }
      attemptHostPeer(randomRoomCode(), retryCount + 1);
    } else {
      hostSpinner.hidden = true;
      hostStatusText.classList.add('status-error');
      hostStatusText.textContent = 'Could not set up the room. Please go back and try again.';
      startHostedGameBtn.disabled = true;
    }
  });
}

function renderLobbyConnectedList() {
  hostConnectedList.innerHTML = '';
  let count = 0;
  for (let i = 1; i <= MAX_REMOTE_SLOTS; i++) {
    if (players[i].controller === 'remote') {
      count += 1;
      const chip = document.createElement('span');
      chip.className = 'conn-chip';
      chip.textContent = players[i].name;
      hostConnectedList.appendChild(chip);
    }
  }
  hostSpinner.hidden = true;
  hostStatusText.classList.remove('status-error');
  hostStatusText.textContent = `Room ready \u2014 ${count} player${count === 1 ? '' : 's'} connected`;
}

// ---------------------------------------------------------
// Guest: join a room
// ---------------------------------------------------------
function initGuest(code, name) {
  networkRole = 'guest';
  peer = new Peer();

  peer.on('open', () => {
    hostConn = peer.connect(ROOM_PREFIX + code);

    hostConn.on('open', () => {
      hostConn.send({ type: 'join', name });
      joinStatusText.classList.remove('status-error');
      joinStatusText.textContent = 'Connected! Waiting for the host\u2026';
    });

    hostConn.on('data', (msg) => handleHostMessage(msg));
    hostConn.on('close', () => showHostLost('The host closed the connection.'));
    hostConn.on('error', () => showHostLost('Lost connection to the host.'));
  });

  peer.on('error', (err) => {
    const type = err && err.type;
    joinConfirmBtn.disabled = false;
    joinSpinner.hidden = true;
    joinStatusText.classList.add('status-error');
    if (type === 'peer-unavailable') {
      joinStatusText.textContent = 'Room not found. Check the code and try again.';
    } else {
      joinStatusText.textContent = 'Connection error. Please try again.';
    }
  });
}

function handleHostMessage(msg) {
  if (!msg) return;
  if (msg.type === 'welcome') {
    mySlotIndex = msg.slot;
  } else if (msg.type === 'full') {
    joinSpinner.hidden = true;
    joinStatusText.classList.add('status-error');
    joinStatusText.textContent = 'That room is full.';
  } else if (msg.type === 'state') {
    joinSpinner.hidden = true;
    applyRemoteState(msg);
  } else if (msg.type === 'rollStart') {
    animateRoll(ROLL_ANIM_MS);
    SFX.diceRollStart();
  } else if (msg.type === 'error') {
    showToast(msg.message, 'error');
    SFX.error();
  }
}

function showHostLost(message) {
  if (networkRole !== 'guest' || gameOver) return;
  hostLostText.textContent = message;
  hostLostOverlay.hidden = false;
}

// ---------------------------------------------------------
// In-game connection status line
// ---------------------------------------------------------
function updateConnStatus() {
  if (networkRole === 'host') {
    const count = Object.keys(guestConns).length;
    connStatusEl.hidden = false;
    connStatusEl.classList.remove('conn-warning');
    connStatusEl.textContent =
      `\u{1F7E2} Hosting \u2014 Room ${currentRoomCode} \u2014 ${count} player${count === 1 ? '' : 's'} connected`;
  } else if (networkRole === 'guest') {
    connStatusEl.hidden = false;
    connStatusEl.classList.remove('conn-warning');
    connStatusEl.textContent = `\u{1F7E2} Connected to Room ${currentRoomCode}`;
  } else {
    connStatusEl.hidden = true;
  }
}

// ---------------------------------------------------------
// Lobby UI wiring
// ---------------------------------------------------------
function hideLobbyOverlay() {
  lobbyOverlay.hidden = true;
  if (pageLoaderEl) pageLoaderEl.classList.add('loader-hidden');
}

function teardownNetwork() {
  if (peer) {
    try { peer.destroy(); } catch (e) { /* ignore */ }
  }
  peer = null;
  hostConn = null;
  Object.keys(guestConns).forEach((k) => delete guestConns[k]);
  for (let i = 1; i <= MAX_REMOTE_SLOTS; i++) {
    players[i].controller = 'bot';
    players[i].name = `Bot ${i}`;
  }
  networkRole = 'offline';
  updateConnStatus();
}

if (!PEERJS_AVAILABLE) {
  hostBtn.disabled = true;
  joinBtn.disabled = true;
}

soloBtn.addEventListener('click', () => {
  SFX.click();
  networkRole = 'offline';
  hideLobbyOverlay();
  gameStarted = true;
  startTurn();
});

hostBtn.addEventListener('click', () => {
  if (!PEERJS_AVAILABLE) return;
  SFX.click();
  lobbyChoices.hidden = true;
  lobbyHostPanel.hidden = false;
  startHostedGameBtn.disabled = true;
  networkRole = 'host';
  attemptHostPeer(randomRoomCode(), 0);
});

joinBtn.addEventListener('click', () => {
  if (!PEERJS_AVAILABLE) return;
  SFX.click();
  lobbyChoices.hidden = true;
  lobbyJoinPanel.hidden = false;
});

lobbyBackBtn1.addEventListener('click', () => {
  SFX.click();
  teardownNetwork();
  lobbyHostPanel.hidden = true;
  lobbyChoices.hidden = false;
});

lobbyBackBtn2.addEventListener('click', () => {
  SFX.click();
  teardownNetwork();
  joinConfirmBtn.disabled = false;
  joinSpinner.hidden = true;
  joinStatusText.classList.remove('status-error');
  joinStatusText.textContent = '';
  lobbyJoinPanel.hidden = true;
  lobbyChoices.hidden = false;
});

startHostedGameBtn.addEventListener('click', () => {
  SFX.click();
  const name = hostNameInput.value.trim();
  players[0].name = name || 'You';
  hideLobbyOverlay();
  gameStarted = true;
  updateConnStatus();
  startTurn(); // broadcasts gameStarted:true to everyone already connected
});

joinConfirmBtn.addEventListener('click', () => {
  if (!PEERJS_AVAILABLE) return;
  SFX.click();
  const code = roomCodeInput.value.trim().toUpperCase();
  const name = guestNameInput.value.trim();
  if (code.length < 4) {
    joinStatusText.classList.add('status-error');
    joinStatusText.textContent = 'Enter a valid room code.';
    return;
  }
  currentRoomCode = code;
  joinConfirmBtn.disabled = true;
  joinSpinner.hidden = false;
  joinStatusText.classList.remove('status-error');
  joinStatusText.textContent = 'Connecting\u2026';
  initGuest(code, name || 'Guest');
});

reloadBtn.addEventListener('click', () => {
  window.location.reload();
});

// ===========================================================
// TRADE CENTER UI
// ===========================================================

function clearTradeError() {
  tradeErrorEl.hidden = true;
  tradeErrorEl.textContent = '';
}

function showTradeError(msg) {
  tradeErrorEl.hidden = false;
  tradeErrorEl.textContent = msg;
  SFX.error();
}

// Renders one side's list of ownable properties as tappable chips.
// `ownerId` determines whose properties are listed (always the true
// owner for that side of the trade, so a player can never even select
// something they don't own in the first place).
function renderPropertyChips(container, ownerId, selectedSet) {
  container.innerHTML = '';
  const owned = [];
  BOARD.forEach((s, idx) => { if (s.owner === ownerId) owned.push({ ...s, idx }); });

  if (owned.length === 0) {
    const p = document.createElement('p');
    p.className = 'trade-empty small';
    p.textContent = 'No properties owned.';
    container.appendChild(p);
    return;
  }

  owned.forEach((s) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'asset-chip';
    chip.setAttribute('aria-pressed', selectedSet.has(s.idx) ? 'true' : 'false');
    if (selectedSet.has(s.idx)) chip.classList.add('selected');

    const icon = document.createElement('span');
    icon.className = 'asset-chip-icon';
    icon.textContent = s.type === 'railroad' ? '\u{1F682}' : s.type === 'utility' ? '\u26A1' : '\u{1F3E0}';

    const name = document.createElement('span');
    name.className = 'asset-chip-name';
    const houseNote = (s.type === 'property' && s.houses > 0) ? ` (${s.houses}\u{1F3E0})` : '';
    name.textContent = s.name + houseNote;

    const price = document.createElement('span');
    price.className = 'asset-chip-price';
    price.textContent = fmtMoney(s.price);

    chip.append(icon, name, price);
    chip.addEventListener('click', () => {
      if (selectedSet.has(s.idx)) selectedSet.delete(s.idx);
      else selectedSet.add(s.idx);
      chip.classList.toggle('selected');
      chip.setAttribute('aria-pressed', selectedSet.has(s.idx) ? 'true' : 'false');
      clearTradeError();
    });
    container.appendChild(chip);
  });
}

function renderTradePlayerSelect() {
  tradePlayerSelect.innerHTML = '';
  const myId = myPlayerId();
  let count = 0;

  players.forEach((p, i) => {
    if (i === myId || p.bankrupt) return;
    count += 1;

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'player-pick-chip';
    if (selectedTradePartnerId === i) chip.classList.add('selected');

    const swatch = document.createElement('span');
    swatch.className = 'chip-swatch';
    swatch.style.background = p.color;

    const label = document.createElement('span');
    label.className = 'player-pick-name';
    const icon = p.controller === 'bot' ? '\u{1F916} ' : p.controller === 'remote' ? '\u{1F310} ' : '';
    label.textContent = icon + p.name;

    chip.append(swatch, label);
    chip.addEventListener('click', () => selectTradePlayer(i));
    tradePlayerSelect.appendChild(chip);
  });

  noPartnersMsg.hidden = count > 0;
}

function selectTradePlayer(id) {
  selectedTradePartnerId = id;
  giveSelectedProps = new Set();
  receiveSelectedProps = new Set();
  giveMoneyInput.value = 0;
  receiveMoneyInput.value = 0;
  giveJailCardCheckbox.checked = false;
  receiveJailCardCheckbox.checked = false;
  clearTradeError();

  const me = players[myPlayerId()];
  const other = players[id];

  giveMoneyInput.max = String(me.money);
  receiveMoneyInput.max = String(other.money);

  renderPropertyChips(givePropsList, myPlayerId(), giveSelectedProps);
  renderPropertyChips(receivePropsList, id, receiveSelectedProps);

  giveJailRow.hidden = me.getOutOfJailFreeCards < 1;
  receiveJailRow.hidden = other.getOutOfJailFreeCards < 1;

  tradeBuilder.hidden = false;
  renderTradePlayerSelect();
}

giveMoneyInput.addEventListener('input', () => {
  const max = players[myPlayerId()].money;
  let v = Math.floor(Number(giveMoneyInput.value) || 0);
  if (v < 0) v = 0;
  if (v > max) v = max;
  giveMoneyInput.value = v;
  clearTradeError();
});

receiveMoneyInput.addEventListener('input', () => {
  if (selectedTradePartnerId === null) return;
  const max = players[selectedTradePartnerId].money;
  let v = Math.floor(Number(receiveMoneyInput.value) || 0);
  if (v < 0) v = 0;
  if (v > max) v = max;
  receiveMoneyInput.value = v;
  clearTradeError();
});

function buildTradePayloadFromUI() {
  if (selectedTradePartnerId === null) {
    showTradeError('Choose a player to trade with first.');
    return null;
  }
  const toId = selectedTradePartnerId;
  const give = {
    money: Math.max(0, Math.floor(Number(giveMoneyInput.value) || 0)),
    properties: Array.from(giveSelectedProps),
    jailCards: (!giveJailRow.hidden && giveJailCardCheckbox.checked) ? 1 : 0,
  };
  const receive = {
    money: Math.max(0, Math.floor(Number(receiveMoneyInput.value) || 0)),
    properties: Array.from(receiveSelectedProps),
    jailCards: (!receiveJailRow.hidden && receiveJailCardCheckbox.checked) ? 1 : 0,
  };

  const err = validateTradeAssets(myPlayerId(), toId, give, receive);
  if (err) {
    showTradeError(err);
    return null;
  }
  clearTradeError();
  return { toId, give, receive };
}

function buildReviewColumn(title, assets) {
  const col = document.createElement('div');
  col.className = 'trade-side review-side';

  const h = document.createElement('h3');
  h.textContent = title;
  col.appendChild(h);

  const items = [];
  if (assets.money > 0) items.push(`\u{1F4B0} ${fmtMoney(assets.money)}`);
  (assets.properties || []).forEach((idx) => {
    const s = BOARD[idx];
    const icon = s.type === 'railroad' ? '\u{1F682}' : s.type === 'utility' ? '\u26A1' : '\u{1F3E0}';
    const houseNote = (s.type === 'property' && s.houses > 0) ? ` (${s.houses}\u{1F3E0})` : '';
    items.push(`${icon} ${s.name}${houseNote}`);
  });
  if (assets.jailCards > 0) items.push(`\u{1F3B4} Get Out of Jail Free${assets.jailCards > 1 ? ' \u00D7' + assets.jailCards : ''}`);

  if (items.length === 0) {
    const none = document.createElement('p');
    none.className = 'trade-empty small';
    none.textContent = 'Nothing';
    col.appendChild(none);
  } else {
    const ul = document.createElement('ul');
    ul.className = 'review-item-list';
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
    col.appendChild(ul);
  }
  return col;
}

function renderTradeReviewSummary(payload) {
  const other = players[payload.toId];
  tradeReviewSummaryEl.innerHTML = '';

  const header = document.createElement('p');
  header.className = 'trade-review-header';
  header.textContent = `Trade with ${other.name}`;
  tradeReviewSummaryEl.appendChild(header);

  const cols = document.createElement('div');
  cols.className = 'trade-columns';
  cols.appendChild(buildReviewColumn('You Give', payload.give));
  cols.appendChild(buildReviewColumn('You Receive', payload.receive));
  tradeReviewSummaryEl.appendChild(cols);
}

function switchTradeTab(tab) {
  [tradeTabNew, tradeTabIncoming, tradeTabSent].forEach((btn) => btn.classList.remove('active'));
  [tradePanelNew, tradePanelReview, tradePanelIncoming, tradePanelSent].forEach((p) => { p.hidden = true; });

  if (tab === 'new') { tradeTabNew.classList.add('active'); tradePanelNew.hidden = false; }
  else if (tab === 'incoming') { tradeTabIncoming.classList.add('active'); tradePanelIncoming.hidden = false; }
  else if (tab === 'sent') { tradeTabSent.classList.add('active'); tradePanelSent.hidden = false; }
}

function openTradeCenter(prefillId) {
  tradeOverlay.hidden = false;
  switchTradeTab('new');
  renderTradePlayerSelect();
  clearTradeError();

  if (typeof prefillId === 'number') {
    selectTradePlayer(prefillId);
  } else {
    tradeBuilder.hidden = true;
    selectedTradePartnerId = null;
  }

  renderTradeLists();
}

tradeBtn.addEventListener('click', () => { SFX.click(); openTradeCenter(); });
tradeCloseBtn.addEventListener('click', () => { tradeOverlay.hidden = true; });
tradeOverlay.addEventListener('click', (e) => { if (e.target === tradeOverlay) tradeOverlay.hidden = true; });

tradeTabNew.addEventListener('click', () => { SFX.click(); switchTradeTab('new'); });
tradeTabIncoming.addEventListener('click', () => { SFX.click(); switchTradeTab('incoming'); });
tradeTabSent.addEventListener('click', () => { SFX.click(); switchTradeTab('sent'); });

tradeReviewBtn.addEventListener('click', () => {
  const payload = buildTradePayloadFromUI();
  if (!payload) return;
  pendingTradePayload = payload;
  renderTradeReviewSummary(payload);
  tradePanelNew.hidden = true;
  tradePanelReview.hidden = false;
  SFX.click();
});

tradeBackBtn.addEventListener('click', () => {
  SFX.click();
  tradePanelReview.hidden = true;
  tradePanelNew.hidden = false;
});

tradeSendBtn.addEventListener('click', () => {
  if (!pendingTradePayload) return;
  const payload = pendingTradePayload;
  tradeSendBtn.disabled = true;
  tradeSendBtn.textContent = 'Sending\u2026';
  SFX.tradeSent();

  dispatchAction('proposeTrade', payload, () => handleProposeTrade(myPlayerId(), payload));

  setTimeout(() => {
    tradeSendBtn.disabled = false;
    tradeSendBtn.textContent = '5. Send Offer';
    pendingTradePayload = null;
    tradePanelReview.hidden = true;
    switchTradeTab('sent');
  }, 260);
});

function buildTradeListItem(t, mode) {
  const item = document.createElement('div');
  item.className = 'trade-list-item status-' + t.status;

  const fromP = players[t.fromId];
  const toP = players[t.toId];

  const head = document.createElement('div');
  head.className = 'trade-item-head';
  const headText = document.createElement('span');
  headText.textContent = mode === 'incoming' ? `${fromP.name} offers you a trade` : `Offer to ${toP.name}`;
  const statusTag = document.createElement('span');
  statusTag.className = 'status-tag';
  statusTag.textContent = t.status.charAt(0).toUpperCase() + t.status.slice(1);
  head.append(headText, statusTag);
  item.appendChild(head);

  const cols = document.createElement('div');
  cols.className = 'trade-columns compact';
  cols.appendChild(buildReviewColumn(mode === 'incoming' ? 'They Give' : 'You Give', t.give));
  cols.appendChild(buildReviewColumn(mode === 'incoming' ? 'They Want' : 'You Receive', t.receive));
  item.appendChild(cols);

  if (mode === 'incoming' && t.status === 'pending') {
    const actions = document.createElement('div');
    actions.className = 'trade-actions two-up';

    const acceptBtn = document.createElement('button');
    acceptBtn.className = 'btn-primary';
    acceptBtn.type = 'button';
    acceptBtn.textContent = 'Accept';
    acceptBtn.addEventListener('click', () => {
      const payload = { tradeId: t.id, accept: true };
      dispatchAction('respondTrade', payload, () => handleRespondTrade(myPlayerId(), payload));
    });

    const rejectBtn = document.createElement('button');
    rejectBtn.className = 'btn-secondary';
    rejectBtn.type = 'button';
    rejectBtn.textContent = 'Reject';
    rejectBtn.addEventListener('click', () => {
      const payload = { tradeId: t.id, accept: false };
      dispatchAction('respondTrade', payload, () => handleRespondTrade(myPlayerId(), payload));
    });

    actions.append(acceptBtn, rejectBtn);
    item.appendChild(actions);
  } else if (mode === 'sent' && t.status === 'pending') {
    const actions = document.createElement('div');
    actions.className = 'trade-actions';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn-secondary';
    cancelBtn.type = 'button';
    cancelBtn.textContent = 'Cancel Offer';
    cancelBtn.addEventListener('click', () => {
      const payload = { tradeId: t.id };
      dispatchAction('cancelTrade', payload, () => handleCancelTrade(myPlayerId(), payload));
    });

    actions.appendChild(cancelBtn);
    item.appendChild(actions);
  }

  return item;
}

function renderTradeLists() {
  const myId = myPlayerId();
  const incoming = trades.filter((t) => t.toId === myId && t.status === 'pending');
  const sent = trades.filter((t) => t.fromId === myId).slice().reverse();

  incomingBadge.hidden = incoming.length === 0;
  incomingBadge.textContent = String(incoming.length);
  tradeBadge.hidden = incoming.length === 0;
  tradeBadge.textContent = String(incoming.length);
  tradeBtn.classList.toggle('has-badge', incoming.length > 0);

  incomingTradeList.innerHTML = '';
  incomingEmptyMsg.hidden = incoming.length > 0;
  incoming.forEach((t) => incomingTradeList.appendChild(buildTradeListItem(t, 'incoming')));

  sentTradeList.innerHTML = '';
  sentEmptyMsg.hidden = sent.length > 0;
  sent.slice(0, 12).forEach((t) => sentTradeList.appendChild(buildTradeListItem(t, 'sent')));
}

// ===========================================================
// PROPERTY INFO / HOUSING MODAL
//
// Opened by clicking any ownable space on the board (see the
// spaceEls click wiring near addOwnershipBadge). Shows price,
// ownership, and — for street "property" spaces only — the full
// housing rent table plus a Build House action for the property's
// owner. Railroads/utilities show their existing flat rent as
// read-only info, since they don't support houses.
// ===========================================================
function formatHouseLabel(n) {
  if (n === 0) return 'Base';
  return n === 1 ? '1 House' : `${n} Houses`;
}

function renderHouseIcons(container, houses) {
  container.innerHTML = '';
  for (let i = 0; i < MAX_HOUSES; i++) {
    const icon = document.createElement('span');
    icon.className = 'house-icon-slot' + (i < houses ? ' filled' : '');
    icon.textContent = '\u{1F3E0}';
    container.appendChild(icon);
  }
}

function renderPropertyBody(idx) {
  const space = BOARD[idx];
  propertyBodyEl.innerHTML = '';

  const meta = document.createElement('div');
  meta.className = 'property-meta-row';
  if (space.type === 'property') {
    const swatch = document.createElement('span');
    swatch.className = 'property-color-swatch';
    swatch.style.background = getGroupColorVar(idx) || 'transparent';
    meta.appendChild(swatch);
  }
  const priceEl = document.createElement('span');
  priceEl.className = 'property-price-tag';
  priceEl.textContent = `Price: ${fmtMoney(space.price)}`;
  meta.appendChild(priceEl);
  propertyBodyEl.appendChild(meta);

  const ownerRow = document.createElement('p');
  ownerRow.className = 'property-owner-row';
  if (space.owner === null) {
    ownerRow.textContent = 'Unowned';
    ownerRow.style.color = '';
  } else {
    const owner = players[space.owner];
    ownerRow.textContent = `Owner: ${owner.name}`;
    ownerRow.style.color = owner.color;
  }
  propertyBodyEl.appendChild(ownerRow);

  if (space.type !== 'property') {
    const note = document.createElement('p');
    note.className = 'property-note';
    note.textContent = `Flat rent: ${fmtMoney(space.rent)}. This space does not support houses.`;
    propertyBodyEl.appendChild(note);
    return;
  }

  const rentNow = document.createElement('p');
  rentNow.className = 'property-current-rent';
  rentNow.textContent = `Current Rent: ${fmtMoney(getCurrentRent(space))}`;
  propertyBodyEl.appendChild(rentNow);

  const iconsWrap = document.createElement('div');
  iconsWrap.className = 'house-icons-row';
  renderHouseIcons(iconsWrap, space.houses || 0);
  propertyBodyEl.appendChild(iconsWrap);

  const table = document.createElement('table');
  table.className = 'rent-table';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const hHousing = document.createElement('th');
  hHousing.textContent = 'Housing';
  const hRent = document.createElement('th');
  hRent.textContent = 'Rent';
  headRow.append(hHousing, hRent);
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  space.rentLevels.forEach((rentValue, level) => {
    const tr = document.createElement('tr');
    if (level === (space.houses || 0)) tr.classList.add('current-row');
    const tdLabel = document.createElement('td');
    tdLabel.textContent = formatHouseLabel(level);
    const tdRent = document.createElement('td');
    tdRent.textContent = fmtMoney(rentValue);
    tr.append(tdLabel, tdRent);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  propertyBodyEl.appendChild(table);

  const costRow = document.createElement('p');
  costRow.className = 'property-house-cost';
  costRow.textContent = `House Cost: ${fmtMoney(space.houseCost)}`;
  propertyBodyEl.appendChild(costRow);

  const actionWrap = document.createElement('div');
  actionWrap.className = 'property-build-action';

  const myId = myPlayerId();
  const me = players[myId];
  const isOwner = space.owner === myId;
  const atMax = (space.houses || 0) >= MAX_HOUSES;
  const canAfford = !!me && me.money >= space.houseCost;

  let reason = '';
  if (!gameStarted || gameOver) reason = 'Game is not active.';
  else if (!isOwner) reason = 'You do not own this property.';
  else if (atMax) reason = 'Maximum houses already built.';
  else if (!canAfford) reason = 'Not enough money to build.';

  const buildBtn = document.createElement('button');
  buildBtn.type = 'button';
  buildBtn.className = 'btn-primary build-house-btn';
  buildBtn.textContent = atMax ? 'Max Houses Built' : `\u{1F3D7}\uFE0F Build House (${fmtMoney(space.houseCost)})`;
  buildBtn.disabled = !!reason;
  buildBtn.addEventListener('click', () => {
    const payload = { idx };
    dispatchAction('buildHouse', payload, () => handleBuildHouse(myPlayerId(), payload));
  });
  actionWrap.appendChild(buildBtn);

  if (reason) {
    const reasonEl = document.createElement('p');
    reasonEl.className = 'property-build-reason';
    reasonEl.textContent = reason;
    actionWrap.appendChild(reasonEl);
  }

  propertyBodyEl.appendChild(actionWrap);
}

function openPropertyInfo(idx) {
  const space = BOARD[idx];
  if (!OWNABLE_TYPES.has(space.type)) return;
  currentPropertyIdx = idx;
  propertyTitleEl.textContent = space.name;
  renderPropertyBody(idx);
  propertyOverlay.hidden = false;
  SFX.popIn();
}

function closePropertyInfo() {
  propertyOverlay.hidden = true;
  currentPropertyIdx = null;
}

propertyCloseBtn.addEventListener('click', () => { SFX.click(); closePropertyInfo(); });
propertyOverlay.addEventListener('click', (e) => { if (e.target === propertyOverlay) closePropertyInfo(); });

// ===========================================================
// PLAYERS PANEL UI
// ===========================================================
function renderPlayersPanel() {
  playersListEl.innerHTML = '';
  const myId = myPlayerId();

  players.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'player-card';
    if (i === currentPlayerIndex && !p.bankrupt) card.classList.add('active');
    if (p.bankrupt) card.classList.add('bankrupt');

    const head = document.createElement('div');
    head.className = 'player-card-head';

    const swatch = document.createElement('span');
    swatch.className = 'chip-swatch';
    swatch.style.background = p.color;

    const name = document.createElement('span');
    name.className = 'player-card-name';
    name.textContent = p.name + (i === myId && networkRole === 'guest' ? ' (You)' : '');

    const role = document.createElement('span');
    role.className = 'player-card-role';
    role.textContent = p.controller === 'bot' ? '\u{1F916} Bot' : p.controller === 'remote' ? '\u{1F310} Online' : '\u{1F9CD} You';

    head.append(swatch, name, role);
    card.appendChild(head);

    const stats = document.createElement('div');
    stats.className = 'player-card-stats';
    const money = document.createElement('span');
    money.className = 'stat-money';
    money.textContent = p.bankrupt ? 'Bankrupt' : fmtMoney(p.money);
    stats.appendChild(money);
    if (p.getOutOfJailFreeCards > 0) {
      const jail = document.createElement('span');
      jail.className = 'stat-jail';
      jail.textContent = `\u{1F3B4}\u00D7${p.getOutOfJailFreeCards}`;
      stats.appendChild(jail);
    }
    card.appendChild(stats);

    const propsWrap = document.createElement('div');
    propsWrap.className = 'player-card-props';
    const owned = BOARD.filter((s) => s.owner === i);
    if (owned.length === 0) {
      const none = document.createElement('span');
      none.className = 'no-props';
      none.textContent = 'No properties owned';
      propsWrap.appendChild(none);
    } else {
      owned.forEach((s) => {
        const tag = document.createElement('span');
        tag.className = 'prop-tag';
        const icon = s.type === 'railroad' ? '\u{1F682}' : s.type === 'utility' ? '\u26A1' : '\u{1F3E0}';
        const houseNote = (s.type === 'property' && s.houses > 0) ? ` (${s.houses}\u{1F3E0})` : '';
        tag.textContent = `${icon} ${s.name}${houseNote}`;
        propsWrap.appendChild(tag);
      });
    }
    card.appendChild(propsWrap);

    if (i !== myId && !p.bankrupt && !players[myId].bankrupt && gameStarted && !gameOver) {
      const tradeActionBtn = document.createElement('button');
      tradeActionBtn.className = 'btn-secondary small-btn';
      tradeActionBtn.type = 'button';
      tradeActionBtn.textContent = '\u{1F91D} Propose Trade';
      tradeActionBtn.addEventListener('click', () => {
        playersOverlay.hidden = true;
        openTradeCenter(i);
      });
      card.appendChild(tradeActionBtn);
    }

    playersListEl.appendChild(card);
  });
}

playersBtn.addEventListener('click', () => {
  SFX.click();
  renderPlayersPanel();
  playersOverlay.hidden = false;
});
playersCloseBtn.addEventListener('click', () => { playersOverlay.hidden = true; });
playersOverlay.addEventListener('click', (e) => { if (e.target === playersOverlay) playersOverlay.hidden = true; });

// ===========================================================
// SOUND TOGGLE
// ===========================================================
soundToggleBtn.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  SFX.setEnabled(sfxEnabled);
  soundToggleBtn.textContent = sfxEnabled ? '\u{1F50A}' : '\u{1F507}';
  soundToggleBtn.setAttribute('aria-label', sfxEnabled ? 'Mute sound' : 'Unmute sound');
  if (sfxEnabled) SFX.click();
});

// ===========================================================
// PAGE LOADER
// ===========================================================
function hidePageLoader() {
  if (pageLoaderEl) pageLoaderEl.classList.add('loader-hidden');
}
window.addEventListener('load', () => setTimeout(hidePageLoader, 250));
// Safety net in case the load event already fired or is delayed unusually long.
setTimeout(hidePageLoader, 4000);

