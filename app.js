// ===================================================
// App Logic: Render grid, handle view switching
// ===================================================

let currentView = 'overlay';
let selectedHand = null;
const tooltip = document.getElementById('tooltip');

function getCellClass(hand, view) {
  const utg = hand.utg_status;
  const bu = hand.bu_status;

  if (view === 'utg') {
    if (utg === 'open') return 'cell-open-utg';
    if (utg === 'mixed') return 'cell-mixed-utg';
    return 'cell-fold';
  }
  if (view === 'bu') {
    if (bu === 'open') return 'cell-open-bu';
    if (bu === 'mixed') return 'cell-mixed-bu';
    return 'cell-fold';
  }
  if (view === 'ev') {
    const diff = hand.bu_ev - hand.utg_ev;
    if (utg === 'fold' && bu === 'fold') return 'cell-fold';
    if (diff > 3) return 'cell-ev-high';
    if (diff > 1.5) return 'cell-ev-med';
    if (diff > 0.5) return 'cell-ev-low';
    if (diff < 0) return 'cell-ev-neg';
    return 'cell-ev-zero';
  }
  // overlay
  if (utg === 'open' && bu === 'open') return 'cell-both-open';
  if (utg === 'fold' && bu === 'fold') return 'cell-fold';
  if (utg === 'open' && (bu === 'fold' || bu === 'mixed')) return 'cell-utg-only';
  if ((utg === 'fold' || utg === 'mixed') && bu === 'open') return 'cell-bu-only';
  if (utg === 'mixed' || bu === 'mixed') return 'cell-mixed-overlay';
  return 'cell-fold';
}

function getEvDisplay(hand, view) {
  const showUtg = hand.utg_status !== 'fold';
  const showBu = hand.bu_status !== 'fold';

  if (view === 'utg') {
    return showUtg ? hand.utg_ev.toFixed(2) : '';
  }
  if (view === 'bu') {
    return showBu ? hand.bu_ev.toFixed(2) : '';
  }
  if (view === 'ev') {
    if (!showUtg && !showBu) return '';
    const diff = hand.bu_ev - hand.utg_ev;
    return (diff >= 0 ? '+' : '') + diff.toFixed(2);
  }
  // overlay: show both
  if (!showUtg && !showBu) return '';
  if (showUtg && showBu) {
    return `${hand.utg_ev.toFixed(2)} / ${hand.bu_ev.toFixed(2)}`;
  }
  if (showUtg) return hand.utg_ev.toFixed(2);
  if (showBu) return hand.bu_ev.toFixed(2);
  return '';
}

function buildGrid() {
  const container = document.getElementById('range-grid');
  container.innerHTML = '';

  GRID_ROWS.forEach((row, ri) => {
    row.forEach((handName, ci) => {
      const hand = HAND_MAP[handName];
      if (!hand) return;

      const cell = document.createElement('div');
      cell.className = 'grid-cell ' + getCellClass(hand, currentView);
      cell.id = `cell-${handName.replace(/[^a-zA-Z0-9]/g, '')}`;

      const nameEl = document.createElement('div');
      nameEl.className = 'cell-name';
      nameEl.textContent = handName;

      const evEl = document.createElement('div');
      evEl.className = 'cell-ev';
      evEl.textContent = getEvDisplay(hand, currentView);

      cell.appendChild(nameEl);
      cell.appendChild(evEl);

      cell.addEventListener('click', () => selectHand(handName, cell));
      cell.addEventListener('mouseenter', (e) => showTooltip(e, hand));
      cell.addEventListener('mouseleave', hideTooltip);
      cell.addEventListener('mousemove', (e) => moveTooltip(e));

      container.appendChild(cell);
    });
  });

  updateStats();
  updateEvTable();
}

function selectHand(handName, cellEl) {
  // deselect previous
  if (selectedHand) {
    const prev = document.getElementById(`cell-${selectedHand.replace(/[^a-zA-Z0-9]/g, '')}`);
    if (prev) prev.classList.remove('cell-selected');
  }
  selectedHand = handName;
  cellEl.classList.add('cell-selected');

  const hand = HAND_MAP[handName];
  const infoText = document.getElementById('info-text');
  const diff = (hand.bu_ev - hand.utg_ev).toFixed(2);
  const sign = diff >= 0 ? '+' : '';

  const utgStr = hand.utg_status === 'open' ? `오픈 (EV: ${hand.utg_ev})` :
                 hand.utg_status === 'mixed' ? `믹싱 (EV: ${hand.utg_ev})` : '폴드';
  const buStr = hand.bu_status === 'open' ? `오픈 (EV: ${hand.bu_ev})` :
                hand.bu_status === 'mixed' ? `믹싱 (EV: ${hand.bu_ev})` : '폴드';

  infoText.innerHTML = `<strong>${handName}</strong> — UTG: ${utgStr} &nbsp;|&nbsp; BU: ${buStr} &nbsp;|&nbsp; EV 차이: <span style="color: ${diff >= 0 ? '#4ade80' : '#f87171'}">${sign}${diff}bb</span>`;
}

function showTooltip(e, hand) {
  const diff = (hand.bu_ev - hand.utg_ev).toFixed(2);
  const sign = diff >= 0 ? '+' : '';
  const diffColor = diff >= 0 ? '#4ade80' : '#f87171';

  const utgLabel = hand.utg_status === 'open' ? '🔴 오픈' : hand.utg_status === 'mixed' ? '🟡 믹싱' : '🔵 폴드';
  const buLabel = hand.bu_status === 'open' ? '🔴 오픈' : hand.bu_status === 'mixed' ? '🟡 믹싱' : '🔵 폴드';

  tooltip.innerHTML = `
    <div class="tt-title">${hand.name}</div>
    <div class="tt-row"><span>UTG</span><span>${utgLabel} &nbsp; EV: ${hand.utg_ev}</span></div>
    <div class="tt-row"><span>Button</span><span>${buLabel} &nbsp; EV: ${hand.bu_ev}</span></div>
    <div class="tt-divider"></div>
    <div class="tt-row"><span>EV 변화</span><span style="color:${diffColor};font-weight:700">${sign}${diff} bb</span></div>
    <div class="tt-row"><span>콤보 수</span><span>${hand.combos}</span></div>
  `;
  tooltip.style.display = 'block';
  moveTooltip(e);
}

function moveTooltip(e) {
  const x = e.clientX + 14;
  const y = e.clientY - 10;
  const tw = tooltip.offsetWidth;
  const th = tooltip.offsetHeight;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  tooltip.style.left = (x + tw > vw ? e.clientX - tw - 14 : x) + 'px';
  tooltip.style.top = (y + th > vh ? e.clientY - th - 10 : y) + 'px';
}

function hideTooltip() {
  tooltip.style.display = 'none';
}

function setView(view) {
  currentView = view;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${view}`).classList.add('active');
  selectedHand = null;
  document.getElementById('info-text').textContent = '셀을 클릭하면 해당 핸드의 상세 정보를 볼 수 있습니다';
  buildGrid();
}

function updateStats() {
  const allHands = Object.values(HAND_MAP);

  const TOTAL_COMBOS = allHands.reduce((s, h) => s + h.combos, 0);

  const utgOpenCombos = allHands.filter(h => h.utg_status === 'open').reduce((s, h) => s + h.combos, 0);
  const buOpenCombos = allHands.filter(h => h.bu_status === 'open').reduce((s, h) => s + h.combos, 0);
  const buOnlyCombos = allHands.filter(h => h.utg_status !== 'open' && h.bu_status === 'open').reduce((s, h) => s + h.combos, 0);

  const utgPct = ((utgOpenCombos / TOTAL_COMBOS) * 100).toFixed(1);
  const buPct = ((buOpenCombos / TOTAL_COMBOS) * 100).toFixed(1);
  const extraPct = ((buOnlyCombos / TOTAL_COMBOS) * 100).toFixed(1);

  document.getElementById('utg-range-pct').textContent = utgPct + '%';
  document.getElementById('utg-combo-count').textContent = utgOpenCombos + ' combos';
  document.getElementById('bu-range-pct').textContent = buPct + '%';
  document.getElementById('bu-combo-count').textContent = buOpenCombos + ' combos';
  document.getElementById('extra-range-pct').textContent = '+' + extraPct + '%';
  document.getElementById('extra-combo-count').textContent = buOnlyCombos + ' combos 더 오픈';

  // avg ev diff on common open hands
  const commonOpen = allHands.filter(h => h.utg_status === 'open' && h.bu_status === 'open');
  const avgDiff = commonOpen.reduce((s, h) => s + (h.bu_ev - h.utg_ev), 0) / commonOpen.length;
  document.getElementById('avg-ev-diff').textContent = (avgDiff >= 0 ? '+' : '') + avgDiff.toFixed(2) + ' bb';
}

function updateEvTable() {
  const commonOpen = Object.values(HAND_MAP)
    .filter(h => h.utg_status === 'open' && h.bu_status === 'open')
    .map(h => ({ ...h, diff: h.bu_ev - h.utg_ev }))
    .sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff))
    .slice(0, 12);

  const tbody = document.getElementById('ev-table-body');
  tbody.innerHTML = '';

  commonOpen.forEach(h => {
    const diff = h.diff.toFixed(2);
    const sign = h.diff >= 0 ? '+' : '';
    const mult = h.utg_ev > 0 ? (h.bu_ev / h.utg_ev).toFixed(1) + 'x' : '—';
    const cls = h.diff > 0 ? 'pos' : h.diff < 0 ? 'neg' : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="hand-badge">${h.name}</span></td>
      <td class="ev-num">${h.utg_ev}</td>
      <td class="ev-num">${h.bu_ev}</td>
      <td class="ev-diff ${cls}">${sign}${diff}</td>
      <td class="ev-mult">${mult}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Init
buildGrid();
